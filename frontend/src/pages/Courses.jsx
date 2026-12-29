
import {
  BookOpen,
  GraduationCap,
  Video,
  PlayCircle,
  CheckCircle,
  Clock
} from "lucide-react";

function Courses({ courses, onViewCourse }) {
  const watchedCourses = JSON.parse(
    localStorage.getItem("mlp-video-watched-courses") || "[]"
  );

  const submittedCertificates = JSON.parse(
    localStorage.getItem("mlp-submitted-certificates") || "[]"
  );

  const getCourseStatus = (courseId) => {
    if (submittedCertificates.includes(courseId)) {
      return "Completed";
    }

    if (watchedCourses.includes(courseId)) {
      return "Ready for Test";
    }

    return "In Progress";
  };

  return (
    <main className="flex-1 min-w-0 bg-slate-50 p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">
          My Courses
        </h1>
        <p className="text-slate-500 mt-2">
          Explore your available courses and continue learning.
        </p>
      </div>

      <div className="flex justify-between items-center mb-5">
        <h2 className="text-xl font-bold text-slate-800">
          Available Courses
        </h2>
        <span className="text-sm text-slate-500">
          {courses.length} courses
        </span>
      </div>

      {courses.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center">
          <div className="bg-blue-50 text-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <GraduationCap size={32} />
          </div>

          <h2 className="text-xl font-bold text-slate-800">
            No Courses Available
          </h2>

          <p className="text-slate-500 text-sm mt-2">
            Courses will appear here when the Admin creates them.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {courses.map((course) => {
            const status = getCourseStatus(course.id);

            return (
              <div
                key={course.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
              >
                <div className="h-36 bg-gradient-to-r from-blue-500 to-cyan-400 flex items-center justify-center">
                  <BookOpen size={55} className="text-white" />
                </div>

                <div className="p-5">
                  <div className="flex justify-between items-center gap-2">
                    <span className="text-xs text-blue-600 font-semibold">
                      {course.category}
                    </span>

                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-full ${
                        status === "Completed"
                          ? "bg-green-100 text-green-700"
                          : status === "Ready for Test"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {status}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-800 mt-2">
                    {course.title}
                  </h3>

                  <p className="text-sm text-slate-500 mt-2">
                    {course.description}
                  </p>

                  <div className="flex items-center gap-2 text-xs text-slate-500 mt-4">
                    <Video size={16} />
                    {course.videoName || "No video uploaded"}
                  </div>

                  <button
                    onClick={() => onViewCourse(course)}
                    className="w-full mt-5 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl transition"
                  >
                    <PlayCircle size={18} />
                    View Course
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}

export default Courses;
