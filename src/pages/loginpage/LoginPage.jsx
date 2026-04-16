import "./LoginPage.css";
import { Header } from "../../components/header/Header";
import { Footer } from "../../components/footer/Footer";
import {
  FaArrowLeft,
  FaArrowRight,
  FaEye,
  FaEyeSlash,
  FaGoogle,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { useState } from "react";
import { testimonies } from "../../data/testimonies";

export function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [index, setIndex] = useState(0);

  const currentTestimony = testimonies[index];

  const nextTestimony = () => {
    setIndex((prev) => (prev + 1) % testimonies.length);
  };

  const prevTestimony = () => {
    setIndex((prev) => (prev === 0 ? testimonies.length - 1 : prev - 1));
  };
  return (
    <div>
      <Header />
      <div className="login-page">
        <div className="login-layout">
          <div className="login-testimony">
            <h3>Students Testimonals</h3>
            <p>
              Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam
              eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et. Ac
              cum eget habitasse in velit fringilla feugiat senectus in.
            </p>
            <div className="story-cont">
              <div className="story">
                <p>{currentTestimony.text}</p>
              </div>

              <div className="person">
                <div className="name-icon">
                  <img src={currentTestimony.image} alt="" />
                  <span>{currentTestimony.name}</span>
                </div>

                <div className="full-story">
                  <button>Read Full Story</button>
                </div>
              </div>
            </div>
            <div className="arrows">
              <button className="arrow-btn" onClick={prevTestimony}>
                <FaArrowLeft />
              </button>

              <button className="arrow-btn" onClick={nextTestimony}>
                <FaArrowRight />
              </button>
            </div>
          </div>

          <div className="login-auth-card">
            <h2>Login</h2>
            <p>Welcome back! Please log in to access your account.</p>

            <form>
              <label>Email</label>
              <input type="email" placeholder="Enter your Email" />

              <label>Password</label>
              <div className="password-field">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your Password"
                />

                <span
                  className="eye"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>

              {/* Forgot Password */}
              <div className="forgot">
                <Link to="/forgot">Forgot Password?</Link>
              </div>

              <div className="remember">
                <input type="checkbox" />
                <span>Remember Me</span>
              </div>

              <button className="primary-btn">Login</button>

              <div className="divider">
                <span>OR</span>
              </div>

              <button className="google-btn">
                <span>
                  <img src="/icons/Google.png" alt="" />
                </span>{" "}
                <p>Login with Google</p>
              </button>
              <p className="switch">
                Don't have an account?{" "}
                <Link className="ss" to="/signup">
                  Sign Up{" "}
                </Link>
                <span>
                  <FaArrowRight style={{ transform: "rotate(-70deg)" }} />
                </span>
              </p>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
