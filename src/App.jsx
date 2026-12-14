import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Beranda from './pages/Beranda.jsx'
import Aplikasi from './pages/Aplikasi.jsx'
import Tim from './pages/Tim.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <div className="layout">
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Beranda />} />
          <Route path="/aplikasi" element={<Aplikasi />} />
          <Route path="/tim" element={<Tim />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
