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

function Avatar({ modelFile, isMobile, onReady }) {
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
    window.__avatarReady = true;
    window.dispatchEvent(new CustomEvent("avatar-ready"));
    if (onReady) onReady();
    return () => {
      action.stop();
    };
  }, [actions, mixer, onReady]);

  // Stage 2: On desktop, after the page finishes loading, seamlessly upgrade the live
  // material to the original 100% lossless 1024x1024 PNG textures.
  // On mobile/iPhone, keep the fast 512px textures (already sharper than the phone's
  // rendered avatar size) to avoid WebKit GPU memory spikes and mid-scroll freezes.
  useEffect(() => {
    if (isMobile) return;
    const material = materials.Wolf3D_Avatar;
    if (!material) return;

    const modelId = modelFile.replace(/\.glb$/i, "");
    const activeSlots = TEXTURE_SLOTS.filter(({ key }) => Boolean(material[key]));
    if (!activeSlots.length) return;

    let cancelled = false;
    let idleHandle = null;
    let timeoutHandle = null;
    const loadedTextures = [];

    const nextFrame = () =>
      new Promise((resolve) => window.requestAnimationFrame(() => resolve()));

    const upgradeTextures = async () => {
      const loader = new THREE.TextureLoader();
      const maxAnisotropy = Math.min(gl.capabilities.getMaxAnisotropy(), 4);

      try {
        // Load & upload one HQ texture slot at a time, yielding a frame between
        // uploads so the main thread / GPU never freezes right after Home loads.
        const results = [];
        for (const slot of activeSlots) {
          if (cancelled) break;
          const url = `/models/hq/${modelId}/${slot.key}.png`;
          const tex = await loader.loadAsync(url);
          loadedTextures.push(tex);

          if (cancelled) {
            tex.dispose();
            return;
          }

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

          await nextFrame();
          if (cancelled) {
            loadedTextures.forEach((t) => t.dispose());
            return;
          }
          if (typeof gl.initTexture === "function") {
            gl.initTexture(tex);
          }
          results.push({ slot, tex, hadPrev: Boolean(prev) });
        }

        if (cancelled) {
          loadedTextures.forEach((tex) => tex.dispose());
          return;
        }

        let slotStructureChanged = false;
        for (const { slot, tex, hadPrev } of results) {
          if (!hadPrev) slotStructureChanged = true;
          material[slot.key] = tex;
          if (slot.mirrorTo && material[slot.mirrorTo]) {
            material[slot.mirrorTo] = tex;
          }
        }
        if (slotStructureChanged) {
          material.needsUpdate = true;
        }
      } catch {
        // Keep the initial low-res textures if HQ textures fail to load.
      }
    };

    const scheduleUpgrade = () => {
      // Give Home a brief breather after load so interactions feel instant first.
      timeoutHandle = window.setTimeout(() => {
        if (cancelled) return;
        if (typeof window.requestIdleCallback === "function") {
          idleHandle = window.requestIdleCallback(upgradeTextures, {
            timeout: 2500,
          });
        } else {
          upgradeTextures();
        }
      }, 900);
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
  }, [materials, modelFile, gl, isMobile]);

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
