import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
export default function StarField({ count = 3000, radius = 40 }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const a = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = radius * (0.3 + Math.random() * 0.7), t = Math.random() * Math.PI * 2, p = Math.acos(2 * Math.random() - 1);
      a[i * 3] = r * Math.sin(p) * Math.cos(t); a[i * 3 + 1] = r * Math.sin(p) * Math.sin(t); a[i * 3 + 2] = r * Math.cos(p);
    }
    return a;
  }, [count, radius]);
  useFrame((_, d) => { if (ref.current) { ref.current.rotation.y += d * 0.008; ref.current.rotation.x += d * 0.002; } });
  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} /></bufferGeometry>
      <pointsMaterial color="#cfe8ff" size={0.07} sizeAttenuation transparent opacity={0.85} depthWrite={false} />
    </points>
  );
}
