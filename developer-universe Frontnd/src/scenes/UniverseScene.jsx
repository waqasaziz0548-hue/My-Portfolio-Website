import { Suspense, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import StarField from "../components/universe/StarField";
import Planet3D from "../components/planets/Planet3D";
import { PLANETS } from "../data/universe";
function Rig({ target }) {
  const { camera, pointer } = useThree();
  useFrame(() => {
    const goal = target
      ? new THREE.Vector3(...target).add(new THREE.Vector3(0, 0, 3.2))
      : new THREE.Vector3(pointer.x * 0.8, pointer.y * 0.5, 9);
    camera.position.lerp(goal, target ? 0.06 : 0.04);
    camera.lookAt(
      target ? new THREE.Vector3(...target) : new THREE.Vector3(0, 0, -2),
    );
  });
  return null;
}
function Layout({ selected, onSelect, mobile }) {
  const { size } = useThree();
  const k = Math.min(1, size.width / 1000);
  return PLANETS.map((p, i) => {
    const pos = [p.pos[0] * k, p.pos[1] * (mobile ? 1.4 : 1), p.pos[2]];
    return (
      <Planet3D
        key={p.id}
        planet={{ ...p, size: p.size * (0.6 + 0.4 * k) }}
        index={i}
        position={pos}
        selected={selected?.id === p.id}
        onSelect={(pl) => onSelect(pl, pos)}
      />
    );
  });
}
export default function UniverseScene({ selected, target, onSelect, mobile }) {
  useEffect(
    () => () => {
      document.body.style.cursor = "";
    },
    [],
  );
  return (
    <Canvas
      dpr={[1, mobile ? 1.25 : 2]}
      camera={{ position: [0, 0, 9], fov: 55 }}
      aria-label="Interactive 3D universe of planets"
    >
      <color attach="background" args={["#050816"]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[6, 6, 6]} intensity={2.2} color="#e0f2fe" />
      <pointLight position={[-8, -3, 2]} intensity={25} color="#A855F7" />
      <Suspense fallback={null}>
        <StarField count={mobile ? 1500 : 4500} />
        <Layout selected={selected} onSelect={onSelect} mobile={mobile} />
      </Suspense>
      <Rig target={target} />
    </Canvas>
  );
}
