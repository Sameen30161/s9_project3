import { Link } from "react-router-dom";
import "./styles.css";

function Home() {
  return (
    <div className="home-page">
      
      {/* Navbar */}
     
     <div className="links">
  <Link to="/">Main</Link>
  <Link to="/home">Home</Link>
  <Link to="/about">About</Link>
  <Link to="/contact">Contact</Link>
</div>

      {/* Hero Section */}
      <div className="hero">
        <h1>
          Build <span>Modern</span> Web Experiences
        </h1>
        <p>
          Simple • Clean • Responsive <br />
          Designed for performance and beauty
        </p>
      </div>

    </div>
  );
}

export default Home;
