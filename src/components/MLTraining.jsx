import { useState, useEffect } from "react";
import { mlAPI, activitiesAPI } from "../utils/api";
import { Database, Upload, CheckCircle, AlertCircle } from "lucide-react";

export default function MLTraining() {
  const [trainingData, setTrainingData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [training, setTraining] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [manualData, setManualData] = useState({
    study_hours: 0,
    breaks: 0,
    sleep_hours: 8,
    tasks_completed: 0,
    score: 0
  });

  useEffect(() => {
    loadTrainingData();
  }, []);

  const loadTrainingData = async () => {
    try {
      setLoading(true);
      const activities = await activitiesAPI.getAll();
      const formatted = activities.map(a => ({
        study_hours: a.studyHours || 0,
        breaks: a.breaks || 0,
        sleep_hours: a.sleepHours || 8,
        tasks_completed: a.tasksCompleted || 0,
        score: a.score || 0
      }));
      setTrainingData(formatted);
    } catch (err) {
      setError("Failed to load training data");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const trainWithDatabase = async () => {
    try {
      setTraining(true);
      setError("");
      setResult(null);

      const result = await mlAPI.train(trainingData);
      setResult(result);
    } catch (err) {
      setError("Failed to train ML model. Make sure ML service is running.");
      console.error(err);
    } finally {
      setTraining(false);
    }
  };

  const addManualData = () => {
    if (manualData.score <= 0) {
      setError("Score must be greater than 0");
      return;
    }

    setTrainingData([...trainingData, { ...manualData }]);
    setManualData({
      study_hours: 0,
      breaks: 0,
      sleep_hours: 8,
      tasks_completed: 0,
      score: 0
    });
    setError("");
  };

  const removeDataPoint = (index) => {
    setTrainingData(trainingData.filter((_, i) => i !== index));
  };

  const trainWithManualData = async () => {
    if (trainingData.length < 3) {
      setError("Need at least 3 data points to train the model");
      return;
    }

    try {
      setTraining(true);
      setError("");
      setResult(null);

      const result = await mlAPI.train(trainingData);
      setResult(result);
    } catch (err) {
      setError("Failed to train ML model. Make sure ML service is running.");
      console.error(err);
    } finally {
      setTraining(false);
    }
  };

  return (
    <div className="p-8 bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl border border-purple-500 shadow-lg">
      <div className="flex items-center gap-3 mb-6">
        <Database className="text-purple-300" size={32} />
        <h2 className="text-4xl font-bold text-purple-300">ML Model Training</h2>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-500/20 border border-red-500 text-red-300 rounded-lg flex items-center gap-2">
          <AlertCircle size={20} />
          {error}
          <button onClick={() => setError("")} className="ml-auto text-red-400 hover:text-red-300">
            ×
          </button>
        </div>
      )}

      {result && (
        <div className="mb-4 p-4 bg-green-500/20 border border-green-500 text-green-300 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle size={20} />
            <span className="font-semibold">Training Successful!</span>
          </div>
          <p>Model trained with {result.data_points} data points</p>
          {result.analysis && (
            <div className="mt-2 text-sm">
              <p>Average Study Hours: {result.analysis.average_study_hours}</p>
              <p>Average Score: {result.analysis.average_score}%</p>
              <p>Trend: {result.analysis.trend}</p>
            </div>
          )}
        </div>
      )}

      {/* Training Data from Database */}
      <div className="mb-6 p-4 bg-gray-800 rounded-lg border border-purple-500">
        <h3 className="text-xl font-semibold mb-3 text-purple-400">Training Data from Database</h3>
        <p className="text-gray-300 mb-4">
          Found {trainingData.length} activity records. These will be used to train the ML model.
        </p>
        <button
          onClick={trainWithDatabase}
          disabled={training || trainingData.length < 3}
          className="px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-white disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {training ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              Training...
            </>
          ) : (
            <>
              <Upload size={20} />
              Train with Database Data ({trainingData.length} points)
            </>
          )}
        </button>
      </div>

      {/* Manual Data Entry */}
      <div className="mb-6 p-4 bg-gray-800 rounded-lg border border-purple-500">
        <h3 className="text-xl font-semibold mb-3 text-purple-400">Add Manual Training Data</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
          <div>
            <label className="block text-gray-300 text-sm mb-1">Study Hours</label>
            <input
              type="number"
              step="0.5"
              value={manualData.study_hours}
              onChange={(e) => setManualData({ ...manualData, study_hours: parseFloat(e.target.value) || 0 })}
              className="w-full px-3 py-2 bg-gray-700 text-white border border-purple-500 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-gray-300 text-sm mb-1">Breaks</label>
            <input
              type="number"
              value={manualData.breaks}
              onChange={(e) => setManualData({ ...manualData, breaks: parseInt(e.target.value) || 0 })}
              className="w-full px-3 py-2 bg-gray-700 text-white border border-purple-500 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-gray-300 text-sm mb-1">Sleep Hours</label>
            <input
              type="number"
              step="0.5"
              value={manualData.sleep_hours}
              onChange={(e) => setManualData({ ...manualData, sleep_hours: parseFloat(e.target.value) || 8 })}
              className="w-full px-3 py-2 bg-gray-700 text-white border border-purple-500 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-gray-300 text-sm mb-1">Tasks Completed</label>
            <input
              type="number"
              value={manualData.tasks_completed}
              onChange={(e) => setManualData({ ...manualData, tasks_completed: parseInt(e.target.value) || 0 })}
              className="w-full px-3 py-2 bg-gray-700 text-white border border-purple-500 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-gray-300 text-sm mb-1">Score (%)</label>
            <input
              type="number"
              min="0"
              max="100"
              value={manualData.score}
              onChange={(e) => setManualData({ ...manualData, score: parseFloat(e.target.value) || 0 })}
              className="w-full px-3 py-2 bg-gray-700 text-white border border-purple-500 rounded-lg"
            />
          </div>
        </div>
        <button
          onClick={addManualData}
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white"
        >
          Add Data Point
        </button>
      </div>

      {/* Manual Training Data List */}
      {trainingData.length > 0 && (
        <div className="mb-6 p-4 bg-gray-800 rounded-lg border border-purple-500">
          <h3 className="text-xl font-semibold mb-3 text-purple-400">
            Training Data ({trainingData.length} points)
          </h3>
          <div className="max-h-64 overflow-y-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-700 sticky top-0">
                <tr>
                  <th className="p-2 text-left">Study Hrs</th>
                  <th className="p-2 text-left">Breaks</th>
                  <th className="p-2 text-left">Sleep Hrs</th>
                  <th className="p-2 text-left">Tasks</th>
                  <th className="p-2 text-left">Score</th>
                  <th className="p-2 text-left">Action</th>
                </tr>
              </thead>
              <tbody>
                {trainingData.map((data, index) => (
                  <tr key={index} className="border-t border-gray-700 hover:bg-gray-700">
                    <td className="p-2">{data.study_hours}</td>
                    <td className="p-2">{data.breaks}</td>
                    <td className="p-2">{data.sleep_hours}</td>
                    <td className="p-2">{data.tasks_completed}</td>
                    <td className="p-2">{data.score}%</td>
                    <td className="p-2">
                      <button
                        onClick={() => removeDataPoint(index)}
                        className="text-red-400 hover:text-red-300"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button
            onClick={trainWithManualData}
            disabled={training || trainingData.length < 3}
            className="mt-4 px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-white disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {training ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                Training...
              </>
            ) : (
              <>
                <Upload size={20} />
                Train with Manual Data
              </>
            )}
          </button>
        </div>
      )}

      <div className="text-sm text-gray-400">
        <p>• Minimum 3 data points required for training</p>
        <p>• More data points = better predictions</p>
        <p>• Model learns from actual results over time</p>
      </div>
    </div>
  );
}

