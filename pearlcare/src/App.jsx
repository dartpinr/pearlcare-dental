import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import StickyCTA from './components/StickyCTA'
import Home from './pages/Home'
import Treatments from './pages/Treatments'
import About from './pages/About'
import PatientStories from './pages/PatientStories'
import Contact from './pages/Contact'

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1 pb-16 lg:pb-0">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/treatments" element={<Treatments />} />
            <Route path="/about" element={<About />} />
            <Route path="/patient-stories" element={<PatientStories />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
        <StickyCTA />
      </div>
    </BrowserRouter>
  )
}
