import { Header } from "../../components/header/Header";
import { Footer } from "../../components/footer/Footer";
import "./HomePage.css";
import { NavLink, useNavigate } from "react-router-dom";
import { FaPlay, FaCheck, FaTimes } from "react-icons/fa";
import { BenefitsGrid } from "../../components/benefitsgrid/BenefitsGrid";
import { CoursesGrid } from "../../components/coursegrid/CoursesGrid";
import { TestimonialGrid } from "../../components/testimonialgrid/TestimonialGrid";
import { useState } from "react";
import { FaqList } from "../../components/faqlist/FaqList";

export function HomePage() {
  const navigate = useNavigate();
  const [plan, setPlan] = useState("monthly");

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
        {/* our pricing */}
        <div className="price-section">
          <div className="price-header">
            <div className="price-text">
              <h3>Our Pricing</h3>
              <p>
                Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam
                eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et.
                Ac cum eget habitasse in velit fringilla feugiat senectus in.
              </p>
            </div>
            <div className="pricing-btn">
              <button
                className={`monthly-btn ${plan === "monthly" ? "pricing-active" : ""}`}
                onClick={() => setPlan("monthly")}
              >
                Monthly
              </button>

              <button
                className={`yearly-btn ${plan === "yearly" ? "pricing-active" : ""}`}
                onClick={() => setPlan("yearly")}
              >
                Yearly
              </button>
            </div>
          </div>
          {/* prices */}
          <div className="price-grid">
            {/* FREE */}
            <div className="price-card">
              <h4 className="plan-title">Free Plan</h4>

              <h2>
                $0 <span>/ {plan === "monthly" ? "month" : "year"}</span>
              </h2>
              <div className="features-box">
                <h5>Available Features</h5>

                <div className="features">
                  <p>
                    <span className="icon-box">
                      <FaCheck />
                    </span>{" "}
                    Access to selected free courses.
                  </p>
                  <p>
                    <span className="icon-box">
                      <FaCheck />
                    </span>{" "}
                    Limited course materials and resources.
                  </p>
                  <p>
                    <span className="icon-box">
                      <FaCheck />
                    </span>{" "}
                    Basic community support.
                  </p>
                  <p>
                    <span className="icon-box">
                      <FaCheck />
                    </span>{" "}
                    No certification upon completion.
                  </p>
                  <p>
                    <span className="icon-box">
                      <FaCheck />
                    </span>{" "}
                    Ad-supported platform.
                  </p>
                  <p>
                    <span className="icon-box">
                      <FaTimes />
                    </span>{" "}
                    Access to exclusive Pro Plan community forums.
                  </p>
                  <p>
                    <span className="icon-box">
                      <FaTimes />
                    </span>{" "}
                    Early access to new courses and updates.
                  </p>
                </div>
              </div>

              <button className="start-btn">Get Started</button>
            </div>

            {/* PRO */}
            <div className="price-card">
              <h4 className="plan-title">Pro Plan</h4>

              <h2>
                {plan === "monthly" ? "$79" : "$790"}
                <span>/ {plan === "monthly" ? "month" : "year"}</span>
              </h2>
              <div className="features-box">
                <h5>Available Features</h5>

                <div className="features">
                  <p>
                    <span className="icon-box">
                      <FaCheck />
                    </span>{" "}
                    Unlimited access to all courses.
                  </p>
                  <p>
                    <span className="icon-box">
                      <FaCheck />
                    </span>
                    Unlimited course materials and resources.
                  </p>
                  <p>
                    <span className="icon-box">
                      <FaCheck />
                    </span>
                    Priority support from instructors.
                  </p>
                  <p>
                    <span className="icon-box">
                      <FaCheck />
                    </span>
                    Course completion certificates.
                  </p>
                  <p>
                    <span className="icon-box">
                      <FaCheck />
                    </span>
                    Ad-free experience.
                  </p>
                  <p>
                    <span className="icon-box">
                      <FaCheck />
                    </span>
                    Access to exclusive Pro Plan forums.
                  </p>
                  <p>
                    <span className="icon-box">
                      <FaCheck />
                    </span>
                    Early access to new courses and updates.
                  </p>
                </div>
              </div>

              <button className="start-btn">Get Started</button>
            </div>
          </div>
        </div>
        {/* FAQ */}
       
<div className="faq-section">
  <div className="faq-body">
    
   
    <div className="all-faq">
      <h2>Frequently Asked Questions</h2>
      <p>
        Still you have any questions? Contact our Team via
        support@skillbridge.com
      </p>

      <button onClick={() => navigate("/faq")}>
        See All FAQ's
      </button>
    </div>

    {/* right side */}
    <div className="faqs">
      <FaqList />
    </div>

  </div>
</div>
      </div>

      <Footer />
    </div>
  );
}
