import { useTaskStore } from '../../store/taskStore';
import { isOverdue } from '../../utils/dateHelpers';
import { useUIStore } from '../../store/uiStore';

export default function TaskStats() {
  const tasks = useTaskStore((state) => state.tasks);
  const theme = useUIStore((state) => state.theme);
  const isDark = theme === 'dark';

  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = tasks.filter((t) => !t.completed).length;
  const overdue = tasks.filter((t) => isOverdue(t.dueDate, t.completed)).length;
  const completionPercent = total > 0 ? Math.round((completed / total) * 100) : 0;

  const statClass = isDark
    ? 'bg-gray-800 border-gray-700 text-gray-100'
    : 'bg-white border-gray-200 text-gray-800';
  const labelClass = isDark ? 'text-gray-400' : 'text-gray-500';

  const stats = [
    { label: 'Total de tareas', value: total },
    { label: 'Tareas completadas', value: completed },
    { label: 'Tareas pendientes', value: pending },
    { label: 'Tareas vencidas', value: overdue },
    { label: 'Porcentaje de completitud', value: `${completionPercent}%` },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className={`card border ${statClass}`}
        >
          <p className={`text-sm font-medium ${labelClass}`}>{stat.label}</p>
          <p className="text-2xl font-bold mt-1">{stat.value}</p>
        </div>
      ))}
    </div>
  );
}
