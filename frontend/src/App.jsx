
import { useState } from "react";

import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import AdminCourses from "./pages/AdminCourses";
import LearningPage from "./pages/LearningPage";
import Notes from "./pages/Notes";
import ExamPlatform from "./pages/ExamPlatform";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  const userRole = "admin";

  const [courses, setCourses] = useState(() => {
    try {
      const savedCourses = localStorage.getItem("mlp-courses");
      return savedCourses ? JSON.parse(savedCourses) : [];
    } catch (error) {
      console.error("Error loading courses:", error);
      return [];
    }
  });

  const [selectedCourse, setSelectedCourse] = useState(null);

  // Add a new course
  const addCourse = (newCourse) => {
    setCourses((previous) => {
      const updatedCourses = [...previous, newCourse];

      localStorage.setItem(
        "mlp-courses",
        JSON.stringify(updatedCourses)
      );

      return updatedCourses;
    });
  };

  // Delete a course
  const deleteCourse = (id) => {
    setCourses((previous) => {
      const updatedCourses = previous.filter(
        (course) => course.id !== id
      );

      localStorage.setItem(
        "mlp-courses",
        JSON.stringify(updatedCourses)
      );

      return updatedCourses;
    });

    if (selectedCourse?.id === id) {
      setSelectedCourse(null);
      setActivePage("My Courses");
    }
  };

  // Open course learning page
  const viewCourse = (course) => {
    setSelectedCourse(course);
    setActivePage("Learning");
  };

  return (
    <div className="flex min-h-screen">

      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        userRole={userRole}
      />

      {/* Dashboard */}
      {activePage === "Dashboard" && (
        <Dashboard courses={courses} />
      )}

      {/* My Courses */}
      {activePage === "My Courses" && (
        <Courses
          courses={courses}
          onViewCourse={viewCourse}
        />
      )}

      {/* Course Management */}
      {userRole === "admin" &&
        activePage === "Course Management" && (
          <AdminCourses
            courses={courses}
            onAddCourse={addCourse}
            onDeleteCourse={deleteCourse}
          />
        )}

      {/* Notes */}
      {activePage === "Notes" && (
        <Notes courses={courses} />
      )}

      {/* Learning Page */}
      {activePage === "Learning" && selectedCourse && (
        <LearningPage course={selectedCourse} />
      )}

      {/* Tests */}
      {activePage === "Tests" && (
        <ExamPlatform courses={courses} />
      )}

    </div>
  );
}

export default App;
