
import {
  BookOpen,
  CheckCircle,
  Trophy,
  Clock,
  CircleCheck,
  Circle,
  GraduationCap
} from "lucide-react";

function Dashboard() {

  // Empty data until real courses and tasks are added
  const courses = [];
  const tasks = [];

  const completedTasks = tasks.filter(task => task.completed);
  const pendingTasks = tasks.filter(task => !task.completed);

  const stats = [
    {
      title: "Enrolled Courses",
      value: courses.length,
      icon: BookOpen
    },
    {
      title: "Completed Tasks",
      value: completedTasks.length,
      icon: CheckCircle
    },
    {
      title: "Pending Tasks",
      value: pendingTasks.length,
      icon: Clock
    },
    {
      title: "Achievements",
      value: 0,
      icon: Trophy
    }
  ];

  return (
    <main className="flex-1 min-w-0 bg-slate-50 p-8">

      {/* Dashboard Heading */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">
          Welcome to LearnSphere! 👋
        </h1>

        <p className="text-slate-500 mt-2">
          Your learning journey starts here.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-10">

        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm"
            >
              <div className="flex justify-between items-center">

                <div>
                  <p className="text-sm text-slate-500">
                    {stat.title}
                  </p>

                  <h2 className="text-3xl font-bold text-slate-800 mt-2">
                    {stat.value}
                  </h2>
                </div>

                <div className="bg-blue-50 text-blue-600 p-3 rounded-xl">
                  <Icon size={23} />
                </div>

              </div>
            </div>
          );
        })}

      </div>

      {/* Completed and Pending Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">

        {/* Completed Tasks */}
        <section className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">

          <div className="flex justify-between items-center mb-5">
            <div>
              <h2 className="text-xl font-bold text-slate-800">
                Completed Tasks
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                Tasks you have finished.
              </p>
            </div>

            <CheckCircle className="text-green-500" size={25} />
          </div>

          {completedTasks.length === 0 ? (
            <p className="text-slate-400 text-sm py-5">
              No completed tasks yet.
            </p>
          ) : (
            <div className="space-y-4">
              {completedTasks.map((task, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CircleCheck className="text-green-500" size={21} />

                  <div>
                    <h3 className="text-sm font-semibold text-slate-700">
                      {task.title}
                    </h3>

                    <p className="text-xs text-slate-400">
                      {task.course}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

        </section>

        {/* Pending Tasks */}
        <section className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">

          <div className="flex justify-between items-center mb-5">
            <div>
              <h2 className="text-xl font-bold text-slate-800">
                Pending Tasks
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                Tasks waiting to be completed.
              </p>
            </div>

            <Clock className="text-orange-500" size={25} />
          </div>

          {pendingTasks.length === 0 ? (
            <p className="text-slate-400 text-sm py-5">
              No pending tasks.
            </p>
          ) : (
            <div className="space-y-4">
              {pendingTasks.map((task, index) => (
                <div key={index} className="flex items-center gap-3">
                  <Circle className="text-orange-400" size={21} />

                  <div>
                    <h3 className="text-sm font-semibold text-slate-700">
                      {task.title}
                    </h3>

                    <p className="text-xs text-slate-400">
                      {task.course}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

        </section>

      </div>

      {/* My Courses */}
      <div className="mb-5">
        <h2 className="text-xl font-bold text-slate-800">
          My Courses
        </h2>

        <p className="text-sm text-slate-500 mt-1">
          Your enrolled courses will appear here.
        </p>
      </div>

      {courses.length === 0 && (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-10 text-center">

          <div className="bg-blue-50 text-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <GraduationCap size={32} />
          </div>

          <h3 className="text-lg font-bold text-slate-800">
            No courses yet
          </h3>

          <p className="text-sm text-slate-500 mt-2">
            Your courses will appear here when you enroll in them.
          </p>

        </div>
      )}

    </main>
  );
}

export default Dashboard;
