
import { useEffect, useState } from 'react';
import {
  FolderKanban,
  MessageSquare,
  UserRound,
  BarChart3,
} from 'lucide-react';

import { getAdminMessages } from '../services/api';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalMessages: 0,
    unreadMessages: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    const loadMessageStats = async () => {
      try {
        setLoading(true);
        setError('');

        const [allMessages, unreadMessages] = await Promise.all([
          getAdminMessages({ page: 1, limit: 1 }),
          getAdminMessages({ page: 1, limit: 1, status: 'New' }),
        ]);

        if (!active) return;

        setStats({
          totalMessages: allMessages.pagination?.total ?? 0,
          unreadMessages: unreadMessages.pagination?.total ?? 0,
        });
      } catch (err) {
        if (active) {
          setError(err.message || 'Could not load message statistics.');
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadMessageStats();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="admin-dashboard">
      <main className="admin-dashboard-main">
        <header className="admin-dashboard-header">
          <div>
            <p>ADMINISTRATION</p>
            <h1>Dashboard Overview</h1>
          </div>
          <span className="admin-status">Administrator</span>
        </header>

        <section className="admin-welcome">
          <h2>Welcome to your Admin Panel</h2>
          <p>
            Manage your portfolio, projects, messages and professional profile
            from one place.
          </p>
        </section>

        <section className="admin-dashboard-stats">
          <article className="admin-stat-card">
            <div className="admin-stat-icon">
              <MessageSquare size={22} />
            </div>
            <div>
              <p>Total Messages</p>
              <h2>
                {loading ? '...' : stats.totalMessages}
              </h2>
            </div>
          </article>

          <article className="admin-stat-card">
            <div className="admin-stat-icon unread-icon">
              <MessageSquare size={22} />
            </div>
            <div>
              <p>Unread Messages</p>
              <h2>
                {loading ? '...' : stats.unreadMessages}
              </h2>
            </div>
          </article>
        </section>

        {error && (
          <p className="admin-dashboard-error" role="alert">
            {error}
          </p>
        )}

        <section className="admin-dashboard-cards">
          <article>
            <FolderKanban size={25} />
            <h3>Projects</h3>
            <p>Manage portfolio projects</p>
          </article>

          <article>
            <MessageSquare size={25} />
            <h3>Messages</h3>
            <p>
              {loading
                ? 'Loading messages...'
                : `${stats.unreadMessages} unread messages`}
            </p>
          </article>

          <article>
            <UserRound size={25} />
            <h3>Profile</h3>
            <p>Update your information</p>
          </article>

          <article>
            <BarChart3 size={25} />
            <h3>Analytics</h3>
            <p>Monitor portfolio activity</p>
          </article>
        </section>
      </main>
    </div>
  );
}
