import { useAuthStore } from '../../store/authStore';
import { useTaskStore } from '../../store/taskStore';
import { useTasks } from '../../hooks/useTasks';
import TaskFilters from '../../components/tasks/TaskFilters';
import TaskList from '../../components/tasks/TaskList';
import TaskStats from '../../components/tasks/TaskStats';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { useUIStore } from '../../store/uiStore';

export default function Dashboard() {
  const user = useAuthStore((state) => state.user);
  const {
    tasks,
    currentFilter,
    currentCategory,
    searchQuery,
    loading,
  } = useTaskStore();
  const theme = useUIStore((state) => state.theme);
  const isDark = theme === 'dark';

  useTasks();

  const filteredTasks = tasks.filter((task) => {
    if (currentFilter === 'completed' && !task.completed) return false;
    if (currentFilter === 'pending' && task.completed) return false;
    if (currentCategory !== 'all' && task.category !== currentCategory) return false;
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      const titleMatch = task.title?.toLowerCase().includes(query);
      const descMatch = task.description?.toLowerCase().includes(query);
      if (!titleMatch && !descMatch) return false;
    }
    return true;
  });

  if (loading) {
    return <LoadingSpinner />;
  }

  const titleClass = isDark ? 'text-gray-100' : 'text-gray-800';
  const subtitleClass = isDark ? 'text-gray-400' : 'text-gray-600';

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-8">
        <h1 className={`text-3xl font-bold ${titleClass}`}>
          Bienvenido, {user?.displayName || 'Usuario'}
        </h1>
        <p className={`mt-2 ${subtitleClass}`}>
          Tienes {tasks.filter((t) => !t.completed).length} tareas pendientes
        </p>
      </div>

      <TaskStats />
      <TaskFilters />
      <TaskList tasks={filteredTasks} />
    </div>
  );
}
