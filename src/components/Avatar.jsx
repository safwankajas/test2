import React, { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { useAnimations, useGLTF } from "@react-three/drei";
import { useWatchAnimation } from "../utils/watchAnimation";

const TEXTURE_SLOTS = [
  { key: "map", srgb: true },
  { key: "normalMap", srgb: false },
  { key: "roughnessMap", srgb: false, mirrorTo: "metalnessMap" },
  { key: "emissiveMap", srgb: true },
];

function Avatar({ modelFile, onReady }) {
  const group = useRef();
  const { gl } = useThree();

  // Stage 1: Load fast initial GLB (512px JPEG textures, ~0.53–0.81 MB)
  // and watch.json (95 KB gz) in parallel inside <Suspense>.
  const { nodes, materials } = useGLTF(`/models/${modelFile}`);
  const watchClip = useWatchAnimation();

  const animations = useMemo(() => [watchClip], [watchClip]);
  const { actions, mixer } = useAnimations(animations, group);

  // Apply frame 0 synchronously before paint so there is zero T-pose flash.
  useLayoutEffect(() => {
    const action = actions?.watch;
    if (!action) return;
    action.reset().play();
    mixer.update(0);
    if (onReady) onReady();
    return () => {
      action.stop();
    };
  }, [actions, mixer, onReady]);

  // Stage 2: After the page finishes loading, seamlessly upgrade the live
  // material to the original 100% lossless 1024x1024 PNG textures.
  useEffect(() => {
    const material = materials.Wolf3D_Avatar;
    if (!material) return;

    const modelId = modelFile.replace(/\.glb$/i, "");
    const activeSlots = TEXTURE_SLOTS.filter(({ key }) => Boolean(material[key]));
    if (!activeSlots.length) return;

    let cancelled = false;
    let idleHandle = null;
    let timeoutHandle = null;
    const loadedTextures = [];

    const upgradeTextures = async () => {
      const loader = new THREE.TextureLoader();
      const maxAnisotropy = gl.capabilities.getMaxAnisotropy();

      try {
        const results = await Promise.all(
          activeSlots.map(async (slot) => {
            const url = `/models/hq/${modelId}/${slot.key}.png`;
            const tex = await loader.loadAsync(url);
            loadedTextures.push(tex);
            return { slot, tex };
          })
        );

        if (cancelled) {
          loadedTextures.forEach((tex) => tex.dispose());
          return;
        }

        for (const { slot, tex } of results) {
          const prev = material[slot.key];
          tex.flipY = false;
          tex.colorSpace = slot.srgb
            ? THREE.SRGBColorSpace
            : THREE.NoColorSpace;
          tex.anisotropy = maxAnisotropy;
          if (prev) {
            tex.wrapS = prev.wrapS;
            tex.wrapT = prev.wrapT;
            tex.minFilter = prev.minFilter;
            tex.magFilter = prev.magFilter;
          }
          tex.needsUpdate = true;

          material[slot.key] = tex;
          if (slot.mirrorTo && material[slot.mirrorTo]) {
            material[slot.mirrorTo] = tex;
          }
        }
        material.needsUpdate = true;
      } catch {
        // Keep the initial low-res textures if HQ textures fail to load.
      }
    };

    const scheduleUpgrade = () => {
      if (typeof window.requestIdleCallback === "function") {
        idleHandle = window.requestIdleCallback(upgradeTextures, {
          timeout: 1500,
        });
      } else {
        timeoutHandle = window.setTimeout(upgradeTextures, 200);
      }
    };

    if (document.readyState === "complete") {
      scheduleUpgrade();
    } else {
      window.addEventListener("load", scheduleUpgrade, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener("load", scheduleUpgrade);
      if (idleHandle !== null && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleHandle);
      }
      if (timeoutHandle !== null) {
        window.clearTimeout(timeoutHandle);
      }
    };
  }, [materials, modelFile, gl]);

  // Offset by the average Hips.position drift in watch.json (-0.0583, -0.0305)
  // rotated by -90deg on X -> (+0.0583, 0, -0.0305) so the avatar spins on its center.
  return (
    <group ref={group} position={[0.0583, 0, -0.0305]} dispose={null}>
      <group rotation-x={-Math.PI / 2}>
        <primitive object={nodes.Hips} />
        <skinnedMesh
          name="Wolf3D_Avatar"
          geometry={nodes.Wolf3D_Avatar.geometry}
          material={materials.Wolf3D_Avatar}
          skeleton={nodes.Wolf3D_Avatar.skeleton}
        />
      </group>
    </group>
  );
}

export default Avatar;
