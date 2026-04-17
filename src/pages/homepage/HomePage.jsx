import { Header } from "../../components/header/Header";
import { Footer } from "../../components/footer/Footer";
import "./HomePage.css";
import { NavLink } from "react-router-dom";
import { FaPlay } from "react-icons/fa";


export function HomePage() {
  const logos = [
    "/icons/zapier.png",
    "/icons/spotify.png",
    "/icons/zoom.png",
    "/icons/amazon.png",
    "/icons/adobe.png",
    "/icons/netflix.png",
  ];

  return (
    <div className="homepage">
      <Header />
      <div className="homepage-content">
        <div className="first-section">
          <div className="relative">
            <div className="slash-line">
              <img src="/icons/Abstract-Line.png" alt="" />
            </div>
            <div className="creative-cont">
              <div className="flash">
                <img src="/icons/flash.png" alt="" />
              </div>
              <h2>
                <span>Unlock</span> Your Creative Potential
              </h2>
            </div>
          </div>
          <h3>with Online Design and Development Courses.</h3>
          <p>Learn from Industry Experts and Enhance Your Skills.</p>
          <div className="btn">
            <NavLink to="" className="explore-btn">
              Explore Courses
            </NavLink>
            <NavLink to="" className="price-btn">
              View Pricing
            </NavLink>
          </div>
        </div>
        {/* sponsors */}
        <div className="sponsor-cont">
          <div className="sponsor-track">
            {[...logos, ...logos].map((logo, i) => (
              <img src={logo} alt="" key={i} />
            ))}
          </div>
        </div>
      </div>
      {/* third-section */}
      <div className="third-section">
        <div className="third">
          <button className="play-btn">
            <FaPlay className="play-icon"/>
          </button>
        </div>
      </div>
      <Footer />
    </div>
  );
}
