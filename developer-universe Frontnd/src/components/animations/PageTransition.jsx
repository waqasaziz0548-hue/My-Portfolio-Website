import { motion } from 'framer-motion';
import { usePerf } from '../../context/PerformanceContext';
export default function PageTransition({ children }) {
  const { reducedMotion: r } = usePerf();
  return <motion.div initial={{ opacity: 0, y: r ? 0 : 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: r ? 0 : -12 }} transition={{ duration: r ? 0 : 0.3 }}>{children}</motion.div>;
}
