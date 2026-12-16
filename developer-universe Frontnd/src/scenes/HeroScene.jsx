import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import DeveloperAvatar from '../components/universe/DeveloperAvatar';
import Planet3D from '../components/planets/Planet3D';
import { PLANETS } from '../data/universe';
export default function HeroScene({ mobile }) {
  const orbit = [[-2.4, 1.4, -1.5, 0], [2.6, 0.8, -2, 2], [2.2, -1.4, -1, 4]];
  return (
    <Canvas dpr={[1, mobile ? 1.25 : 2]} camera={{ position: [0, 0.6, 5.2], fov: 45 }} aria-label="3D developer avatar with floating planets">
      <ambientLight intensity={0.7} /><directionalLight position={[3, 4, 4]} intensity={2.4} /><pointLight position={[-4, 1, 2]} intensity={18} color="#A855F7" />
      <Suspense fallback={null}>
        <Float speed={1.2} floatIntensity={0.25} rotationIntensity={0.05}><DeveloperAvatar /></Float>
        {orbit.map(([x, y, z, i]) => <Float key={i} speed={1.5} floatIntensity={0.8}><Planet3D planet={{ ...PLANETS[i], size: 0.5, ring: i === 2 }} index={i} position={[x, y, z]} onSelect={() => {}} /></Float>)}
      </Suspense>
    </Canvas>
  );
}
