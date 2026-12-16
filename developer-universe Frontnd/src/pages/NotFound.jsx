import { Link } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle';
export default function NotFound() { useDocumentTitle('404'); return <section className="center-screen"><h1 className="grad big">404</h1><p className="muted">This region of space is empty.</p><Link to="/universe" className="btn btn-primary">Back to Universe</Link></section>; }
