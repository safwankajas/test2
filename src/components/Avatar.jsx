import React, { useEffect, useMemo, useRef } from "react";
import { useAnimations, useFBX, useGLTF } from "@react-three/drei";

function Avatar({ modelFile }) {
  const group = useRef();

  // Load the 3D model based on the provided file name
  const { nodes, materials } = useGLTF(`models/${modelFile}`);

  // Load watch animation and clone/filter clip to avoid mutating hook cache
  // and skip tracks (like Armature.*) absent in the Wolf3D avatar rig
  const { animations: rawAnimations } = useFBX("animations/watchfbx.fbx");
  const animations = useMemo(() => {
    if (!rawAnimations?.length) return [];
    const clip = rawAnimations[0].clone();
    clip.name = "watch";
    clip.tracks = clip.tracks.filter(
      (track) => !track.name.startsWith("Armature.")
    );
    return [clip];
  }, [rawAnimations]);

  const { actions } = useAnimations(animations, group);

  useEffect(() => {
    const action = actions?.watch;
    if (!action) return;
    action.reset().play();
    return () => {
      action.stop();
    };
  }, [actions]);

  return (
    <group ref={group} dispose={null}>
      <group rotation-x={-Math.PI / 2}>
        <primitive object={nodes.Hips} />
        <skinnedMesh
          name="Wolf3D_Avatar"
          geometry={nodes.Wolf3D_Avatar.geometry}
          material={materials.Wolf3D_Avatar}
          skeleton={nodes.Wolf3D_Avatar.skeleton}
          morphTargetDictionary={nodes.Wolf3D_Avatar.morphTargetDictionary}
          morphTargetInfluences={nodes.Wolf3D_Avatar.morphTargetInfluences}
        />
      </group>
    </group>
  );
}

export default Avatar;
