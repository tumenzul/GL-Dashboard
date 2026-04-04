import { differenceInDays, differenceInHours, format, parseISO } from 'date-fns';

export function calculateOverallProgress(phases) {
  if (!phases || phases.length === 0) return 0;
  const total = phases.reduce((sum, phase) => sum + phase.progress, 0);
  return Math.round(total / phases.length);
}

export function getCountdown(targetDate) {
  const target = parseISO(targetDate);
  const now = new Date();
  const days = differenceInDays(target, now);
  const hours = differenceInHours(target, now) % 24;

  if (days < 0) return { days: 0, hours: 0, passed: true };
  return { days, hours, passed: false };
}

export function formatDate(dateStr) {
  if (!dateStr) return '';
  return format(parseISO(dateStr), 'yyyy-MM-dd');
}

export function formatDateTime(dateStr) {
  if (!dateStr) return '';
  return format(parseISO(dateStr), 'MM/dd HH:mm');
}

export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
}

export function getProgressColor(progress) {
  if (progress >= 70) return 'bg-green-500';
  if (progress >= 40) return 'bg-yellow-500';
  return 'bg-red-500';
}

export function getProgressTextColor(progress) {
  if (progress >= 70) return 'text-green-600';
  if (progress >= 40) return 'text-yellow-600';
  return 'text-red-600';
}

export async function hashPassword(password) {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}
