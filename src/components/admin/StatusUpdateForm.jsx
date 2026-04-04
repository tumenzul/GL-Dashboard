import { useState } from 'react';
import { Send } from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';

export default function StatusUpdateForm() {
  const { data, addStatusUpdate } = useDashboard();
  const [text, setText] = useState('');
  const [systemId, setSystemId] = useState('core-banking');
  const [author, setAuthor] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    addStatusUpdate({ text: text.trim(), systemId, author: author.trim() || 'Admin' });
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-blue-50 border border-blue-200 rounded-xl p-4 space-y-3">
      <h3 className="text-sm font-semibold text-blue-900">Мэдээ нэмэх (Add Status Update)</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <select
          value={systemId}
          onChange={e => setSystemId(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
        >
          {data.systems.map(s => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
          <option value="general">General</option>
        </select>
        <input
          type="text"
          value={author}
          onChange={e => setAuthor(e.target.value)}
          placeholder="Нэр (Author)"
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
        />
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Мэдээ бичнэ үү..."
          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          required
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white rounded-lg transition-colors flex items-center gap-1"
        >
          <Send size={14} />
        </button>
      </div>
    </form>
  );
}
