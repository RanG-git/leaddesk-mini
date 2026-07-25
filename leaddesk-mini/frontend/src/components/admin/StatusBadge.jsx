const styles = {
  New: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  Contacted: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  Closed: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
};

const StatusBadge = ({ status }) => (
  <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${styles[status]}`}>
    {status}
  </span>
);

export default StatusBadge;
