import { courses } from "../../data/course";
import "./Courses.css";

export function CoursesGrid() {
  return (
    <div className="course-grid">
      {courses.map((course) => (
        <div className="course-card" key={course.id}>
          
          <img src={course.image} alt="" className="course-img" />

          <div className="course-meta">
            <span>{course.duration}</span>
            <span>{course.level}</span>
            <span className="author">By {course.author}</span>
          </div>

          <h4>{course.title}</h4>
          <p>{course.desc}</p>

          <button className="get-btn">Get it Now</button>
        </div>
      ))}
    </div>
  );
}