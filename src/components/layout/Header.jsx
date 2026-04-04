import { Shield, ShieldCheck, LogOut } from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';
import { formatDateTime } from '../../utils/helpers';

export default function Header({ isAdmin, onAdminToggle, onLogout }) {
  const { data } = useDashboard();

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
              {data.settings.dashboardTitle}
            </h1>
            {data.settings.lastUpdated && (
              <p className="text-xs text-gray-500 mt-1">
                Сүүлд шинэчлэгдсэн: {formatDateTime(data.settings.lastUpdated)}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            {isAdmin ? (
              <div className="flex items-center gap-2">
                <span className="hidden sm:inline text-xs font-medium text-green-700 bg-green-100 px-2 py-1 rounded-full">
                  Admin
                </span>
                <button
                  onClick={onLogout}
                  className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <LogOut size={16} />
                  <span className="hidden sm:inline">Гарах</span>
                </button>
              </div>
            ) : (
              <button
                onClick={onAdminToggle}
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Shield size={16} />
                <span className="hidden sm:inline">Admin</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
