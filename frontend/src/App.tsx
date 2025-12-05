import { Routes, Route } from 'react-router'
import Home from '@/pages/home/Home'
import About from '@/pages/about/About'

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  )
}

export default App
