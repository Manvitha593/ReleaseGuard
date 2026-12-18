
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

function Releases() {
  const [releases, setReleases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [verifyingId, setVerifyingId] = useState(null);
  const [message, setMessage] = useState('');

  const fetchReleases = async () => {
    try {
      const response = await api.get('/releases');
      setReleases(response.data.data);
      setError('');
    } catch (err) {
      setError('Unable to load releases. Please check your backend.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReleases();
  }, []);

  const handleVerify = async (releaseId) => {
    setVerifyingId(releaseId);
    setMessage('');

    try {
      const response = await api.post(
        `/verifications/${releaseId}/verify`
      );

      const result = response.data.data;

      setMessage(
        `Verification ${result.outcome}: HTTP ${result.actualStatus ?? 'Unavailable'}`
      );
    } catch (err) {
      setMessage('Verification request failed. Please try again.');
      console.error(err);
    } finally {
      setVerifyingId(null);
    }
  };

  if (loading) {
    return <p className="text-slate-500">Loading releases...</p>;
  }

  if (error) {
    return <p className="text-red-600">{error}</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          Releases
        </h1>
        <p className="mt-2 text-slate-500">
          View and verify all your registered releases.
        </p>
      </div>

      {message && (
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800">
          {message}
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-100 text-slate-600">
            <tr>
              <th className="px-5 py-4">Application</th>
              <th className="px-5 py-4">Version</th>
              <th className="px-5 py-4">Environment</th>
              <th className="px-5 py-4">Expected Status</th>
              <th className="px-5 py-4">Health Check URL</th>
              <th className="px-5 py-4">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {releases.map((release) => (
              <tr key={release._id} className="hover:bg-slate-50">
                <td className="px-5 py-4 font-medium text-slate-800">
                  {release.applicationName}
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {release.version}
                </td>

                <td className="px-5 py-4">
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                    {release.environment}
                  </span>
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {release.expectedStatus}
                </td>

                <td className="max-w-xs truncate px-5 py-4 text-slate-500">
                  {release.healthCheckUrl}
                </td>

                <td className="px-5 py-4">
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => handleVerify(release._id)}
                      disabled={verifyingId === release._id}
                      className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white hover:bg-blue-700 disabled:opacity-50"
                    >
                      {verifyingId === release._id ? 'Verifying...' : 'Verify'}
                    </button>

                    <Link
                      to={`/releases/${release._id}`}
                      className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100"
                    >
                      Details
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {releases.length === 0 && (
          <p className="p-8 text-center text-slate-500">
            No releases registered yet.
          </p>
        )}
      </div>

      <p className="text-sm text-slate-500">
        Total registered releases: {releases.length}
      </p>
    </div>
  );
}

export default Releases;
