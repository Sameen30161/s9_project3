import { Link } from "react-router-dom";
import profile from "../assets/profile.jpeg";
import "./contact.css";

function Contact() {
  return (
    <div className="contact-page">
      <div className="contact-card">
        <img src={profile} alt="profile" className="profile-pic" />

        {/* NAV LINKS BELOW PROFILE */}
        <div className="links">
          <Link to="/">Main</Link>
          <Link to="/home">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <h2>Sam</h2>
        <p>Email: sam@example.com</p>
        <p>Phone: +91 9XXXXXXXXX</p>
      </div>
    </div>
  );
}

export default Contact;
