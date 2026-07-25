import { useEffect, useState } from 'react';
import { Users, Inbox, PhoneCall, CheckCircle } from 'lucide-react';
import { leadService } from '../../services/lead.service.js';
import { useLeads } from '../../hooks/useLeads.js';
import StatCard from '../../components/admin/StatCard.jsx';
import LeadTable from '../../components/admin/LeadTable.jsx';

const DashboardPage = () => {
  const [stats, setStats] = useState(null);
  const { leads, pagination, loading, filters, setFilters, updateStatus, removeLead } = useLeads();

  useEffect(() => {
    leadService.getDashboardStats().then((data) => setStats(data.stats)).catch(() => {});
  }, [leads.length]);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Leads" value={stats?.total ?? '—'} icon={Users} accent />
        <StatCard label="New" value={stats?.new ?? '—'} icon={Inbox} />
        <StatCard label="Contacted" value={stats?.contacted ?? '—'} icon={PhoneCall} />
        <StatCard label="Closed" value={stats?.closed ?? '—'} icon={CheckCircle} />
      </div>

      <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
        <input
          placeholder="Search by name or email..."
          value={filters.search}
          onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value, page: 1 }))}
          className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-accent md:w-72"
        />
        <select
          value={filters.status}
          onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value, page: 1 }))}
          className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-accent"
        >
          <option value="" className="bg-bg-soft">All statuses</option>
          <option value="New" className="bg-bg-soft">New</option>
          <option value="Contacted" className="bg-bg-soft">Contacted</option>
          <option value="Closed" className="bg-bg-soft">Closed</option>
        </select>
      </div>

      <LeadTable
        leads={leads}
        loading={loading}
        onStatusChange={updateStatus}
        onDelete={removeLead}
        onViewLead={() => {}}
      />

      {pagination.totalPages > 1 && (
        <div className="flex justify-center gap-2">
          {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => setFilters((f) => ({ ...f, page: p }))}
              className={`w-9 h-9 rounded-lg text-sm transition-colors ${
                p === pagination.page ? 'bg-accent text-white' : 'bg-white/5 text-white/50 hover:bg-white/10'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
