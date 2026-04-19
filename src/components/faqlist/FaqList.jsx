import { useState } from "react";
import { faqs } from "../../data/faq";
import { NavLink } from "react-router-dom";
import { FaPlus, FaTimes, FaArrowRight } from "react-icons/fa";
import "./FaqList.css";

export function FaqList() {
  const [activeId, setActiveId] = useState(null);

  const toggleFaq = (id) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <div className="faq-list">
      {faqs.map((item) => (
        <div className="faq-card" key={item.id}>
          
          {/* question */}
          <div className="faq-question" onClick={() => toggleFaq(item.id)}>
            <p>{item.question}</p>

            <span className="icon">
              {activeId === item.id ? <FaTimes /> : <FaPlus />}
            </span>
          </div>

          {/* answer */}
          {activeId === item.id && (
            <div className="faq-answer">
              <p>{item.answer}</p>

              <NavLink to="/course" className="faq-link">
                Enrollment Process for Different Courses
                <FaArrowRight />
              </NavLink>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}