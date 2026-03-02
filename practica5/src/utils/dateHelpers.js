import {
  format,
  formatDistanceToNow,
  isPast,
  isToday,
  isTomorrow,
} from 'date-fns';
import { es } from 'date-fns/locale';

export const formatDate = (date) => {
  if (!date) return '';
  return format(new Date(date), 'dd/MM/yyyy', { locale: es });
};

export const formatDateTime = (date) => {
  if (!date) return '';
  return format(new Date(date), 'dd/MM/yyyy HH:mm', { locale: es });
};

export const getRelativeTime = (date) => {
  if (!date) return '';
  return formatDistanceToNow(new Date(date), { addSuffix: true, locale: es });
};

export const isOverdue = (dueDate, completed) => {
  if (!dueDate || completed) return false;
  return isPast(new Date(dueDate)) && !isToday(new Date(dueDate));
};

export const getDueDateLabel = (dueDate) => {
  if (!dueDate) return null;
  const date = new Date(dueDate);
  if (isToday(date)) return 'Hoy';
  if (isTomorrow(date)) return 'Mañana';
  if (isPast(date)) return 'Vencida';
  return formatDate(dueDate);
};
