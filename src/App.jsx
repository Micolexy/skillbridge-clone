import { Routes, Route } from "react-router-dom";

import {LoginPage} from "./pages/loginpage/LoginPage"
import {Signup} from "./pages/signup/Signup"
import {HomePage} from "./pages/homepage/HomePage"
import {BenefitsPage} from "./pages/benefits/BenefitsPage";
import './App.css'
import {CoursePage} from "./pages/courses/CoursePage";
import {TestimonialPage} from "./pages/testimonial/TestimonialPage";
import {FaqPage }from "./pages/faqpage/FaqPage";

function App() {
 
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/benefits" element={<BenefitsPage />} />
      <Route path="/course" element={<CoursePage />} />
      <Route path="/testimony" element={<TestimonialPage />} />
      <Route path="/faq" element={<FaqPage />} />
    </Routes>
  )
}

export default App
