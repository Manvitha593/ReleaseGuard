
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function RegisterRelease() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    applicationName: '',
    version: '',
    environment: 'Development',
    healthCheckUrl: '',
    expectedStatus: 200,
    commitId: '',
    releaseNotes: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: name === 'expectedStatus' ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await api.post('/releases', formData);
      navigate('/releases');
    } catch (err) {
      setError(
        err.response?.data?.message || 'Failed to register release.'
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100';

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          Register Release
        </h1>
        <p className="mt-2 text-slate-500">
          Add a new application release for health monitoring.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        {error && (
          <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <div>
          <label className="text-sm font-medium text-slate-700">
            Application Name *
          </label>
          <input
            name="applicationName"
            value={formData.applicationName}
            onChange={handleChange}
            placeholder="e.g. Plant Bloom"
            className={inputClass}
            required
          />
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700">
            Version *
          </label>
          <input
            name="version"
            value={formData.version}
            onChange={handleChange}
            placeholder="e.g. 1.0.0"
            className={inputClass}
            required
          />
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700">
            Environment *
          </label>
          <select
            name="environment"
            value={formData.environment}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="Development">Development</option>
            <option value="Testing">Testing</option>
            <option value="Staging">Staging</option>
            <option value="Production">Production</option>
          </select>
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700">
            Health Check URL *
          </label>
          <input
            type="url"
            name="healthCheckUrl"
            value={formData.healthCheckUrl}
            onChange={handleChange}
            placeholder="https://example.com/health"
            className={inputClass}
            required
          />
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700">
            Expected HTTP Status *
          </label>
          <input
            type="number"
            name="expectedStatus"
            value={formData.expectedStatus}
            onChange={handleChange}
            min="100"
            max="599"
            className={inputClass}
            required
          />
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700">
            Commit ID (Optional)
          </label>
          <input
            name="commitId"
            value={formData.commitId}
            onChange={handleChange}
            placeholder="e.g. abc123"
            className={inputClass}
          />
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700">
            Release Notes (Optional)
          </label>
          <textarea
            name="releaseNotes"
            value={formData.releaseNotes}
            onChange={handleChange}
            placeholder="Describe the changes in this release..."
            rows="4"
            className={inputClass}
          />
        </div>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate('/releases')}
            className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Registering...' : 'Register Release'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default RegisterRelease;
