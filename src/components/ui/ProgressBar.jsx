import { getProgressColor } from '../../utils/helpers';

export default function ProgressBar({ value, size = 'md', showLabel = true }) {
  const heights = { sm: 'h-2', md: 'h-3', lg: 'h-4' };
  const h = heights[size] || heights.md;

  return (
    <div className="flex items-center gap-3 w-full">
      <div className={`flex-1 ${h} bg-gray-200 rounded-full overflow-hidden`}>
        <div
          className={`${h} ${getProgressColor(value)} rounded-full transition-all duration-500`}
          style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        />
      </div>
      {showLabel && (
        <span className="text-sm font-semibold text-gray-700 min-w-[3rem] text-right">
          {value}%
        </span>
      )}
    </div>
  );
}
