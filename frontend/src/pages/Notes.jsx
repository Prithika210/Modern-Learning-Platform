
import { useState, useEffect } from "react";
import {
  NotebookPen,
  Search,
  Pencil,
  Trash2,
  Save,
  X
} from "lucide-react";

function Notes({ courses = [] }) {

  const [notesList, setNotesList] = useState([]);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editContent, setEditContent] = useState("");

  const loadNotes = () => {
    const savedNotes = courses
      .map((course) => {
        const content = localStorage.getItem(`notes-${course.id}`);

        if (!content || !content.trim()) return null;

        return {
          id: course.id,
          courseTitle: course.title,
          content
        };
      })
      .filter(Boolean);

    setNotesList(savedNotes);
  };

  useEffect(() => {
    loadNotes();
  }, [courses]);

  const startEditing = (note) => {
    setEditingId(note.id);
    setEditContent(note.content);
  };

  const saveEdit = (id) => {
    localStorage.setItem(`notes-${id}`, editContent);
    setEditingId(null);
    loadNotes();
  };

  const deleteNote = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this note?"
    );

    if (confirmDelete) {
      localStorage.removeItem(`notes-${id}`);
      loadNotes();
    }
  };

  const filteredNotes = notesList.filter((note) =>
    (note.courseTitle + " " + note.content)
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main className="flex-1 min-w-0 bg-slate-50 p-8">

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">
          My Notes
        </h1>

        <p className="text-slate-500 mt-2">
          All your saved course notes in one place.
        </p>
      </div>

      {/* Search */}
      <div className="relative mb-6 max-w-xl">
        <Search
          size={19}
          className="absolute left-4 top-3.5 text-slate-400"
        />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search your notes..."
          className="w-full pl-11 pr-4 py-3 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Notes List */}
      {filteredNotes.length === 0 ? (

        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center">

          <div className="bg-blue-50 text-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <NotebookPen size={30} />
          </div>

          <h2 className="text-xl font-bold text-slate-800">
            No Notes Found
          </h2>

          <p className="text-slate-500 mt-2">
            Save notes inside a course to see them here.
          </p>

        </div>

      ) : (

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

          {filteredNotes.map((note) => (

            <div
              key={note.id}
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm"
            >

              <div className="flex justify-between items-start gap-3 mb-4">

                <div>
                  <span className="text-xs text-blue-600 font-semibold">
                    COURSE NOTE
                  </span>

                  <h2 className="text-lg font-bold text-slate-800 mt-1">
                    {note.courseTitle}
                  </h2>
                </div>

                <div className="flex gap-2">

                  <button
                    onClick={() => startEditing(note)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                    title="Edit note"
                  >
                    <Pencil size={18} />
                  </button>

                  <button
                    onClick={() => deleteNote(note.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    title="Delete note"
                  >
                    <Trash2 size={18} />
                  </button>

                </div>

              </div>

              {editingId === note.id ? (

                <div>
                  <textarea
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    className="w-full h-48 border border-slate-300 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
                  />

                  <div className="flex gap-2 mt-3">

                    <button
                      onClick={() => saveEdit(note.id)}
                      className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg"
                    >
                      <Save size={16} />
                      Save
                    </button>

                    <button
                      onClick={() => setEditingId(null)}
                      className="flex items-center gap-2 border px-4 py-2 rounded-lg"
                    >
                      <X size={16} />
                      Cancel
                    </button>

                  </div>
                </div>

              ) : (

                <p className="text-sm text-slate-600 whitespace-pre-wrap leading-6">
                  {note.content}
                </p>

              )}

            </div>

          ))}

        </div>

      )}

    </main>
  );
}

export default Notes;
