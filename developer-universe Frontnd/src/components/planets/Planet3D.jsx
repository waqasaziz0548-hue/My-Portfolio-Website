import { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { makePlanetTexture } from "./textures";
import PlanetTooltip from "./PlanetTooltip";
export default function Planet3D({
  planet,
  position,
  index,
  selected,
  onSelect,
}) {
  const mesh = useRef();
  const [hover, setHover] = useState(false);
  const map = useMemo(
    () => makePlanetTexture(planet.c1, planet.c2, index + 1),
    [planet.c1, planet.c2, index],
  );
  useFrame((_, d) => {
    mesh.current.rotation.y += d * 0.12;
    const s = hover || selected ? 1.08 : 1;
    mesh.current.scale.lerp(new THREE.Vector3(s, s, s), 0.1);
  });
  const over = (e) => {
    e.stopPropagation();
    setHover(true);
    document.body.style.cursor = "pointer";
  };
  const out = () => {
    setHover(false);
    document.body.style.cursor = "";
  };
  return (
    <group position={position}>
      <mesh
        ref={mesh}
        onPointerOver={over}
        onPointerOut={out}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(planet);
        }}
      >
        <sphereGeometry args={[planet.size, 48, 48]} />
        <meshStandardMaterial map={map} roughness={0.85} metalness={0.05} />
      </mesh>
      <mesh scale={1.14}>
        <sphereGeometry args={[planet.size, 32, 32]} />
        <meshBasicMaterial
          color={planet.c1}
          transparent
          opacity={hover ? 0.22 : 0.1}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      {planet.ring && (
        <mesh rotation={[Math.PI / 2.4, 0.2, 0]}>
          <ringGeometry args={[planet.size * 1.4, planet.size * 2, 64]} />
          <meshBasicMaterial
            color={planet.c1}
            transparent
            opacity={0.35}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      )}
      {hover && (
        <Html
          position={[0, planet.size + 0.5, 0]}
          center
          style={{ pointerEvents: "none" }}
        >
          <PlanetTooltip planet={planet} />
        </Html>
      )}
    </group>
  );
}
