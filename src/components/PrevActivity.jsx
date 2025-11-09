import { useState, useEffect } from "react";
import { activitiesAPI } from "../utils/api";

export default function PrevActivity() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [stats, setStats] = useState(null);

  useEffect(() => {
    loadActivities();
    loadStats();
  }, []);

  const loadActivities = async () => {
    try {
      setLoading(true);
      const data = await activitiesAPI.getAll();
      setActivities(data);
    } catch (err) {
      setError("Failed to load activities. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadStats = async () => {
    try {
      const data = await activitiesAPI.getStats();
      setStats(data);
    } catch (err) {
      console.error("Failed to load stats:", err);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  if (loading) {
    return (
      <div className="p-8 bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl border border-purple-500 shadow-lg">
        <p className="text-gray-300 text-center">Loading activities...</p>
      </div>
    );
  }

  return (
    <div className="p-8 bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl border border-purple-500 shadow-lg">
      <h2 className="text-3xl font-bold text-purple-300 mb-6">Previous Activity</h2>

      {error && (
        <div className="mb-4 p-3 bg-red-500/20 border border-red-500 text-red-300 rounded-lg">
          {error}
          <button onClick={() => setError("")} className="ml-2 text-red-400 hover:text-red-300">
            ×
          </button>
        </div>
      )}

      {/* Statistics */}
      {stats && (
        <div className="mb-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gray-700 p-4 rounded-lg">
            <div className="text-gray-400 text-sm">Total Activities</div>
            <div className="text-2xl font-bold text-purple-300">{stats.totalActivities}</div>
          </div>
          <div className="bg-gray-700 p-4 rounded-lg">
            <div className="text-gray-400 text-sm">Total Study Hours</div>
            <div className="text-2xl font-bold text-purple-300">{stats.totalStudyHours.toFixed(1)}</div>
          </div>
          <div className="bg-gray-700 p-4 rounded-lg">
            <div className="text-gray-400 text-sm">Average Score</div>
            <div className="text-2xl font-bold text-purple-300">{stats.averageScore.toFixed(1)}%</div>
          </div>
          <div className="bg-gray-700 p-4 rounded-lg">
            <div className="text-gray-400 text-sm">Tasks Completed</div>
            <div className="text-2xl font-bold text-purple-300">{stats.totalTasksCompleted}</div>
          </div>
        </div>
      )}

      {/* Activities Table */}
      <table className="w-full text-left border border-purple-600 rounded-lg overflow-hidden">
        <thead className="bg-purple-600 text-white">
          <tr>
            <th className="p-3">Date</th>
            <th className="p-3">Study Hours</th>
            <th className="p-3">Score (%)</th>
            <th className="p-3">Breaks</th>
            <th className="p-3">Sleep Hours</th>
            <th className="p-3">Tasks Completed</th>
          </tr>
        </thead>
        <tbody>
          {activities.length === 0 ? (
            <tr>
              <td colSpan="6" className="p-8 text-center text-gray-400">
                No activities recorded yet. Start studying to see your progress!
              </td>
            </tr>
          ) : (
            activities.map((activity) => (
              <tr key={activity._id} className="border-t border-purple-500 hover:bg-gray-800">
                <td className="p-3">{formatDate(activity.date)}</td>
                <td className="p-3">{activity.studyHours || 0}</td>
                <td className="p-3">{activity.score || 'N/A'}</td>
                <td className="p-3">{activity.breaks || 0}</td>
                <td className="p-3">{activity.sleepHours || 8}</td>
                <td className="p-3">{activity.tasksCompleted || 0}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
