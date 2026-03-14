import { Navigate, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import activities from './data/activities'
import CanyoningPage from './pages/CanyoningPage'
import ClimbingPage from './pages/ClimbingPage'
import ContactPage from './pages/ContactPage'
import HikingPage from './pages/HikingPage'
import HomePage from './pages/HomePage'
import RaftingPage from './pages/RaftingPage'

function App() {
  return (
    <div className="site-shell">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage activities={activities} />} />
          <Route path="/anarrichisi" element={<ClimbingPage activity={activities.climbing} />} />
          <Route path="/canyoning" element={<CanyoningPage activity={activities.canyoning} />} />
          <Route path="/rafting" element={<RaftingPage activity={activities.rafting} />} />
          <Route path="/pezoporia" element={<HikingPage activity={activities.hiking} />} />
          <Route path="/epikoinonia" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
