import AppRouter from './router/AppRouter'
import { useSession } from './hooks/useSession'

export default function App() {
  useSession()
  return <AppRouter />
}
