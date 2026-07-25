const StatCard = ({ label, value, icon: Icon, accent = false }) => (
  <div className={`rounded-2xl p-6 border ${accent ? 'bg-accent/10 border-accent/30' : 'bg-bg-card border-white/10'}`}>
    <div className="flex items-center justify-between mb-3">
      <span className="text-white/50 text-sm">{label}</span>
      <Icon className={`w-4 h-4 ${accent ? 'text-accent-glow' : 'text-white/30'}`} />
    </div>
    <p className="font-display text-3xl font-semibold">{value}</p>
  </div>
);

export default StatCard;
