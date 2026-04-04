import { Server, Smartphone } from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';
import ProgressBar from '../ui/ProgressBar';
import CountdownTimer from './CountdownTimer';
import { getProgressTextColor } from '../../utils/helpers';

const systemIcons = {
  'core-banking': <Server size={24} className="text-blue-600" />,
  'digital-banking': <Smartphone size={24} className="text-purple-600" />,
};

const systemColors = {
  'core-banking': 'border-l-blue-500',
  'digital-banking': 'border-l-purple-500',
};

export default function OverviewCards() {
  const { data } = useDashboard();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
      {data.systems.map(system => (
        <div
          key={system.id}
          className={`bg-white rounded-xl shadow-sm border border-gray-200 border-l-4 ${systemColors[system.id] || 'border-l-gray-500'} p-5 sm:p-6`}
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              {systemIcons[system.id] || <Server size={24} className="text-gray-600" />}
              <div>
                <h3 className="font-bold text-gray-900">{system.name}</h3>
                <p className="text-xs text-gray-500">{system.nameLocal}</p>
              </div>
            </div>
            <span className={`text-2xl font-bold ${getProgressTextColor(system.overallProgress)}`}>
              {system.overallProgress}%
            </span>
          </div>
          <ProgressBar value={system.overallProgress} size="lg" showLabel={false} />
          <div className="flex items-center justify-between mt-4">
            <div className="text-xs text-gray-500">
              Go-Live: <span className="font-semibold text-gray-700">{system.targetGoLiveDate}</span>
            </div>
            <CountdownTimer targetDate={system.targetGoLiveDate} />
          </div>
          <div className="mt-3 flex items-center gap-4 text-xs text-gray-500">
            <span>{system.phases.filter(p => p.status === 'completed').length}/{system.phases.length} phases дууссан</span>
          </div>
        </div>
      ))}
    </div>
  );
}
