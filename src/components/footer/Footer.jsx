import "./Footer.css";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <div className="footer">
      <div className="footer-cont">
        <div className="logo-contact">
           <Link to="/" className="logo">
            <img src="/icons/logo.png" alt="" />
          </Link>
          <div className="contact">
            <div className="email info">
              <img src="/icons/email.png" alt="" />
              <span>hello@skillbridge.com</span>
            </div>
            <div className="call info">
              <img src="/icons/call.png" alt="" />
              <span>+91 91813 23 2309</span>
            </div>
            <div className="location info">
              <img src="/icons/location.png" alt="" />
              <span>Somewhere in the World</span>
            </div>
          </div>
        </div>
        <div className="home-about-social">
          <div className="home-about">
            <div className="home">
              <a href="" className="home-header">
                Home
              </a>
              <a href="" className="home-list">
                Benefits
              </a>
              <a href="" className="home-list">
                Our Courses
              </a>
              <a href="" className="home-list">
                Our Testmonials
              </a>
              <a href="" className="home-list">
                Our FAQ
              </a>
            </div>
            <div className="about">
              <a href="" className="about-header">
                About Us
              </a>
              <a href="" className="about-list">
                Company
              </a>
              <a href="" className="about-list">
                Achivements
              </a>
              <a href="" className="about-list">
                Our Goals
              </a>
            </div>
          </div>
          <div className="social">
            <h4 className="social-header">Social Profiles</h4>
            <div className="socials">
              <a href="" className="img-body">
                <img src="/icons/facebook.png" alt="" />
              </a>
              <a href="" className="img-body">
                <img src="/icons/twitter.png" alt="" />
              </a>
              <a href="" className="img-body">
                <img src="/icons/linklen.png" alt="" />
              </a>
            </div>
          </div>
        </div>
      </div>
      <p className="copyright">
        © {new Date().getFullYear()} Skillbridge. All rights reserved.
      </p>
    </div>
  );
}
