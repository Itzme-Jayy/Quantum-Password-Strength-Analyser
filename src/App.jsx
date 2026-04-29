import { NavLink, Route, Routes } from 'react-router-dom'
import AnalyzerPage from './pages/AnalyzerPage'
import HomePage from './pages/HomePage'
import SimulationPage from './pages/SimulationPage'

function App() {
  return (
    <div className="min-h-screen bg-[#fffaf5] text-[#2f1245]">
      <header className="sticky top-0 z-20 border-b border-purple-200 bg-white/95 backdrop-blur">
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4">
          <p className="text-lg font-bold text-purple-700">Quantum Password Strength Analyzer</p>
          <div className="flex gap-2 text-sm font-semibold">
            <NavItem to="/">Home</NavItem>
            <NavItem to="/analyzer">Analyzer</NavItem>
            <NavItem to="/simulation">Grover Simulation</NavItem>
          </div>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/analyzer" element={<AnalyzerPage />} />
        <Route path="/simulation" element={<SimulationPage />} />
      </Routes>
    </div>
  )
}

function NavItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `rounded-full px-4 py-2 transition ${
          isActive ? 'bg-purple-600 text-white' : 'text-purple-700 hover:bg-orange-100'
        }`
      }
    >
      {children}
    </NavLink>
  )
}

export default App
