import { Toaster } from 'react-hot-toast'
import AppRouter from './routes/AppRouter'
import { useUIStore } from './store/uiStore'

function App() {
  const theme = useUIStore((state) => state.theme)

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      <AppRouter />
      <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
    </div>
  )
}

export default App
