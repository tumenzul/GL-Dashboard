import { Server, Smartphone, Plus } from 'lucide-react';
import PhaseTimeline from './PhaseTimeline';

const systemIcons = {
  'core-banking': <Server size={20} className="text-blue-600" />,
  'digital-banking': <Smartphone size={20} className="text-purple-600" />,
};

export default function SystemSection({ system, isAdmin, onEditPhase, onDeletePhase, onAddPhase }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="flex items-center justify-between p-4 sm:p-5 border-b border-gray-100">
        <div className="flex items-center gap-2">
          {systemIcons[system.id] || <Server size={20} className="text-gray-600" />}
          <h2 className="font-bold text-gray-900">{system.name}</h2>
          <span className="text-xs text-gray-500">({system.nameLocal})</span>
        </div>
        {isAdmin && (
          <button
            onClick={() => onAddPhase(system.id)}
            className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
          >
            <Plus size={14} />
            Phase нэмэх
          </button>
        )}
      </div>
      <div className="p-2 sm:p-3">
        <PhaseTimeline
          phases={system.phases}
          isAdmin={isAdmin}
          onEditPhase={onEditPhase}
          onDeletePhase={onDeletePhase}
        />
      </div>
    </div>
  );
}
