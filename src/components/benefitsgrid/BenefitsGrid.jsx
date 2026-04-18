import { benefits } from "../../data/benefits";
import "./Benefits.css";

export function BenefitsGrid() {
  return (
    <div className="benefit-grid">
      {benefits.map((item) => (
        <div className="benefit-card" key={item.id}>
          <h2 className="benefit-number">{item.id}</h2>
          <h4>{item.title}</h4>
          <p>{item.desc}</p>

          <div className="benefit-icon">
            <img src="/icons/benefit-arrow.png" alt="" />
          </div>
        </div>
      ))}
    </div>
  );
}
