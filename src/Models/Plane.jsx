/* eslint-disable no-unused-vars */
import { useRef, useEffect } from 'react'
import planeScene from '../assets/3d/plane.glb'
import { useGLTF, useAnimations } from '@react-three/drei'
const Plane = ({isRotating, ...props}) => {
    const ref = useRef();
    const { scene, animations } = useGLTF(planeScene);
    console.log(scene);
    const { actions } = useAnimations(animations, ref);
    useEffect(() => {
      const action = actions["Take 001"];

      if (!action) return;

      action.reset();
      action.play();

      console.log("Playing animation");
    }, [actions]);
  return (
    <mesh {...props} ref={ref}>
      <primitive object={scene} />
    </mesh>
  )
}

export default Plane