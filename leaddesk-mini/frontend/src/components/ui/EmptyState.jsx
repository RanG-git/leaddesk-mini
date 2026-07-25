import { Inbox } from 'lucide-react';

const EmptyState = ({ title = 'Nothing here yet', subtitle }) => (
  <div className="flex flex-col items-center justify-center py-16 text-center">
    <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-4">
      <Inbox className="w-6 h-6 text-white/40" />
    </div>
    <p className="text-white/70 font-medium">{title}</p>
    {subtitle && <p className="text-white/40 text-sm mt-1">{subtitle}</p>}
  </div>
);

export default EmptyState;
