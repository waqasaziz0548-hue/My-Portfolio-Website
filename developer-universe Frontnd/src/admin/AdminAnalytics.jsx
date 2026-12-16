
import { useEffect, useState } from 'react';
import {
  getAnalyticsOverview,
  getAnalyticsPages,
  getAnalyticsRecentVisitors,
} from '../services/api';
import {
  Eye,
  CalendarDays,
  TrendingUp,
  Monitor,
  Smartphone,
  Tablet,
  Globe,
  RefreshCw,
  BarChart3,
} from 'lucide-react';
import './admin.css';

const formatNumber = (value) =>
  Number(value || 0).toLocaleString();

const formatDate = (value) => {
  if (!value) return 'N/A';

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? 'N/A'
    : date.toLocaleString();
};

const getDeviceIcon = (device) => {
  const value = String(device || '').toLowerCase();

  if (value.includes('mobile')) return Smartphone;
  if (value.includes('tablet')) return Tablet;

  return Monitor;
};

function TrafficChart({ data = [] }) {
  if (!data.length) {
    return <p className="analytics-empty">No traffic data available yet.</p>;
  }

  const width = 700;
  const height = 230;
  const padding = 35;

  const values = data.map((item) => Number(item.views || 0));
  const max = Math.max(...values, 1);

  const points = values.map((value, index) => {
    const x = padding + (index / Math.max(data.length - 1, 1)) * (width - padding * 2);
    const y = height - padding - (value / max) * (height - padding * 2);

    return `${x},${y}`;
  });

  const linePoints = points.join(' ');
  const firstX = padding;
  const lastX = width - padding;
  const bottomY = height - padding;

  return (
    <div className="analytics-chart">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label="Daily page views over the last 30 days"
      >
        {[0, 1, 2, 3].map((item) => {
          const y = padding + (item / 3) * (height - padding * 2);

          return (
            <line
              key={item}
              x1={padding}
              y1={y}
              x2={width - padding}
              y2={y}
              stroke="rgba(255,255,255,0.09)"
              strokeDasharray="4 5"
            />
          );
        })}

        <polygon
          points={`${firstX},${bottomY} ${linePoints} ${lastX},${bottomY}`}
          fill="rgba(111,126,255,0.13)"
        />

        <polyline
          points={linePoints}
          fill="none"
          stroke="#8290ff"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {values.map((value, index) => {
          const [x, y] = points[index].split(',');

          return (
            <circle
              key={index}
              cx={x}
              cy={y}
              r="3"
              fill="#a4adff"
            />
          );
        })}
      </svg>

      <div className="analytics-chart-labels">
        <span>{data[0]?.day || ''}</span>
        <span>{data[Math.floor(data.length / 2)]?.day || ''}</span>
        <span>{data[data.length - 1]?.day || ''}</span>
      </div>
    </div>
  );
}

export default function AdminAnalytics() {
  const [overview, setOverview] = useState(null);
  const [pages, setPages] = useState([]);
  const [visitors, setVisitors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const loadAnalytics = async (refresh = false) => {
    if (refresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    setError('');

    try {
      const [overviewResponse, pagesResponse, visitorsResponse] =
        await Promise.all([
          getAnalyticsOverview(),
          getAnalyticsPages(),
          getAnalyticsRecentVisitors(),
        ]);

      setOverview(overviewResponse.data || {});
      setPages(pagesResponse.data || []);
      setVisitors(visitorsResponse.data || []);
    } catch (err) {
      setError(err.message || 'Could not load analytics data.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadAnalytics();
  }, []);

  const devices = overview?.devices || [];
  const referrers = overview?.referrers || [];
  const trend = overview?.trend || [];

  const maxPageViews = Math.max(
    ...pages.map((page) => Number(page.views || 0)),
    1
  );

  const maxDeviceViews = Math.max(
    ...devices.map((device) => Number(device.views || 0)),
    1
  );

  if (loading) {
    return (
      <div className="admin-analytics">
        <p className="analytics-loading">Loading analytics...</p>
      </div>
    );
  }

  return (
    <div className="admin-analytics">
      <header className="analytics-header">
        <div>
          <p>WEBSITE PERFORMANCE</p>
          <h1>Analytics Overview</h1>
          <span>Monitor your portfolio website traffic and visitors.</span>
        </div>

        <button
          className="analytics-refresh"
          onClick={() => loadAnalytics(true)}
          disabled={refreshing}
        >
          <RefreshCw size={16} />
          {refreshing ? 'Refreshing...' : 'Refresh Data'}
        </button>
      </header>

      {error && (
        <div className="analytics-error" role="alert">
          {error}
          <button onClick={() => loadAnalytics(true)}>
            Try Again
          </button>
        </div>
      )}

      <section className="analytics-stats">
        <article>
          <div className="analytics-stat-icon purple">
            <Eye size={21} />
          </div>
          <p>Total Page Views</p>
          <h2>{formatNumber(overview?.total)}</h2>
          <span>All recorded visits</span>
        </article>

        <article>
          <div className="analytics-stat-icon blue">
            <CalendarDays size={21} />
          </div>
          <p>Last 7 Days</p>
          <h2>{formatNumber(overview?.last7Days)}</h2>
          <span>Views in the last week</span>
        </article>

        <article>
          <div className="analytics-stat-icon green">
            <TrendingUp size={21} />
          </div>
          <p>Last 30 Days</p>
          <h2>{formatNumber(overview?.last30Days)}</h2>
          <span>Views in the last month</span>
        </article>

        <article>
          <div className="analytics-stat-icon orange">
            <Globe size={21} />
          </div>
          <p>Tracked Pages</p>
          <h2>{formatNumber(pages.length)}</h2>
          <span>Pages with recorded views</span>
        </article>
      </section>

      <section className="analytics-panel">
        <div className="analytics-panel-heading">
          <div>
            <h2><BarChart3 size={19} /> Traffic Trend</h2>
            <p>Daily page views over the last 30 days</p>
          </div>
        </div>

        <TrafficChart data={trend} />
      </section>

      <div className="analytics-two-column">
        <section className="analytics-panel">
          <div className="analytics-panel-heading">
            <div>
              <h2>Device Breakdown</h2>
              <p>Visitor devices in the last 30 days</p>
            </div>
          </div>

          {devices.length ? (
            <div className="analytics-device-list">
              {devices.map((item) => {
                const DeviceIcon = getDeviceIcon(item.device);
                const percentage = Math.round(
                  (Number(item.views || 0) / maxDeviceViews) * 100
                );

                return (
                  <div className="analytics-device" key={item.device}>
                    <div className="analytics-device-info">
                      <span>
                        <DeviceIcon size={17} />
                        {item.device || 'Unknown'}
                      </span>
                      <strong>{formatNumber(item.views)}</strong>
                    </div>

                    <div className="analytics-progress">
                      <span style={{ width: `${percentage}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="analytics-empty">No device data available yet.</p>
          )}
        </section>

        <section className="analytics-panel">
          <div className="analytics-panel-heading">
            <div>
              <h2>Traffic Sources</h2>
              <p>Where your visitors came from</p>
            </div>
          </div>

          {referrers.length ? (
            <div className="analytics-source-list">
              {referrers.map((item, index) => (
                <div className="analytics-source" key={`${item.referrer}-${index}`}>
                  <span>
                    <Globe size={16} />
                    {item.referrer || 'Direct'}
                  </span>
                  <strong>{formatNumber(item.views)}</strong>
                </div>
              ))}
            </div>
          ) : (
            <p className="analytics-empty">No traffic sources available yet.</p>
          )}
        </section>
      </div>

      <section className="analytics-panel">
        <div className="analytics-panel-heading">
          <div>
            <h2>Top Visited Pages</h2>
            <p>Most popular pages on your website</p>
          </div>
        </div>

        {pages.length ? (
          <div className="analytics-table-wrap">
            <table className="analytics-table">
              <thead>
                <tr>
                  <th>Page Path</th>
                  <th>Total Views</th>
                  <th>Last 7 Days</th>
                  <th>Popularity</th>
                </tr>
              </thead>

              <tbody>
                {pages.map((page) => (
                  <tr key={page.path}>
                    <td>{page.path}</td>
                    <td>{formatNumber(page.views)}</td>
                    <td>{formatNumber(page.last7Days)}</td>
                    <td>
                      <div className="analytics-table-bar">
                        <span
                          style={{
                            width: `${(Number(page.views || 0) / maxPageViews) * 100}%`,
                          }}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="analytics-empty">No page views recorded yet.</p>
        )}
      </section>

      <section className="analytics-panel">
        <div className="analytics-panel-heading">
          <div>
            <h2>Recent Visits</h2>
            <p>Latest recorded website activity</p>
          </div>
        </div>

        {visitors.length ? (
          <div className="analytics-table-wrap">
            <table className="analytics-table">
              <thead>
                <tr>
                  <th>Page</th>
                  <th>Referrer</th>
                  <th>Device</th>
                  <th>Visited At</th>
                </tr>
              </thead>

              <tbody>
                {visitors.map((visitor, index) => (
                  <tr key={`${visitor.path}-${visitor.visitedAt}-${index}`}>
                    <td>{visitor.path}</td>
                    <td>{visitor.referrer || 'Direct'}</td>
                    <td>{visitor.device || 'Unknown'}</td>
                    <td>{formatDate(visitor.visitedAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="analytics-empty">No recent visits available yet.</p>
        )}
      </section>
    </div>
  );
}
