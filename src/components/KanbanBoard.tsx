import { Job, JobStatus, COLUMNS } from '../types';
import JobCard from './JobCard';

interface Props {
  jobs: Job[];
  onDelete: (id: string) => void;
  onMove: (id: string, status: JobStatus) => void;
  onEdit: (job: Job) => void;
}

export default function KanbanBoard({ jobs, onDelete, onMove, onEdit }: Props) {
  return (
    <div className="kanban">
      {COLUMNS.map(col => {
        const colJobs = jobs.filter(j => j.status === col.id);
        return (
          <div key={col.id} className="kanban-column">
            <div className="column-header" style={{ borderColor: col.color }}>
              <span>{col.label}</span>
              <span className="count" style={{ background: col.color }}>{colJobs.length}</span>
            </div>
            <div className="column-body">
              {colJobs.length === 0 && (
                <div className="empty-col">No applications</div>
              )}
              {colJobs
                .sort((a, b) => b.createdAt - a.createdAt)
                .map(job => (
                  <JobCard key={job.id} job={job} onDelete={onDelete} onMove={onMove} onEdit={onEdit} />
                ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
