import { Job, COLUMNS } from '../types';

interface Props { jobs: Job[] }

export default function Stats({ jobs }: Props) {
  const total = jobs.length;
  const offers = jobs.filter(j => j.status === 'Offer').length;
  const interviews = jobs.filter(j => j.status === 'Interview').length;
  const rate = total > 0 ? Math.round((interviews / total) * 100) : 0;

  return (
    <div className="stats-bar">
      <div className="stat"><span className="stat-num">{total}</span><span className="stat-label">Total</span></div>
      {COLUMNS.slice(1).map(col => {
        const count = jobs.filter(j => j.status === col.id).length;
        return (
          <div key={col.id} className="stat">
            <span className="stat-num" style={{ color: col.color }}>{count}</span>
            <span className="stat-label">{col.id}</span>
          </div>
        );
      })}
      <div className="stat">
        <span className="stat-num" style={{ color: '#f59e0b' }}>{rate}%</span>
        <span className="stat-label">Interview Rate</span>
      </div>
    </div>
  );
}
