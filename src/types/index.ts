export type JobStatus = 'Wishlist' | 'Applied' | 'Interview' | 'Offer' | 'Rejected';

export interface Job {
  id: string;
  company: string;
  role: string;
  location: string;
  salary: string;
  url: string;
  notes: string;
  status: JobStatus;
  appliedDate: string;
  createdAt: number;
}

export interface Column {
  id: JobStatus;
  label: string;
  color: string;
}

export const COLUMNS: Column[] = [
  { id: 'Wishlist',  label: '⭐ Wishlist',  color: '#94a3b8' },
  { id: 'Applied',   label: '📤 Applied',   color: '#60a5fa' },
  { id: 'Interview', label: '🎤 Interview', color: '#f59e0b' },
  { id: 'Offer',     label: '🎉 Offer',     color: '#4ade80' },
  { id: 'Rejected',  label: '❌ Rejected',  color: '#f87171' },
];
