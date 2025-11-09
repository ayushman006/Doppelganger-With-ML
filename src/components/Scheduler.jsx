import { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { tasksAPI } from "../utils/api";

export default function Scheduler() {
  const [tasks, setTasks] = useState([]);
  const [taskName, setTaskName] = useState("");
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("10:00");
  const [priority, setPriority] = useState("medium");
  const [currentTaskIndex, setCurrentTaskIndex] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load tasks from API
  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const data = await tasksAPI.getAll();
      setTasks(data);
    } catch (err) {
      setError("Failed to load tasks. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Timer effect - update time spent locally and sync to API
  useEffect(() => {
    let timer;
    if (isRunning && currentTaskIndex !== null && tasks[currentTaskIndex]) {
      timer = setInterval(async () => {
        const task = tasks[currentTaskIndex];
        const newTimeSpent = (task.timeSpent || 0) + 1;
        
        // Update local state
        setTasks((prev) => {
          const updated = [...prev];
          updated[currentTaskIndex] = { ...updated[currentTaskIndex], timeSpent: newTimeSpent };
          return updated;
        });

        // Sync to API every 10 seconds
        if (newTimeSpent % 10 === 0) {
          try {
            await tasksAPI.updateTimeSpent(task._id, newTimeSpent);
          } catch (err) {
            console.error("Failed to update time:", err);
          }
        }
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isRunning, currentTaskIndex, tasks]);

  const addTask = async () => {
    if (!taskName) return;
    
    try {
      const newTask = await tasksAPI.create({
        name: taskName,
        startTime,
        endTime,
        priority,
        timeSpent: 0,
        done: false
      });
      
      setTasks((prev) => [...prev, newTask]);
      setTaskName("");
      setStartTime("09:00");
      setEndTime("10:00");
      setPriority("medium");
    } catch (err) {
      setError("Failed to create task. Please try again.");
      console.error(err);
    }
  };

  const toggleDone = async (index) => {
    const task = tasks[index];
    try {
      const updated = await tasksAPI.update(task._id, { done: !task.done });
      setTasks((prev) => prev.map((t, i) => (i === index ? updated : t)));
    } catch (err) {
      setError("Failed to update task. Please try again.");
      console.error(err);
    }
  };

  const deleteTask = async (id, index) => {
    try {
      await tasksAPI.delete(id);
      setTasks((prev) => prev.filter((_, i) => i !== index));
    } catch (err) {
      setError("Failed to delete task. Please try again.");
      console.error(err);
    }
  };

  const startPauseTimer = (index) => {
    if (currentTaskIndex === index) {
      setIsRunning(!isRunning); // pause/resume
    } else {
      setCurrentTaskIndex(index);
      setIsRunning(true);
    }
  };

  const stopTimer = async () => {
    if (currentTaskIndex !== null && tasks[currentTaskIndex]) {
      const task = tasks[currentTaskIndex];
      // Save final time to API
      try {
        await tasksAPI.updateTimeSpent(task._id, task.timeSpent || 0);
      } catch (err) {
        console.error("Failed to save time:", err);
      }
    }
    setIsRunning(false);
    setCurrentTaskIndex(null);
  };

  const formatTime = (s) => {
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    return `${hrs > 0 ? hrs + "h " : ""}${mins}m ${secs}s`;
  };

  // Graph data
  const graphData = tasks.map((t) => ({
    name: t.name,
    time: Math.floor((t.timeSpent || 0) / 60) // minutes
  }));

  // Sort tasks by startTime
  const sortedTasks = [...tasks].sort((a, b) =>
    a.startTime.localeCompare(b.startTime)
  );

  if (loading) {
    return (
      <div className="p-8 bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl border border-purple-500 shadow-lg text-center">
        <p className="text-gray-300">Loading tasks...</p>
      </div>
    );
  }

  return (
    <div className="p-8 bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl border border-purple-500 shadow-lg">
      {error && (
        <div className="mb-4 p-3 bg-red-500/20 border border-red-500 text-red-300 rounded-lg">
          {error}
          <button onClick={() => setError("")} className="ml-2 text-red-400 hover:text-red-300">
            ×
          </button>
        </div>
      )}

      {/* --- Add Task --- */}
      <h2 className="text-3xl font-bold text-purple-300 mb-4">Daily Scheduler</h2>
      <div className="flex gap-3 mb-6 flex-wrap">
        <input
          type="text"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
          placeholder="Task Name"
          className="flex-1 min-w-[200px] px-4 py-2 bg-gray-800 text-white border border-purple-500 rounded-lg"
        />
        <input
          type="time"
          value={startTime}
          onChange={(e) => setStartTime(e.target.value)}
          className="px-3 py-2 bg-gray-800 text-white border border-purple-500 rounded-lg"
        />
        <input
          type="time"
          value={endTime}
          onChange={(e) => setEndTime(e.target.value)}
          className="px-3 py-2 bg-gray-800 text-white border border-purple-500 rounded-lg"
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="px-3 py-2 bg-gray-800 text-white border border-purple-500 rounded-lg"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button
          onClick={addTask}
          className="px-4 py-2 bg-purple-600 rounded-lg hover:bg-purple-700"
        >
          Add
        </button>
      </div>

      {/* --- Task List / Timetable --- */}
      <h2 className="text-3xl font-bold text-purple-300 mb-4">Task Manager</h2>
      <ul className="mb-6">
        {sortedTasks.length === 0 ? (
          <li className="text-gray-400 text-center py-8">No tasks yet. Add some above!</li>
        ) : (
          sortedTasks.map((t, i) => {
            const originalIndex = tasks.findIndex(task => task._id === t._id);
            return (
              <li
                key={t._id}
                className="flex justify-between items-center p-3 mb-2 rounded-lg bg-gray-700"
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={t.done || false}
                    onChange={() => toggleDone(originalIndex)}
                  />
                  <span className={`${t.done ? "line-through text-green-400" : "text-white"}`}>
                    {t.name} ({t.startTime} - {t.endTime}) - {t.priority}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-300">{formatTime(t.timeSpent || 0)}</span>
                  <button
                    onClick={() => startPauseTimer(originalIndex)}
                    className="px-3 py-1 bg-purple-600 hover:bg-purple-700 rounded-lg text-white"
                  >
                    {currentTaskIndex === originalIndex && isRunning ? "Pause" : "Play"}
                  </button>
                  <button
                    onClick={() => deleteTask(t._id, originalIndex)}
                    className="px-3 py-1 bg-red-600 hover:bg-red-700 rounded-lg text-white"
                  >
                    Delete
                  </button>
                </div>
              </li>
            );
          })
        )}
      </ul>

      {/* --- Stop Timer --- */}
      {currentTaskIndex !== null && (
        <button
          onClick={stopTimer}
          className="mb-6 px-6 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-white"
        >
          Stop Current Timer
        </button>
      )}

      {/* --- Daily Activity Graph --- */}
      <h2 className="text-3xl font-bold text-purple-300 mb-4">Daily Activity Graph</h2>
      {tasks.length > 0 ? (
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={graphData}>
            <XAxis dataKey="name" tick={{ fill: "white" }} />
            <YAxis tick={{ fill: "white" }} />
            <Tooltip />
            <Bar dataKey="time" fill="#a855f7" />
          </BarChart>
        </ResponsiveContainer>
      ) : (
        <p className="text-gray-300">No tasks yet. Add some above to see the graph.</p>
      )}
    </div>
  );
}
