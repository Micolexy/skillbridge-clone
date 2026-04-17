import { Routes, Route } from "react-router-dom";

import {LoginPage} from "./pages/loginpage/LoginPage"
import {Signup} from "./pages/signup/Signup"
import {HomePage} from "./pages/homepage/HomePage"
import './App.css'

function App() {
 
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<Signup />} />
    </Routes>
  )
}

export default App
