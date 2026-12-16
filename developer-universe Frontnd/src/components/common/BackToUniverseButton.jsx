import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
export default function BackToUniverseButton() { return <Link to="/universe" className="btn btn-ghost back"><ArrowLeft size={16} /> Back to Universe</Link>; }
