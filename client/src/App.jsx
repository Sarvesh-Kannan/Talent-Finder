import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

// Components
import Dashboard from './components/Dashboard'
import CandidateList from './components/CandidateList'
import CandidateDetail from './components/CandidateDetail'
import TopCandidates from './components/TopCandidates'
import Analytics from './components/Analytics'
import Navbar from './components/Navbar'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/candidates" element={<CandidateList />} />
            <Route path="/candidates/:email" element={<CandidateDetail />} />
            <Route path="/top-candidates" element={<TopCandidates />} />
            <Route path="/analytics" element={<Analytics />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
