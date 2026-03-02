import { useUIStore } from '../../store/uiStore';

export default function LoadingSpinner() {
  const theme = useUIStore((state) => state.theme);
  const isDark = theme === 'dark';

  return (
    <div
      className={`min-h-screen flex items-center justify-center ${
        isDark ? 'bg-gray-900' : 'bg-gray-50'
      }`}
    >
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  );
}
