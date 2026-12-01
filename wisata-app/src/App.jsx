import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop'
import BackToTop from './components/BackToTop'
import Home from './pages/Home'
import Destinations from './pages/Destinations'
import DetailDestination from './pages/DetailDestination'
import About from './pages/About'

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <BackToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/destinasi" element={<Destinations />} />
        <Route path="/detail/:id" element={<DetailDestination />} />
        <Route path="/tentang" element={<About />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
