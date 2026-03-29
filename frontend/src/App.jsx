import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import HomePage     from './pages/HomePage'
import AnalyzePage  from './pages/AnalyzePage'
import ResultsPage  from './pages/ResultsPage'
import ProgressPage from './pages/ProgressPage'
import { useStore } from './store/useStore'

export default function App() {
  const result = useStore(s => s.result)

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"         element={<HomePage />} />
        <Route path="/analyze"  element={<AnalyzePage />} />
        <Route path="/results"  element={result ? <ResultsPage /> : <Navigate to="/analyze" replace />} />
        <Route path="/progress" element={<ProgressPage />} />
        <Route path="*"         element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
