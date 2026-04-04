import { useState } from 'react';
import { Lock } from 'lucide-react';
import Modal from '../ui/Modal';
import { ADMIN_PASSWORD_HASH } from '../../utils/constants';
import { hashPassword } from '../../utils/helpers';

export default function AdminLogin({ isOpen, onClose, onSuccess }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const hash = await hashPassword(password);
    if (hash === ADMIN_PASSWORD_HASH) {
      sessionStorage.setItem('gl-admin', 'true');
      onSuccess();
      setPassword('');
      onClose();
    } else {
      setError('Нууц үг буруу байна');
    }
    setLoading(false);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Admin нэвтрэх">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Нууц үг</label>
          <div className="relative">
            <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              placeholder="Нууц үг оруулна уу"
              autoFocus
            />
          </div>
          {error && <p className="text-sm text-red-600 mt-1">{error}</p>}
        </div>
        <button
          type="submit"
          disabled={loading || !password}
          className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white font-medium rounded-lg transition-colors"
        >
          {loading ? 'Шалгаж байна...' : 'Нэвтрэх'}
        </button>
      </form>
    </Modal>
  );
}
