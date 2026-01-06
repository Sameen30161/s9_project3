import { Link } from "react-router-dom";
import "./styles.css";
import bgImage from "../assets/one.jpg"; // your uploaded image

function Master() {
  return (
    <div className="master-page">
      {/* Links at the top */}
      
        <div className="links">
  <Link to="/">Main</Link>
  <Link to="/home">Home</Link>
  <Link to="/about">About</Link>
  <Link to="/contact">Contact</Link>
</div>

      </div>

   
    
  );
}

export default Master;
