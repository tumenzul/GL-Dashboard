export const STATUSES = {
  COMPLETED: 'completed',
  IN_PROGRESS: 'in-progress',
  PENDING: 'pending',
  BLOCKED: 'blocked',
};

export const STATUS_CONFIG = {
  'completed': { label: 'Completed', labelLocal: 'Дууссан', color: 'bg-green-100 text-green-800', dot: 'bg-green-500' },
  'in-progress': { label: 'In Progress', labelLocal: 'Явагдаж байна', color: 'bg-blue-100 text-blue-800', dot: 'bg-blue-500' },
  'pending': { label: 'Pending', labelLocal: 'Хүлээгдэж байна', color: 'bg-gray-100 text-gray-600', dot: 'bg-gray-400' },
  'blocked': { label: 'Blocked', labelLocal: 'Саатсан', color: 'bg-red-100 text-red-800', dot: 'bg-red-500' },
};

// SHA-256 hash of "golive2026"
export const ADMIN_PASSWORD_HASH = '25ef40c9c9936000697b4c4cd851aa0cd429c8f72e3b282286e357d1139655a6';

export const STORAGE_KEY = 'gl-dashboard-data';
