
import { useState, useEffect } from "react";
import {
  NotebookPen,
  Bot,
  Code2,
  PlayCircle,
  Save,
  Trash2
} from "lucide-react";

import AIMentor from "../components/AIMentor";
import Compiler from "../components/Compiler";

function LearningPage({ course }) {
  const [activeTab, setActiveTab] = useState("AI Mentor");
  const [videoWatched, setVideoWatched] = useState(false);

  const [notes, setNotes] = useState(() => {
    return localStorage.getItem(`notes-${course?.id}`) || "";
  });

  const [savedMessage, setSavedMessage] = useState("");

  useEffect(() => {
    setNotes(localStorage.getItem(`notes-${course?.id}`) || "");
    setSavedMessage("");

    const watchedCourses = JSON.parse(
      localStorage.getItem("mlp-video-watched-courses") || "[]"
    );

    setVideoWatched(watchedCourses.includes(course?.id));
  }, [course?.id]);

  const markVideoWatched = () => {
    const watchedCourses = JSON.parse(
      localStorage.getItem("mlp-video-watched-courses") || "[]"
    );

    if (!watchedCourses.includes(course.id)) {
      watchedCourses.push(course.id);
      localStorage.setItem(
        "mlp-video-watched-courses",
        JSON.stringify(watchedCourses)
      );
    }

    setVideoWatched(true);
  };

  const saveNotes = () => {
    localStorage.setItem(`notes-${course?.id}`, notes);
    setSavedMessage("Notes saved successfully!");
  };

  const clearNotes = () => {
    setNotes("");
    localStorage.removeItem(`notes-${course?.id}`);
    setSavedMessage("Notes cleared.");
  };

  const tabs = [
    { name: "Notes", icon: NotebookPen },
    { name: "AI Mentor", icon: Bot },
    { name: "Compiler", icon: Code2 }
  ];

  return (
    <main className="flex-1 min-w-0 bg-slate-50 p-8">
      <h1 className="text-3xl font-bold text-slate-800">
        {course?.title || "Course Learning"}
      </h1>

      <p className="text-slate-500 mt-2 mb-6">
        Watch your lessons and improve your skills.
      </p>

      <div className="bg-black rounded-2xl overflow-hidden aspect-video flex items-center justify-center">
        {course?.videoUrl ? (
          <video
            src={course.videoUrl}
            controls
            onEnded={markVideoWatched}
            className="w-full h-full"
          />
        ) : (
          <div className="text-center text-white">
            <PlayCircle size={55} className="mx-auto mb-3" />
            <p>No video uploaded for this course yet.</p>
          </div>
        )}
      </div>

      {videoWatched && (
        <div className="mt-4 bg-green-50 border border-green-200 text-green-700 rounded-xl p-4">
          Video completed! You can now take the course test.
        </div>
      )}

      <div className="flex gap-3 mt-6 border-b border-slate-200">
        {tabs.map((tab) => {
          const Icon = tab.icon;

          return (
            <button
              key={tab.name}
              onClick={() => setActiveTab(tab.name)}
              className={`flex items-center gap-2 px-5 py-3 font-medium border-b-2 ${
                activeTab === tab.name
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-slate-500 hover:text-blue-600"
              }`}
            >
              <Icon size={18} />
              {tab.name}
            </button>
          );
        })}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 mt-5 p-6 min-h-64">
        {activeTab === "AI Mentor" && (
          <div>
            <AIMentor course={course} />
          </div>
        )}

        {activeTab === "Notes" && (
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              My Lesson Notes
            </h2>

            <p className="text-slate-500 mt-2 mb-5">
              Write and save important points from this lesson.
            </p>

            <textarea
              value={notes}
              onChange={(e) => {
                setNotes(e.target.value);
                setSavedMessage("");
              }}
              placeholder="Start writing your lesson notes here..."
              className="w-full h-64 border border-slate-300 rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-500 resize-y"
            />

            <div className="flex items-center gap-3 mt-4">
              <button
                onClick={saveNotes}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl"
              >
                <Save size={18} />
                Save Notes
              </button>

              <button
                onClick={clearNotes}
                className="flex items-center gap-2 border border-red-300 text-red-600 hover:bg-red-50 px-5 py-3 rounded-xl"
              >
                <Trash2 size={18} />
                Clear
              </button>
            </div>

            {savedMessage && (
              <p className="text-green-600 mt-4 text-sm">
                {savedMessage}
              </p>
            )}
          </div>
        )}

        {activeTab === "Compiler" && (
          <div>
            <Compiler />
          </div>
        )}
      </div>
    </main>
  );
}

export default LearningPage;
