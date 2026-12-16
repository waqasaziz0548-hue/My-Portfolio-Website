import { NavLink, useNavigate, Outlet } from 'react-router-dom';
import {
  LogOut,
  LayoutDashboard,
  FolderKanban,
  MessageSquare,
  UserRound,
  BarChart3,
} from 'lucide-react';
import { adminLogout } from '../services/api';
import './admin.css';

export default function AdminLayout() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await adminLogout();
    } finally {
      navigate('/admin/login', { replace: true });
    }
  };

  const navClass = ({ isActive }) => isActive ? 'active' : '';

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <h2>Developer Universe</h2>
        <p className="admin-sidebar-label">ADMIN PANEL</p>

        <nav>
          <NavLink to="/admin/dashboard" end className={navClass}>
            <LayoutDashboard size={18} /> Dashboard
          </NavLink>

          <NavLink to="/admin/projects" className={navClass}>
            <FolderKanban size={18} /> Projects
          </NavLink>

          <NavLink to="/admin/messages" className={navClass}>
            <MessageSquare size={18} /> Messages
          </NavLink>

          <NavLink to="/admin/profile" className={navClass}>
            <UserRound size={18} /> Profile
          </NavLink>

          <NavLink to="/admin/analytics" className={navClass}>
  <BarChart3 size={18} /> Analytics
</NavLink>
        </nav>

        <button className="admin-logout" onClick={handleLogout}>
          <LogOut size={18} /> Logout
        </button>
      </aside>

      <Outlet />
    </div>
  );
}
