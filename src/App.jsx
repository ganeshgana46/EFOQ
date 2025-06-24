import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import WholesaleHub from './pages/WholesaleHub'
import Categories from './pages/Categories'
import Contact from './pages/Contact'
import ScrollToTop from './components/ScrollToTop'
import ReturnsPolicy from './pages/ReturnsPolicy'



function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/wholesale-hub" element={<WholesaleHub />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/returns" element={<ReturnsPolicy />} />
      </Routes>
    </Router>
  )
}

export default App