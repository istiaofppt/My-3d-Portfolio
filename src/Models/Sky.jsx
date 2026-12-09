/* eslint-disable no-unused-vars */
import React, { useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import skyScene from "../assets/3d/sky.glb";

const Sky = ({ isRotating, islandRotationRef }) => {
  const { scene } = useGLTF(skyScene);
  const skyRef = useRef();

  useFrame(() => {
    if (skyRef.current && islandRotationRef) {
      skyRef.current.rotation.y +=
        (islandRotationRef.current - skyRef.current.rotation.y) * 0.05;
    }
  });

  return (
    <group ref={skyRef}>
      <primitive object={scene} />
    </group>
  );
};

export default Sky;