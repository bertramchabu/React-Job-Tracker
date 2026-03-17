import { useState, useEffect } from 'react';
import { Job, JobStatus, COLUMNS } from '../types';

interface Props {
  onSubmit: (job: Omit<Job, 'id' | 'createdAt'>) => void;
  onClose: () => void;
  editJob?: Job | null;
}

const empty = {
  company: '', role: '', location: '', salary: '',
  url: '', notes: '', status: 'Applied' as JobStatus,
  appliedDate: new Date().toISOString().split('T')[0],
};

export default function JobForm({ onSubmit, onClose, editJob }: Props) {
  const [form, setForm] = useState(empty);

  useEffect(() => {
    if (editJob) {
      const { id, createdAt, ...rest } = editJob;
      setForm(rest);
    } else {
      setForm(empty);
    }
  }, [editJob]);

  const handle = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.company.trim() || !form.role.trim()) return;
    onSubmit(form);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h2>{editJob ? 'Edit Application' : 'Add Application'}</h2>
        <form onSubmit={submit}>
          <div className="form-row">
            <label>Company *
              <input name="company" value={form.company} onChange={handle} placeholder="Google" required />
            </label>
            <label>Role *
              <input name="role" value={form.role} onChange={handle} placeholder="Software Engineer" required />
            </label>
          </div>
          <div className="form-row">
            <label>Location
              <input name="location" value={form.location} onChange={handle} placeholder="Nairobi / Remote" />
            </label>
            <label>Salary / Range
              <input name="salary" value={form.salary} onChange={handle} placeholder="KES 150k–200k" />
            </label>
          </div>
          <div className="form-row">
            <label>Status
              <select name="status" value={form.status} onChange={handle}>
                {COLUMNS.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
              </select>
            </label>
            <label>Applied Date
              <input type="date" name="appliedDate" value={form.appliedDate} onChange={handle} />
            </label>
          </div>
          <label>Job URL
            <input name="url" value={form.url} onChange={handle} placeholder="https://..." />
          </label>
          <label>Notes
            <textarea name="notes" value={form.notes} onChange={handle} placeholder="Recruiter name, next steps..." rows={3} />
          </label>
          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-submit">{editJob ? 'Save Changes' : 'Add Job'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
