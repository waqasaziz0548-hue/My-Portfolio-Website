import { Canvas } from '@react-three/fiber';
import { useLocation } from 'react-router-dom';
import StarField from './StarField';
import NebulaEffect from './NebulaEffect';
import { usePerf } from '../../context/PerformanceContext';
export default function GalaxyBackground() {
  const { use3D, mobile } = usePerf();
  const { pathname } = useLocation();
  const own = pathname === '/universe';
  return (
    <div className="galaxy-bg" aria-hidden="true">
      <NebulaEffect />
      {use3D && !own && <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 1], fov: 70 }} gl={{ antialias: false, powerPreference: 'low-power' }}><StarField count={mobile ? 700 : 2200} /></Canvas>}
      {!use3D && <div className="static-stars" />}
    </div>
  );
}
