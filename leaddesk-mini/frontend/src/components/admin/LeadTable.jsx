import { useState } from 'react';
import { Trash2, Eye } from 'lucide-react';
import StatusBadge from './StatusBadge.jsx';
import DeleteModal from './DeleteModal.jsx';
import EmptyState from '../ui/EmptyState.jsx';
import Spinner from '../ui/Spinner.jsx';

const statusOptions = ['New', 'Contacted', 'Closed'];

const LeadTable = ({ leads, loading, onStatusChange, onDelete, onViewLead }) => {
  const [pendingDelete, setPendingDelete] = useState(null);

  if (loading) {
    return <div className="flex justify-center py-16"><Spinner size="lg" /></div>;
  }

  if (!leads.length) {
    return <EmptyState title="No leads found" subtitle="Try adjusting your filters" />;
  }

  return (
    <>
      <div className="overflow-x-auto rounded-2xl border border-white/10">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-white/5 text-white/50 text-left">
              <th className="px-5 py-3 font-medium">Name</th>
              <th className="px-5 py-3 font-medium">Email</th>
              <th className="px-5 py-3 font-medium">Budget</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium">Received</th>
              <th className="px-5 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead._id} className="border-t border-white/5 hover:bg-white/[0.02]">
                <td className="px-5 py-4 font-medium">{lead.name}</td>
                <td className="px-5 py-4 text-white/60">{lead.email}</td>
                <td className="px-5 py-4 text-white/60">{lead.budget}</td>
                <td className="px-5 py-4">
                  <select
                    value={lead.status}
                    onChange={(e) => onStatusChange(lead._id, e.target.value)}
                    className="bg-transparent border-none text-xs focus:outline-none cursor-pointer"
                  >
                    {statusOptions.map((s) => (
                      <option key={s} value={s} className="bg-bg-soft text-white">{s}</option>
                    ))}
                  </select>
                  <StatusBadge status={lead.status} />
                </td>
                <td className="px-5 py-4 text-white/40">
                  {new Date(lead.createdAt).toLocaleDateString()}
                </td>
                <td className="px-5 py-4">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => onViewLead(lead)} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                      <Eye className="w-4 h-4 text-white/50" />
                    </button>
                    <button onClick={() => setPendingDelete(lead)} className="p-2 hover:bg-red-500/10 rounded-lg transition-colors">
                      <Trash2 className="w-4 h-4 text-red-400" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <DeleteModal
        lead={pendingDelete}
        onCancel={() => setPendingDelete(null)}
        onConfirm={(id) => {
          onDelete(id);
          setPendingDelete(null);
        }}
      />
    </>
  );
};

export default LeadTable;
