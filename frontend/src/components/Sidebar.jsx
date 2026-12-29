
import {
  LayoutDashboard,
  BookOpen,
  NotebookPen,
  Code2,
  FileUser,
  Trophy,
  Users,
  LogOut,
  GraduationCap,
  Settings,
  ClipboardCheck
} from "lucide-react";

function Sidebar({ activePage, onNavigate, userRole }) {

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "My Courses", icon: BookOpen },

    ...(userRole === "admin"
      ? [{ name: "Course Management", icon: Settings }]
      : []),

    { name: "Notes", icon: NotebookPen },
    { name: "Tests", icon: ClipboardCheck },
    { name: "Coding Practice", icon: Code2 },
    { name: "Resume Builder", icon: FileUser },
    { name: "Scores", icon: Trophy },
    { name: "Networking", icon: Users }
  ];

  return (
    <aside className="w-64 min-h-screen bg-[#172D50] text-white flex flex-col p-5">

      {/* Logo */}
      <div className="flex items-center gap-3 mb-10">
        <div className="bg-blue-500 p-2 rounded-xl">
          <GraduationCap size={25} />
        </div>

        <div>
          <h1 className="text-xl font-bold">LearnSphere</h1>
          <p className="text-xs text-blue-200">
            Learning Platform
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              onClick={() => onNavigate(item.name)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition ${
                activePage === item.name
                  ? "bg-blue-600 text-white"
                  : "text-blue-100 hover:bg-blue-900"
              }`}
            >
              <Icon size={19} />
              {item.name}
            </button>
          );
        })}

      </nav>

      {/* Logout */}
      <button
        className="flex items-center gap-3 px-4 py-3 text-blue-200 hover:text-white"
      >
        <LogOut size={19} />
        Log Out
      </button>

    </aside>
  );
}

export default Sidebar;
