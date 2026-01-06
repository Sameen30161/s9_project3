import { Routes, Route } from "react-router-dom"
import Home from "./components/Home"
import About from "./components/About"
import Master from "./components/Master"
import Contact from "./components/Contact"


function App() {
  return (
    <Routes>
      <Route path="/" element={<Master />} />
      <Route path="/home" element={<Home />} />
      <Route path="/about" element={<About />} />
       <Route path="/contact" element={<Contact />} />
    </Routes>
  )
}

export default App
