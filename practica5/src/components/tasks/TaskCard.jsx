import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { updateTask, deleteTask } from '../../services/taskService';
import { getDueDateLabel, isOverdue } from '../../utils/dateHelpers';
import { CATEGORIES, CATEGORY_COLORS } from '../../utils/constants';

export default function TaskCard({ task }) {
  const category = CATEGORIES.find((c) => c.id === task.category);
  const categoryColorClass = category ? CATEGORY_COLORS[category.color] || 'bg-gray-100 text-gray-800' : 'bg-gray-100 text-gray-800';

  const handleToggleComplete = async () => {
    const result = await updateTask(task.id, { completed: !task.completed });
    if (result.success) {
      toast.success(task.completed ? 'Tarea marcada como pendiente' : 'Tarea completada');
    } else {
      toast.error('Error al actualizar la tarea');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('¿Eliminar esta tarea?')) return;
    const result = await deleteTask(task.id);
    if (result.success) {
      toast.success('Tarea eliminada');
    } else {
      toast.error('Error al eliminar la tarea');
    }
  };

  const overdue = isOverdue(task.dueDate, task.completed);
  const dueLabel = getDueDateLabel(task.dueDate);

  return (
    <Link to={`/tasks/${task.id}`} className="block">
      <div
        className={`card hover:shadow-lg transition-shadow ${
          task.completed ? 'opacity-60' : ''
        } ${overdue ? 'border-l-4 border-red-500' : ''}`}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <input
                type="checkbox"
                checked={task.completed || false}
                onChange={handleToggleComplete}
                onClick={(e) => e.stopPropagation()}
                className="w-5 h-5 rounded flex-shrink-0 cursor-pointer"
                aria-label={task.completed ? 'Marcar como pendiente' : 'Marcar como completada'}
              />
              <h3
                className={`font-medium ${
                  task.completed
                    ? 'line-through text-gray-500 dark:text-gray-400'
                    : 'text-gray-800 dark:text-gray-200'
                }`}
              >
                {task.title}
              </h3>
              {category && (
                <span className={`text-xs px-2 py-0.5 rounded ${categoryColorClass}`}>
                  {category.label}
                </span>
              )}
            </div>
            {task.description && (
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-2">{task.description}</p>
            )}
            {dueLabel && (
              <p
                className={`text-sm mt-2 ${
                  overdue ? 'text-red-600 font-medium' : 'text-gray-500'
                }`}
              >
                {dueLabel}
              </p>
            )}
          </div>
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleDelete();
            }}
            className="btn-danger flex-shrink-0"
          >
            Eliminar
          </button>
        </div>
      </div>
    </Link>
  );
}
