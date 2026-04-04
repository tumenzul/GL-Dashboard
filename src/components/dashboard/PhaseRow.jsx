import { CheckCircle2, Circle, Loader2, AlertTriangle, Pencil, Trash2 } from 'lucide-react';
import StatusBadge from '../ui/StatusBadge';
import ProgressBar from '../ui/ProgressBar';

const statusIcons = {
  'completed': <CheckCircle2 size={18} className="text-green-500" />,
  'in-progress': <Loader2 size={18} className="text-blue-500 animate-spin" />,
  'pending': <Circle size={18} className="text-gray-400" />,
  'blocked': <AlertTriangle size={18} className="text-red-500" />,
};

export default function PhaseRow({ phase, isAdmin, onEdit, onDelete }) {
  return (
    <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group">
      <div className="mt-0.5 shrink-0">{statusIcons[phase.status] || statusIcons['pending']}</div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-medium text-gray-900 text-sm">{phase.name}</span>
          <StatusBadge status={phase.status} />
        </div>
        <div className="mt-1.5">
          <ProgressBar value={phase.progress} size="sm" />
        </div>
        <div className="flex items-center gap-4 mt-1 text-xs text-gray-500">
          <span>{phase.startDate} ~ {phase.endDate}</span>
          {phase.notes && <span className="text-gray-400">| {phase.notes}</span>}
        </div>
      </div>
      {isAdmin && (
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
          <button onClick={() => onEdit(phase)} className="p-1.5 hover:bg-blue-100 rounded-lg text-blue-600">
            <Pencil size={14} />
          </button>
          <button onClick={() => onDelete(phase.id)} className="p-1.5 hover:bg-red-100 rounded-lg text-red-600">
            <Trash2 size={14} />
          </button>
        </div>
      )}
    </div>
  );
}
