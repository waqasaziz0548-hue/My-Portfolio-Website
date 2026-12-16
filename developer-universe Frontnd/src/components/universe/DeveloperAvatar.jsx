import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import gsap from "gsap";
const skin = "#d9a77c",
  shirt = "#1e293b",
  dark = "#0f172a";
export default function DeveloperAvatar({ onWave }) {
  const root = useRef(),
    body = useRef(),
    head = useRef(),
    arm = useRef(),
    [wave, setWave] = useState(false);
  useEffect(() => {
    gsap.fromTo(
      root.current.scale,
      { x: 0.01, y: 0.01, z: 0.01 },
      { x: 1, y: 1, z: 1, duration: 1.2, ease: "back.out(1.4)" },
    );
    const t = setTimeout(() => setWave(true), 1300),
      t2 = setTimeout(() => setWave(false), 3600);
    return () => {
      clearTimeout(t);
      clearTimeout(t2);
    };
  }, []);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    body.current.position.y = Math.sin(t * 1.6) * 0.025;
    head.current.rotation.y = Math.sin(t * 0.6) * 0.3;
    head.current.rotation.x = Math.sin(t * 0.9) * 0.04;
    arm.current.rotation.z = wave
      ? 2.7 + Math.sin(t * 9) * 0.35
      : 0.12 + Math.sin(t * 1.2) * 0.04;
  });
  return (
    <group
      ref={root}
      position={[0, -1.1, 0]}
      onClick={() => {
        setWave(true);
        onWave?.();
        setTimeout(() => setWave(false), 2200);
      }}
    >
      <group ref={body}>
        <mesh position={[0, 1.05, 0]}>
          <capsuleGeometry args={[0.36, 0.7, 8, 20]} />
          <meshStandardMaterial color={shirt} roughness={0.6} />
        </mesh>
        <mesh position={[0, 1.15, 0.37]}>
          <boxGeometry args={[0.28, 0.05, 0.02]} />
          <meshStandardMaterial
            color="#38BDF8"
            emissive="#38BDF8"
            emissiveIntensity={1.6}
          />
        </mesh>
        <group ref={head} position={[0, 1.95, 0]}>
          <mesh>
            <sphereGeometry args={[0.29, 32, 32]} />
            <meshStandardMaterial color={skin} roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.04, -0.01]} rotation={[-0.15, 0, 0]}>
            <sphereGeometry
              args={[0.31, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]}
            />
            <meshStandardMaterial color="#111827" roughness={0.9} />
          </mesh>
          {[-0.1, 0.1].map((x) => (
            <mesh key={x} position={[x, 0.03, 0.26]}>
              <sphereGeometry args={[0.03, 12, 12]} />
              <meshStandardMaterial color="#0b1026" />
            </mesh>
          ))}
          <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[0.3, 0.015, 8, 32, Math.PI]} />
            <meshStandardMaterial
              color="#A855F7"
              emissive="#A855F7"
              emissiveIntensity={1.2}
            />
          </mesh>
        </group>
        <mesh position={[-0.5, 0.95, 0.15]} rotation={[0.9, 0, -0.15]}>
          <capsuleGeometry args={[0.1, 0.5, 6, 12]} />
          <meshStandardMaterial color={shirt} />
        </mesh>
        <group ref={arm} position={[0.46, 1.4, 0]}>
          <mesh position={[0, -0.3, 0]}>
            <capsuleGeometry args={[0.1, 0.5, 6, 12]} />
            <meshStandardMaterial color={shirt} />
          </mesh>
          <mesh position={[0, -0.7, 0]}>
            <sphereGeometry args={[0.11, 16, 16]} />
            <meshStandardMaterial color={skin} />
          </mesh>
        </group>
        {[-0.2, 0.2].map((x) => (
          <mesh
            key={x}
            position={[x, 0.35, 0.35]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <capsuleGeometry args={[0.13, 0.5, 6, 12]} />
            <meshStandardMaterial color={dark} />
          </mesh>
        ))}
      </group>
      <mesh position={[0, 0.55, 0.95]}>
        <boxGeometry args={[1.8, 0.07, 0.8]} />
        <meshStandardMaterial color="#0B1026" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.9, 0.85]} rotation={[-0.2, 0, 0]}>
        <boxGeometry args={[1.0, 0.6, 0.04]} />
        <meshStandardMaterial
          color="#071225"
          emissive="#22D3EE"
          emissiveIntensity={0.55}
        />
      </mesh>
    </group>
  );
}
