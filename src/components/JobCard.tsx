import { Job, JobStatus, COLUMNS } from '../types';

interface Props {
  job: Job;
  onDelete: (id: string) => void;
  onMove: (id: string, status: JobStatus) => void;
  onEdit: (job: Job) => void;
}

export default function JobCard({ job, onDelete, onMove, onEdit }: Props) {
  const col = COLUMNS.find(c => c.id === job.status)!;

  return (
    <div className="job-card">
      <div className="job-card-header">
        <span className="company">{job.company}</span>
        <span className="status-badge" style={{ borderColor: col.color, color: col.color }}>
          {job.status}
        </span>
      </div>
      <div className="role">{job.role}</div>
      {job.location && <div className="meta">📍 {job.location}</div>}
      {job.salary  && <div className="meta">💰 {job.salary}</div>}
      {job.appliedDate && <div className="meta">📅 {job.appliedDate}</div>}
      {job.notes && <div className="notes">{job.notes}</div>}
      {job.url && (
        <a href={job.url} target="_blank" rel="noreferrer" className="job-link">
          View Posting ↗
        </a>
      )}
      <div className="card-actions">
        <select
          value={job.status}
          onChange={e => onMove(job.id, e.target.value as JobStatus)}
          className="move-select"
        >
          {COLUMNS.map(c => (
            <option key={c.id} value={c.id}>{c.label}</option>
          ))}
        </select>
        <button className="btn-edit" onClick={() => onEdit(job)}>Edit</button>
        <button className="btn-delete" onClick={() => onDelete(job.id)}>✕</button>
      </div>
    </div>
  );
}
