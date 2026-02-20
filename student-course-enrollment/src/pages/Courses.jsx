import { useState } from "react";
import courses from "../data/courses";

function Courses() {
  const [search, setSearch] = useState("");
  const enrollCourse = (course) => {
    const enrolled = JSON.parse(localStorage.getItem("enrolledCourses")) || [];

    const alreadyEnrolled = enrolled.find(c => c.id === course.id);
    if (alreadyEnrolled) {
      alert("Already enrolled");
      return;
    }

    enrolled.push(course);
    localStorage.setItem("enrolledCourses", JSON.stringify(enrolled));
    alert("Course Enrolled!");
  };

  return (
    <div className="page">
      <h2>Available Courses</h2>
      <input type="text" id="courses" placeholder="Search course..." value={search} onChange={(e)=> setSearch(e.target.value)}/>
      

      {courses 
      .filter(courses => courses.title.toLowerCase().includes(search.toLowerCase())
    ).map(course => (
        <div className="course-card" key={course.id}> 
          <h3>{course.title}</h3>
          <p>Duration: {course.duration}</p>
          <p>Price: {course.price}</p>
          <button onClick={() => enrollCourse(course)}>Enroll</button>
        </div>
      ))}
    </div>
  );
}

export default Courses;