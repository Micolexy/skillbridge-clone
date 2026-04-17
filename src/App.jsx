import { Routes, Route } from "react-router-dom";

import {LoginPage} from "./pages/loginpage/LoginPage"
import {Signup} from "./pages/signup/Signup"
import {HomePage} from "./pages/homepage/HomePage"
import BenefitsPage from "./pages/BenefitsPage";
import './App.css'

function App() {
 
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/benefits" element={<BenefitsPage />} />
    </Routes>
  )
}

export default App
