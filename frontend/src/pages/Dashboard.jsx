
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [lastSuccessful, setLastSuccessful] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const summaryResponse = await api.get(
          '/verifications/dashboard/summary'
        );

        setSummary(summaryResponse.data.data);

        // Fetch the most recently successful verification.
        try {
          const successResponse = await api.get(
            '/releases/last-successful'
          );

          setLastSuccessful(successResponse.data.data);
        } catch (err) {
          // A 404 simply means no successful verification exists yet.
          if (err.response?.status !== 404) {
            console.error('Last successful release error:', err);
          }
          setLastSuccessful(null);
        }
      } catch (err) {
        setError('Unable to load dashboard data. Please check your backend.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return <p className="p-8">Loading dashboard...</p>;
  }

  if (error) {
    return <p className="p-8 text-red-500">{error}</p>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          Dashboard
        </h1>
        <p className="mt-2 text-slate-500">
          Monitor your releases and verification activity.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          title="Total Releases"
          value={summary.totalReleases}
        />

        <StatCard
          title="Successful Verifications"
          value={summary.successfulVerifications}
        />

        <StatCard
          title="Failed Verifications"
          value={summary.failedVerifications}
        />
      </div>

      {/* Last Successful Release */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="mb-5 text-xl font-semibold text-slate-800">
          Last Successful Release
        </h2>

        {lastSuccessful ? (
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-slate-800">
                {lastSuccessful.release.applicationName}
              </h3>

              <p className="text-sm text-slate-500">
                Version {lastSuccessful.release.version} ·{' '}
                {lastSuccessful.release.environment}
              </p>

              <p className="text-sm text-slate-600">
                HTTP {lastSuccessful.actualStatus} ·{' '}
                {lastSuccessful.responseTime} ms
              </p>

              <p className="text-xs text-slate-400">
                Verified: {new Date(
                  lastSuccessful.verifiedAt
                ).toLocaleString()}
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 sm:items-end">
              <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
                SUCCESS
              </span>

              <Link
                to={`/releases/${lastSuccessful.release._id}`}
                className="text-sm font-medium text-blue-600 hover:text-blue-800"
              >
                View Release Details →
              </Link>
            </div>
          </div>
        ) : (
          <p className="text-slate-500">
            No successful verification recorded yet.
          </p>
        )}
      </section>

      {/* Recent Verification Activity */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="mb-5 text-xl font-semibold text-slate-800">
          Recent Verification Activity
        </h2>

        {summary.recentActivity.length === 0 ? (
          <p className="text-slate-500">
            No verification activity yet.
          </p>
        ) : (
          <div className="space-y-4">
            {summary.recentActivity.map((item) => (
              <div
                key={item._id}
                className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="font-medium text-slate-800">
                    {item.release?.applicationName || 'Unknown application'}
                  </p>

                  <p className="text-sm text-slate-500">
                    Version {item.release?.version || 'N/A'} ·{' '}
                    {item.release?.environment || 'N/A'}
                  </p>

                  <p className="text-sm text-slate-500">
                    HTTP {item.actualStatus ?? 'Unavailable'} ·{' '}
                    {item.responseTime ?? 'N/A'} ms
                  </p>
                </div>

                <span
                  className={`w-fit rounded-full px-3 py-1 text-sm font-semibold ${
                    item.outcome === 'SUCCESS'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {item.outcome}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function StatCard({ title, value }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <p className="mt-3 text-3xl font-bold text-slate-800">{value}</p>
    </div>
  );
}

export default Dashboard;
