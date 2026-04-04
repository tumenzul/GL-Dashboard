import { useRef } from 'react';
import { Download, Upload, RotateCcw } from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';

export default function DataManager() {
  const { data, importData, resetData } = useDashboard();
  const fileInputRef = useRef(null);

  const handleExport = () => {
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gl-dashboard-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (parsed.systems && parsed.statusUpdates) {
          importData(parsed);
          alert('Амжилттай импортлолоо!');
        } else {
          alert('Буруу формат: systems, statusUpdates талбарууд байх ёстой');
        }
      } catch {
        alert('JSON файл уншихад алдаа гарлаа');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-3">
      <h3 className="text-sm font-semibold text-gray-900">Өгөгдөл удирдах (Data Manager)</h3>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={handleExport}
          className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 rounded-lg transition-colors"
        >
          <Download size={14} />
          JSON Export
        </button>
        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 rounded-lg transition-colors"
        >
          <Upload size={14} />
          JSON Import
        </button>
        <button
          onClick={() => {
            if (window.confirm('Бүх өгөгдлийг анхны байдалд буцаах уу?')) resetData();
          }}
          className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-red-700 bg-white border border-red-300 hover:bg-red-50 rounded-lg transition-colors"
        >
          <RotateCcw size={14} />
          Reset
        </button>
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleImport}
        className="hidden"
      />
    </div>
  );
}
