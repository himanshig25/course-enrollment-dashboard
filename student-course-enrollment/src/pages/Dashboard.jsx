import { useEffect, useState } from "react";

function Dashboard() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("enrolledCourses")) || [];
    setCourses(stored);
  }, []);

  const removeCourse = (id) => {
    const updated = courses.filter(course => course.id !== id);
    setCourses(updated);
    localStorage.setItem("enrolledCourses", JSON.stringify(updated));
  };

  return (
    <div className="page">
      <h2>My Enrolled Courses</h2>

      {courses.length === 0 && <p>No courses enrolled</p>}

      {courses.map(course => (
         <div className="dashboard-card" key={course.id}> 
         <h3>{course.title}</h3>
         <p>Duration: {course.duration}</p>
         <p>Price: {course.price}</p>
          <button onClick={() => removeCourse(course.id)}>Remove</button>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;