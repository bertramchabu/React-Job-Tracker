import { useState } from 'react';
import { Job, JobStatus } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import KanbanBoard from './components/KanbanBoard';
import JobForm from './components/JobForm';
import Stats from './components/Stats';
import './App.css';

const SEED_JOBS: Job[] = [
  { id: '1', company: 'Andela', role: 'Frontend Engineer', location: 'Remote', salary: '$40k–60k', url: '', notes: 'Applied via LinkedIn', status: 'Interview', appliedDate: '2026-03-10', createdAt: Date.now() - 5000 },
  { id: '2', company: 'Safaricom', role: 'Software Developer', location: 'Nairobi', salary: 'KES 150k', url: '', notes: '', status: 'Applied', appliedDate: '2026-03-12', createdAt: Date.now() - 4000 },
  { id: '3', company: 'Google', role: 'SWE Intern', location: 'Remote', salary: '$7,000/mo', url: '', notes: 'Dreaming big!', status: 'Wishlist', appliedDate: '', createdAt: Date.now() - 3000 },
];

export default function App() {
  const [jobs, setJobs] = useLocalStorage<Job[]>('jobs', SEED_JOBS);
  const [showForm, setShowForm] = useState(false);
  const [editJob, setEditJob] = useState<Job | null>(null);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<JobStatus | 'All'>('All');

  const addJob = (data: Omit<Job, 'id' | 'createdAt'>) => {
    if (editJob) {
      setJobs(prev => prev.map(j => j.id === editJob.id ? { ...editJob, ...data } : j));
      setEditJob(null);
    } else {
      const newJob: Job = { ...data, id: crypto.randomUUID(), createdAt: Date.now() };
      setJobs(prev => [...prev, newJob]);
    }
  };

  const deleteJob = (id: string) => {
    if (confirm('Remove this application?')) setJobs(prev => prev.filter(j => j.id !== id));
  };

  const moveJob = (id: string, status: JobStatus) => {
    setJobs(prev => prev.map(j => j.id === id ? { ...j, status } : j));
  };

  const openEdit = (job: Job) => { setEditJob(job); setShowForm(true); };
  const closeForm = () => { setShowForm(false); setEditJob(null); };

  const filtered = jobs.filter(j => {
    const q = search.toLowerCase();
    const matchSearch = !q || j.company.toLowerCase().includes(q) || j.role.toLowerCase().includes(q);
    const matchStatus = filterStatus === 'All' || j.status === filterStatus;
    return matchSearch && matchStatus;
  });

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>💼 Job Tracker</h1>
          <p>Track your job search — all in one place</p>
        </div>
        <button className="btn-add" onClick={() => setShowForm(true)}>+ Add Application</button>
      </header>

      <Stats jobs={jobs} />

      <div className="filters">
        <input
          className="search"
          placeholder="Search company or role..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select className="filter-select" value={filterStatus} onChange={e => setFilterStatus(e.target.value as JobStatus | 'All')}>
          <option value="All">All Stages</option>
          <option value="Wishlist">Wishlist</option>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      <KanbanBoard jobs={filtered} onDelete={deleteJob} onMove={moveJob} onEdit={openEdit} />

      {showForm && <JobForm onSubmit={addJob} onClose={closeForm} editJob={editJob} />}
    </div>
  );
}
