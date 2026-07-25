import Button from '../ui/Button.jsx';

const DeleteModal = ({ lead, onConfirm, onCancel }) => {
  if (!lead) return null;
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-6">
      <div className="bg-bg-soft border border-white/10 rounded-2xl p-6 max-w-sm w-full">
        <h3 className="font-display font-medium text-lg mb-2">Delete this lead?</h3>
        <p className="text-white/50 text-sm mb-6">
          This will permanently remove <span className="text-white/80">{lead.name}</span>'s record. This can't be undone.
        </p>
        <div className="flex gap-3">
          <Button variant="ghost" className="flex-1" onClick={onCancel}>Cancel</Button>
          <Button variant="danger" className="flex-1" onClick={() => onConfirm(lead._id)}>Delete</Button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
