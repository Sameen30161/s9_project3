import { Link } from "react-router-dom"
import "./styles.css"

function About() {
  return (
    <div className="about-page">
      
      {/* Navbar */}
      <div className="links">
  <Link to="/">Main</Link>
  <Link to="/home">Home</Link>
  <Link to="/about">About</Link>
  <Link to="/contact">Contact</Link>
</div>
      {/* Content */}
      <div className="about-container">
        <h1>About This Website</h1>
        <p>
          This website is built with a focus on simplicity, clarity and modern
          design. The goal is to create clean, responsive and user-friendly web
          experiences using modern front-end technologies.
        </p>

        <p>
          Every page follows a consistent design system to ensure smooth
          navigation, better readability and a professional look.
        </p>
      </div>

    </div>
  )
}

export default About
