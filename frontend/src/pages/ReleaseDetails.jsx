
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';

function ReleaseDetails() {
  const { id } = useParams();

  const [release, setRelease] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const [releaseResponse, historyResponse] = await Promise.all([
          api.get(`/releases/${id}`),
          api.get(`/verifications/${id}`),
        ]);

        setRelease(releaseResponse.data.data);
        setHistory(historyResponse.data.data);
      } catch (err) {
        setError('Unable to load release details.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  if (loading) {
    return <p className="text-slate-500">Loading release details...</p>;
  }

  if (error || !release) {
    return <p className="text-red-600">{error || 'Release not found.'}</p>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          {release.applicationName}
        </h1>
        <p className="mt-2 text-slate-500">
          Release version {release.version}
        </p>
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="mb-5 text-xl font-semibold text-slate-800">
          Release Information
        </h2>

        <div className="grid gap-5 sm:grid-cols-2">
          <Info label="Application" value={release.applicationName} />
          <Info label="Version" value={release.version} />
          <Info label="Environment" value={release.environment} />
          <Info label="Expected HTTP Status" value={release.expectedStatus} />
          <Info label="Commit ID" value={release.commitId || 'Not provided'} />
          <Info label="Health Check URL" value={release.healthCheckUrl} />
        </div>

        {release.releaseNotes && (
          <div className="mt-6 border-t border-slate-100 pt-5">
            <p className="text-sm font-medium text-slate-500">
              Release Notes
            </p>
            <p className="mt-2 text-slate-700">
              {release.releaseNotes}
            </p>
          </div>
        )}
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="mb-5 text-xl font-semibold text-slate-800">
          Verification History
        </h2>

        {history.length === 0 ? (
          <p className="text-slate-500">
            No verification attempts have been recorded for this release.
          </p>
        ) : (
          <div className="space-y-4">
            {history.map((item) => (
              <div
                key={item._id}
                className="flex flex-col justify-between gap-4 rounded-lg border border-slate-100 p-4 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <p className="font-medium text-slate-800">
                    HTTP {item.actualStatus ?? 'Unavailable'}
                  </p>

                  <p className="text-sm text-slate-500">
                    Expected: {item.expectedStatus}
                  </p>

                  <p className="text-sm text-slate-500">
                    Response time: {item.responseTime ?? 'N/A'} ms
                  </p>

                  <p className="text-xs text-slate-400">
                    {new Date(item.verifiedAt).toLocaleString()}
                  </p>

                  {item.errorMessage && (
                    <p className="text-sm text-red-600">
                      {item.errorMessage}
                    </p>
                  )}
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

function Info({ label, value }) {
  return (
    <div className="min-w-0">
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <p className="mt-1 break-words text-slate-800">{value}</p>
    </div>
  );
}

export default ReleaseDetails;
