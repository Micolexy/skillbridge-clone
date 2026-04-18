

import { testimonies } from "../../data/testimonies";
import "./Testimonial.css";

export function TestimonialGrid() {
  return (
    <div className="testimonial-grid">
      {testimonies.map((item) => (
        <div className="testimonial-card" key={item.id}>
          
          <p className="testimonial-text-content">{item.text}</p>

          <div className="testimonial-footer">
            <div className="user">
              <img src={item.image} alt="" />
              <span>{item.name}</span>
            </div>

            <button className="read-btn">Read Full Story</button>
          </div>

        </div>
      ))}
    </div>
  );
}