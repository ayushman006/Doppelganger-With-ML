import { useState, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, Legend, ResponsiveContainer } from "recharts";
import { doppelgangerAPI, mlAPI } from "../utils/api";

export default function Doppelganger() {
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [simulating, setSimulating] = useState(false);
  const [simulationResult, setSimulationResult] = useState(null);

  useEffect(() => {
    loadAnalysis();
  }, []);

  const loadAnalysis = async () => {
    try {
      setLoading(true);
      const data = await doppelgangerAPI.getLatest();
      setAnalysis(data);
    } catch (err) {
      // If no analysis exists, create one
      try {
        const newAnalysis = await doppelgangerAPI.createAnalysis({
          studyHours: 3,
          breaks: 2,
          sleepHours: 8,
          pastPerformance: 75
        });
        setAnalysis(newAnalysis);
      } catch (createErr) {
        setError("Failed to load or create analysis. Please try again.");
        console.error(createErr);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSimulate = async () => {
    try {
      setSimulating(true);
      setError("");
      
      // Try ML simulation first
      try {
        const mlResult = await mlAPI.simulate({
          study_hours: 5,
          breaks: 4,
          sleep_hours: 9,
          tasks_completed: 6
        });
        setSimulationResult(mlResult.simulation);
      } catch (mlErr) {
        // Fallback to regular simulation
        console.warn("ML simulation failed, using fallback:", mlErr);
        const result = await doppelgangerAPI.simulate({
          studyHours: 5,
          breaks: 4,
          sleepHours: 9
        });
        setSimulationResult(result);
      }
    } catch (err) {
      setError("Failed to simulate scenario. Please try again.");
      console.error(err);
    } finally {
      setSimulating(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8 bg-gradient-to-br from-purple-800 via-gray-900 to-black rounded-3xl shadow-xl text-center border border-purple-600">
        <p className="text-gray-300">Loading analysis...</p>
      </div>
    );
  }

  if (error && !analysis) {
    return (
      <div className="p-8 bg-gradient-to-br from-purple-800 via-gray-900 to-black rounded-3xl shadow-xl text-center border border-purple-600">
        <p className="text-red-300">{error}</p>
        <button
          onClick={loadAnalysis}
          className="mt-4 px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-white"
        >
          Retry
        </button>
      </div>
    );
  }

  const graphData = analysis?.graphData || [
    { day: "Mon", real: 3, twin: 5 },
    { day: "Tue", real: 4, twin: 6 },
    { day: "Wed", real: 2, twin: 5 },
    { day: "Thu", real: 5, twin: 6 },
    { day: "Fri", real: 4, twin: 7 },
    { day: "Sat", real: 3, twin: 5 },
    { day: "Sun", real: 4, twin: 6 },
  ];

  const recommendations = analysis?.recommendations || [];
  const techniques = analysis?.techniques || [];

  return (
    <div className="p-8 bg-gradient-to-br from-purple-800 via-gray-900 to-black rounded-3xl shadow-xl text-center border border-purple-600">
      <h2 className="text-4xl font-bold mb-4 text-purple-300">Your Digital Doppelgänger</h2>
      <p className="text-gray-300 text-lg mb-6">
        This AI Twin analyzes your study habits, sleep, and breaks — 
        then simulates different outcomes and techniques to boost results.
      </p>

      {error && (
        <div className="mb-4 p-3 bg-red-500/20 border border-red-500 text-red-300 rounded-lg">
          {error}
          <button onClick={() => setError("")} className="ml-2 text-red-400 hover:text-red-300">
            ×
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="bg-gray-800 p-6 rounded-2xl border border-purple-500">
          <h3 className="text-xl font-semibold mb-3 text-purple-400">Simulation: Study Hours vs. Grades</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={graphData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#4b5563" />
              <XAxis dataKey="day" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="real" stroke="#8b5cf6" strokeWidth={3} name="Your Performance" />
              <Line type="monotone" dataKey="twin" stroke="#10b981" strokeWidth={3} name="AI Twin Performance" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-gray-800 p-6 rounded-2xl border border-purple-500 flex flex-col justify-center">
          <h3 className="text-xl font-semibold mb-3 text-purple-400">Recommendations</h3>
          {recommendations.length > 0 ? (
            <div className="space-y-3 text-left">
              {recommendations.slice(0, 2).map((rec, i) => (
                <div key={i} className="p-3 bg-gray-700 rounded-lg">
                  <h4 className="font-semibold text-purple-300">{rec.title}</h4>
                  <p className="text-gray-300 text-sm">{rec.description}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-300">
              Based on your data, increasing focused study sessions by <b>30 mins/day</b> 
              and sleeping before <b>11 PM</b> could raise predicted scores by <b>+12%</b>.
            </p>
          )}
        </div>
      </div>

      {/* Study Techniques */}
      {techniques.length > 0 && (
        <div className="mt-6 bg-gray-800 p-6 rounded-2xl border border-purple-500">
          <h3 className="text-xl font-semibold mb-4 text-purple-400">Recommended Study Techniques</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {techniques.map((tech, i) => (
              <div key={i} className="p-4 bg-gray-700 rounded-lg">
                <h4 className="font-semibold text-purple-300 mb-2">{tech.name}</h4>
                <p className="text-gray-300 text-sm mb-2">{tech.description}</p>
                <div className="text-xs text-gray-400">
                  Effectiveness: {tech.effectiveness}%
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Simulation Section */}
      <div className="mt-6 bg-gray-800 p-6 rounded-2xl border border-purple-500">
        <h3 className="text-xl font-semibold mb-4 text-purple-400">Simulate Different Scenarios</h3>
        <button
          onClick={handleSimulate}
          disabled={simulating}
          className="px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-white disabled:opacity-50"
        >
          {simulating ? "Simulating..." : "Simulate: 5 hours study, 4 breaks, 9 hours sleep"}
        </button>
        {simulationResult && (
          <div className="mt-4 p-4 bg-gray-700 rounded-lg text-left">
            <h4 className="font-semibold text-purple-300 mb-2">Simulation Results</h4>
            <p className="text-gray-300">
              Baseline Performance: {simulationResult.baselinePerformance}%
            </p>
            <p className="text-gray-300">
              Predicted Score: {simulationResult.predictedScore}%
            </p>
            <p className="text-green-300 font-semibold">
              Improvement: +{simulationResult.improvement}%
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
