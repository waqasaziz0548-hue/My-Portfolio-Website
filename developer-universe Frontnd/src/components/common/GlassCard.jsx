export default function GlassCard({ as: T = 'div', className = '', children, ...p }) { return <T className={`glass ${className}`} {...p}>{children}</T>; }
