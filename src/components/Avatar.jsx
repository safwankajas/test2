import React, { useLayoutEffect, useMemo, useRef } from "react";
import { useAnimations, useGLTF } from "@react-three/drei";
import { useWatchAnimation } from "../utils/watchAnimation";

function Avatar({ modelFile, onReady }) {
  const group = useRef();

  // Both suspend in parallel inside <Suspense> so the loader stays visible
  // until model AND animation are ready (no T-pose flash).
  const { nodes, materials } = useGLTF(`/models/${modelFile}`);
  const watchClip = useWatchAnimation();

  const animations = useMemo(() => [watchClip], [watchClip]);
  const { actions, mixer } = useAnimations(animations, group);

  // Apply frame 0 synchronously before paint so the very first visible
  // frame is already in the animated pose.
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

  return (
    <group ref={group} dispose={null}>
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
