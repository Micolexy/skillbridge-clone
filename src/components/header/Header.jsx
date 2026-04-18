import "./Header.css";
import { FaArrowRight } from "react-icons/fa";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setMenuOpen(false); //  close menu when switching to desktop
      }
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="header">
      <div className="header-text">
        <p>Free Courses 🌟 Sale Ends Soon, Get It Now</p>
        <FaArrowRight />
      </div>
      <div className="logo-menus-auth">
        {/* logo and desktop menu */}
        <div className="logo-menu">
          <Link to="/" className="logo">
            <img src="/icons/logo.png" alt="" />
          </Link>
          <div className="menu">
            {/* destktop menu */}
            <ul className="nav">
              <a href="/">Home</a>
              <a href="/course">Courses</a>
              <a href="/about">About Us</a>
              <a href="/pricing">Pricing</a>
              <a href="/contact">Contact</a>
            </ul>
          </div>
        </div>
        {/* signup and login */}
        <div className="auth">
          <Link to="/signup" className="signup">Sign Up</Link>
          <Link to="/login" className="login">Login</Link>
           {/* Toggle */}
        <div
          className={`menu-toggle ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
        </div>
       

        {/* Overlay Menu */}
        <div className={`mobile-menu ${menuOpen ? "active" : ""}`}>
          

          <nav className="mobile-nav">
            <a href="/" onClick={() => setMenuOpen(false)}>
              Home
            </a>
            <a href="/courses" onClick={() => setMenuOpen(false)}>
              Courses
            </a>
            <a href="/about" onClick={() => setMenuOpen(false)}>
              About us
            </a>
            <a href="/pricing" onClick={() => setMenuOpen(false)}>
              Pricing
            </a>
            <a href="/contact" onClick={() => setMenuOpen(false)}>
              Contact
            </a>
          </nav>
        </div>
      </div>
    </div>
  );
}
