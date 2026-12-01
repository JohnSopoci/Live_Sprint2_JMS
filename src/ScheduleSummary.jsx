import React from "react";
import { useNavigate } from "react";
function creditOverload(courses) {
  const totalCredits = courses.reduce((total, c) => total + c.credits, 0);
  return totalCredits > 16;
}

function ScheduleSummary({ courses }) {
  const navigate = useNavigate();

  return (
    <div>
      <h2>Schedule Summary</h2>
      <ul>
        {courses.map((course) => (
          <li key={course.id}>
            <span>
              <strong>{course.code}</strong> — {course.title} ({course.credits}{" "}
              cr)
            </span>
            <button onClick={() => handleRemoveCourse(course)}>
              {" "}
              Remove Course
            </button>
          </li>
        ))}
      </ul>
      <p>
        Total Credits:{" "}
        {courses.reduce((total, course) => total + course.credits, 0)}
        <h3>
          Overload Warning
          {creditOverload(courses) && (
            <p style={{ color: "red" }}>
              You have exceeded the maximum credit limit!
            </p>
          )}
        </h3>
      </p>
      <button onClick={() => navigate("/schedule")}>View Full Schedule</button>
    </div>
  );
}

export default ScheduleSummary;
