
import { useState } from "react";
import {
  Plus,
  BookOpen,
  Video,
  Trash2,
  Upload,
  GraduationCap
} from "lucide-react";

function AdminCourses({ courses, onAddCourse, onDeleteCourse }) {
  const [showForm, setShowForm] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Programming");
  const [video, setVideo] = useState(null);

  const addCourse = (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      alert("Please enter the course title and description.");
      return;
    }

    if (!video) {
      alert("Please upload a course video.");
      return;
    }

    const newCourse = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      category,
      videoName: video.name,
      videoUrl: URL.createObjectURL(video)
    };

    // Debug uploaded video
    console.log("Uploaded video:", video);
    console.log("Video name:", video.name);
    console.log("Video type:", video.type);
    console.log("Video size:", video.size);
    console.log("Video URL:", newCourse.videoUrl);

    onAddCourse(newCourse);

    setTitle("");
    setDescription("");
    setCategory("Programming");
    setVideo(null);
    setShowForm(false);

    alert("Course created successfully!");
  };

  return (
    <main className="flex-1 min-w-0 bg-slate-50 p-8">

      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Course Management
          </h1>

          <p className="text-slate-500 mt-2">
            Create and manage your learning courses.
          </p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl"
        >
          <Plus size={19} />
          Add Course
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={addCourse}
          className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm mb-8"
        >
          <h2 className="text-xl font-bold text-slate-800 mb-5">
            Create New Course
          </h2>

          <div className="space-y-4">

            <div>
              <label className="block text-sm font-medium mb-2">
                Course Title
              </label>

              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter course title"
                className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Description
              </label>

              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your course"
                rows="3"
                className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Category
              </label>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full border border-slate-200 rounded-xl p-3"
              >
                <option>Programming</option>
                <option>Web Development</option>
                <option>Database</option>
                <option>Computer Science</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Upload Course Video
              </label>

              <label className="flex items-center gap-3 border-2 border-dashed border-slate-300 rounded-xl p-5 cursor-pointer hover:border-blue-500">
                <Upload className="text-blue-600" size={25} />

                <span className="text-sm text-slate-500">
                  {video ? video.name : "Choose a video from your laptop"}
                </span>

                <input
                  type="file"
                  accept="video/*"
                  onChange={(e) => {
                    const selectedVideo = e.target.files[0] || null;
                    setVideo(selectedVideo);

                    if (selectedVideo) {
                      console.log("Selected video:", selectedVideo);
                    }
                  }}
                  className="hidden"
                />
              </label>

              {video && (
                <p className="text-green-600 text-sm mt-2">
                  Video selected successfully!
                </p>
              )}
            </div>

          </div>

          <div className="flex gap-3 mt-6">

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"
            >
              Create Course
            </button>

            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setVideo(null);
              }}
              className="bg-slate-100 text-slate-700 px-6 py-3 rounded-xl"
            >
              Cancel
            </button>

          </div>
        </form>
      )}

      <div className="mb-5">
        <h2 className="text-xl font-bold text-slate-800">
          Created Courses ({courses.length})
        </h2>
      </div>

      {courses.length === 0 ? (

        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center">
          <GraduationCap
            size={45}
            className="mx-auto text-blue-500 mb-4"
          />

          <h3 className="text-lg font-bold text-slate-800">
            No courses created yet
          </h3>

          <p className="text-sm text-slate-500 mt-2">
            Click Add Course to create your first course.
          </p>
        </div>

      ) : (

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

          {courses.map(course => (

            <div
              key={course.id}
              className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm"
            >

              <div className="bg-blue-50 text-blue-600 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                <BookOpen size={24} />
              </div>

              <span className="text-xs text-blue-600 font-semibold">
                {course.category}
              </span>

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
                onClick={() => onDeleteCourse(course.id)}
                className="flex items-center gap-2 text-red-500 hover:text-red-700 mt-5 text-sm"
              >
                <Trash2 size={16} />
                Delete Course
              </button>

            </div>

          ))}

        </div>

      )}

    </main>
  );
}

export default AdminCourses;
