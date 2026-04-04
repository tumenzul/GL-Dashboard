import { useState } from 'react';
import { Save } from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';
import Modal from '../ui/Modal';

export default function SystemEditor({ isOpen, onClose, system }) {
  const { updateSystem } = useDashboard();
  const [form, setForm] = useState({
    name: system?.name || '',
    nameLocal: system?.nameLocal || '',
    targetGoLiveDate: system?.targetGoLiveDate || '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    updateSystem(system.id, form);
    onClose();
  };

  if (!system) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Систем засах">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Нэр (English)</label>
          <input
            type="text"
            value={form.name}
            onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Нэр (Монгол)</label>
          <input
            type="text"
            value={form.nameLocal}
            onChange={e => setForm(prev => ({ ...prev, nameLocal: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Go-Live огноо</label>
          <input
            type="date"
            value={form.targetGoLiveDate}
            onChange={e => setForm(prev => ({ ...prev, targetGoLiveDate: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            required
          />
        </div>
        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            Цуцлах
          </button>
          <button
            type="submit"
            className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
          >
            <Save size={14} />
            Хадгалах
          </button>
        </div>
      </form>
    </Modal>
  );
}
