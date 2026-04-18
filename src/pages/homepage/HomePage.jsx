import { Header } from "../../components/header/Header";
import { Footer } from "../../components/footer/Footer";
import "./HomePage.css";
import { NavLink, useNavigate } from "react-router-dom";
import { FaPlay } from "react-icons/fa";
import { BenefitsGrid } from "../../components/benefitsgrid/BenefitsGrid";
import { CoursesGrid } from "../../components/coursegrid/CoursesGrid";
import { TestimonialGrid } from "../../components/testimonialgrid/TestimonialGrid";

export function HomePage() {
  const navigate = useNavigate();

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
        {/* third-section */}
        <div className="third-section">
          <div className="third">
            <button className="play-btn">
              <FaPlay className="play-icon" />
            </button>
          </div>
        </div>
        {/* benefits section */}
        <div className="benefit-section">
          <div className="benefit-header">
            <div className="benefit-text">
              <h3>Benefits</h3>
              <p>
                Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam
                eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et.
                Ac cum eget habitasse in velit fringilla feugiat senectus in.
              </p>
            </div>
            <div>
              <button
                className="benefit-btn"
                onClick={() => navigate("/benefits")}
              >
                View All
              </button>
            </div>
          </div>
          {/* benefits */}
          <BenefitsGrid />
        </div>
        {/* our courses */}
        <div className="course-section">
          <div className="course-header">
            <div className="course-text">
              <h3>Our Courses</h3>
              <p>
                Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam
                eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et.
                Ac cum eget habitasse in velit fringilla feugiat senectus in.
              </p>
            </div>
            <div>
              <button
                className="course-btn"
                onClick={() => navigate("/course")}
              >
                View All
              </button>
            </div>
          </div>
          {/* courses */}
            <CoursesGrid />
        </div>
        {/* testimonial */}
        <div className="testimonial-section">
          <div className="testimonial-header">
            <div className="testimonial-text">
              <h3>Our Testimonials</h3>
              <p>
                Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam
                eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et.
                Ac cum eget habitasse in velit fringilla feugiat senectus in.
              </p>
            </div>
            <div>
              <button
                className="testimonial-btn"
                onClick={() => navigate("/testimony")}
              >
                View All
              </button>
            </div>
          </div>
          {/* testimoails */}
          <TestimonialGrid />
        </div>
      </div>

      <Footer />
    </div>
  );
}
