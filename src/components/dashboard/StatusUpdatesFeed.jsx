import { useState } from 'react';
import { MessageSquare, Trash2 } from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';
import { formatDateTime } from '../../utils/helpers';

export default function StatusUpdatesFeed({ isAdmin }) {
  const { data, deleteStatusUpdate } = useDashboard();
  const [showAll, setShowAll] = useState(false);

  const updates = showAll ? data.statusUpdates : data.statusUpdates.slice(0, 10);

  const systemLabel = (id) => {
    const sys = data.systems.find(s => s.id === id);
    return sys ? sys.name : 'General';
  };

  const systemColor = (id) => {
    if (id === 'core-banking') return 'bg-blue-100 text-blue-700';
    if (id === 'digital-banking') return 'bg-purple-100 text-purple-700';
    return 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="flex items-center gap-2 p-4 sm:p-5 border-b border-gray-100">
        <MessageSquare size={20} className="text-gray-600" />
        <h2 className="font-bold text-gray-900">Сүүлийн мэдээ (Status Updates)</h2>
      </div>
      <div className="divide-y divide-gray-50">
        {updates.length === 0 ? (
          <p className="text-sm text-gray-400 p-4 text-center">Мэдээ байхгүй байна</p>
        ) : (
          updates.map(update => (
            <div key={update.id} className="flex items-start gap-3 p-3 sm:p-4 hover:bg-gray-50 group">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${systemColor(update.systemId)}`}>
                    {systemLabel(update.systemId)}
                  </span>
                  <span className="text-xs text-gray-400">{formatDateTime(update.timestamp)}</span>
                  {update.author && <span className="text-xs text-gray-400">- {update.author}</span>}
                </div>
                <p className="text-sm text-gray-700">{update.text}</p>
              </div>
              {isAdmin && (
                <button
                  onClick={() => deleteStatusUpdate(update.id)}
                  className="p-1.5 hover:bg-red-100 rounded-lg text-red-500 opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                >
                  <Trash2 size={14} />
                </button>
              )}
            </div>
          ))
        )}
      </div>
      {data.statusUpdates.length > 10 && (
        <div className="p-3 border-t border-gray-100 text-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="text-sm text-blue-600 hover:text-blue-800 font-medium"
          >
            {showAll ? 'Хураах' : `Бүгдийг харах (${data.statusUpdates.length})`}
          </button>
        </div>
      )}
    </div>
  );
}
