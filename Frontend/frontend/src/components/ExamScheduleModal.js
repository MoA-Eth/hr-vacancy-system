import React, { useState } from 'react';

const toLocalInput = (iso) => {
  if (!iso) return '';
  const d = new Date(iso);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

function ExamScheduleModal({ initialDatetime, initialLocation, onCancel, onSubmit }) {
  const [datetime, setDatetime] = useState(toLocalInput(initialDatetime));
  const [location, setLocation] = useState(initialLocation || '');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!datetime || !location.trim()) {
      setError('Exam date/time and location are required');
      return;
    }
    setSaving(true);
    try {
      await onSubmit({
        exam_datetime: new Date(datetime).toISOString(),
        exam_location: location.trim(),
      });
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save exam schedule');
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <form onSubmit={handleSubmit} className="card p-6 w-full max-w-md space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Written Exam Schedule</h2>
          <p className="text-xs text-gray-500 mt-1">
            The candidate will be emailed the exam date, time and place.
          </p>
        </div>
        <div>
          <label className="form-label">Exam date &amp; time *</label>
          <input
            type="datetime-local"
            value={datetime}
            onChange={(e) => setDatetime(e.target.value)}
            className="form-input"
          />
        </div>
        <div>
          <label className="form-label">Exam location *</label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. MoA Head Office, Room 204"
            className="form-input"
          />
        </div>
        {error && <p className="form-error">{error}</p>}
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onCancel} className="btn-secondary" disabled={saving}>Cancel</button>
          <button type="submit" className="btn-primary" disabled={saving}>
            {saving ? 'Sending...' : 'Save & Send Email'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ExamScheduleModal;
