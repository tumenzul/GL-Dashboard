import { useState, useEffect } from 'react';
import { STATUSES } from '../../utils/constants';
import Modal from '../ui/Modal';

const emptyPhase = {
  name: '',
  status: 'pending',
  progress: 0,
  startDate: '',
  endDate: '',
  notes: '',
  parentId: null,
};

export default function PhaseEditor({ isOpen, onClose, onSave, phase, phases = [] }) {
  const [form, setForm] = useState(emptyPhase);

  useEffect(() => {
    setForm(phase || emptyPhase);
  }, [phase]);

  const handleChange = (field, value) => {
    setForm(prev => {
      const updated = { ...prev, [field]: value };
      if (field === 'status' && value === 'completed') updated.progress = 100;
      if (field === 'progress' && Number(value) === 100) updated.status = 'completed';
      return updated;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...form, progress: Number(form.progress) });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={phase ? 'Phase засах' : 'Phase нэмэх'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Нэр</label>
          <input
            type="text"
            value={form.name}
            onChange={e => handleChange('name', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Эцэг phase (Parent)</label>
          <select
            value={form.parentId || ''}
            onChange={e => handleChange('parentId', e.target.value || null)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          >
            <option value="">-- Үндсэн phase --</option>
            {phases.filter(p => !p.parentId && p.id !== phase?.id).map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Статус</label>
            <select
              value={form.status}
              onChange={e => handleChange('status', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            >
              <option value={STATUSES.PENDING}>Pending</option>
              <option value={STATUSES.IN_PROGRESS}>In Progress</option>
              <option value={STATUSES.COMPLETED}>Completed</option>
              <option value={STATUSES.BLOCKED}>Blocked</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Progress (%)</label>
            <input
              type="number"
              min="0"
              max="100"
              value={form.progress}
              onChange={e => handleChange('progress', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Эхлэх огноо</label>
            <input
              type="date"
              value={form.startDate}
              onChange={e => handleChange('startDate', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Дуусах огноо</label>
            <input
              type="date"
              value={form.endDate}
              onChange={e => handleChange('endDate', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Тэмдэглэл</label>
          <textarea
            value={form.notes}
            onChange={e => handleChange('notes', e.target.value)}
            rows={2}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none"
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
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
          >
            Хадгалах
          </button>
        </div>
      </form>
    </Modal>
  );
}
