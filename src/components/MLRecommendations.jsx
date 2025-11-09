import { useState, useEffect } from "react";
import { mlAPI } from "../utils/api";
import { Sparkles, TrendingUp, Target, Lightbulb } from "lucide-react";

export default function MLRecommendations() {
  const [recommendations, setRecommendations] = useState(null);
  const [currentState, setCurrentState] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    loadRecommendations();
  }, []);

  const loadRecommendations = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await mlAPI.getRecommendations();
      setRecommendations(data.recommendations);
      setCurrentState(data.current_state);
    } catch (err) {
      setError("Failed to load ML recommendations. Make sure ML service is running.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8 bg-gradient-to-br from-purple-800 via-gray-900 to-black rounded-3xl shadow-xl text-center border border-purple-600">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
        <p className="text-gray-300">Loading ML recommendations...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 bg-gradient-to-br from-purple-800 via-gray-900 to-black rounded-3xl shadow-xl text-center border border-purple-600">
        <div className="bg-red-500/20 border border-red-500 text-red-300 px-4 py-3 rounded-lg mb-4">
          {error}
        </div>
        <button
          onClick={loadRecommendations}
          className="px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-white"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="p-8 bg-gradient-to-br from-purple-800 via-gray-900 to-black rounded-3xl shadow-xl border border-purple-600">
      <div className="flex items-center gap-3 mb-6">
        <Sparkles className="text-purple-300" size={32} />
        <h2 className="text-4xl font-bold text-purple-300">AI-Powered Recommendations</h2>
      </div>

      {/* Current State */}
      {currentState && (
        <div className="mb-6 p-4 bg-gray-800 rounded-lg border border-purple-500">
          <h3 className="text-xl font-semibold mb-3 text-purple-400">Your Current State</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <div className="text-gray-400 text-sm">Study Hours</div>
              <div className="text-2xl font-bold text-purple-300">{currentState.study_hours.toFixed(1)}h</div>
            </div>
            <div>
              <div className="text-gray-400 text-sm">Breaks</div>
              <div className="text-2xl font-bold text-purple-300">{currentState.breaks}</div>
            </div>
            <div>
              <div className="text-gray-400 text-sm">Sleep Hours</div>
              <div className="text-2xl font-bold text-purple-300">{currentState.sleep_hours.toFixed(1)}h</div>
            </div>
            <div>
              <div className="text-gray-400 text-sm">Current Score</div>
              <div className="text-2xl font-bold text-purple-300">{currentState.current_score.toFixed(1)}%</div>
            </div>
          </div>
        </div>
      )}

      {/* RL Recommendation */}
      {recommendations?.rl_recommendation && (
        <div className="mb-6 p-6 bg-gradient-to-r from-purple-600/20 to-indigo-600/20 rounded-lg border border-purple-500">
          <div className="flex items-center gap-3 mb-3">
            <Target className="text-purple-300" size={24} />
            <h3 className="text-xl font-semibold text-purple-300">Reinforcement Learning Recommendation</h3>
          </div>
          <div className="bg-gray-800 p-4 rounded-lg">
            <h4 className="font-semibold text-white mb-2">{recommendations.rl_recommendation.recommendation.action}</h4>
            <p className="text-gray-300 mb-2">{recommendations.rl_recommendation.recommendation.reason}</p>
            <div className="flex items-center gap-2 text-green-300">
              <TrendingUp size={16} />
              <span>Expected Improvement: +{recommendations.rl_recommendation.recommendation.expected_improvement}%</span>
            </div>
            <div className="mt-2 text-sm text-gray-400">
              Confidence: {(recommendations.rl_recommendation.confidence * 100).toFixed(0)}%
            </div>
          </div>
        </div>
      )}

      {/* Activity Recommendations */}
      {recommendations?.activities && recommendations.activities.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-4">
            <Lightbulb className="text-purple-300" size={24} />
            <h3 className="text-2xl font-semibold text-purple-300">Recommended Activities</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recommendations.activities.map((activity, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border ${
                  activity.priority === 'high'
                    ? 'bg-red-500/20 border-red-500'
                    : 'bg-gray-800 border-purple-500'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-white">{activity.name}</h4>
                  <span className={`text-xs px-2 py-1 rounded ${
                    activity.priority === 'high'
                      ? 'bg-red-500 text-white'
                      : 'bg-purple-500 text-white'
                  }`}>
                    {activity.priority}
                  </span>
                </div>
                <p className="text-gray-300 text-sm mb-2">{activity.description}</p>
                <div className="text-xs text-gray-400">
                  Duration: {activity.duration} min | Break: {activity.break} min
                </div>
                <div className="mt-2 text-xs text-purple-300">{activity.reason}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Study Techniques */}
      {recommendations?.techniques && recommendations.techniques.length > 0 && (
        <div>
          <h3 className="text-2xl font-semibold mb-4 text-purple-300">Recommended Study Techniques</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recommendations.techniques.map((technique, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border ${
                  technique.recommended
                    ? 'bg-green-500/20 border-green-500'
                    : 'bg-gray-800 border-purple-500'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-white">{technique.name}</h4>
                  {technique.recommended && (
                    <span className="text-xs bg-green-500 text-white px-2 py-1 rounded">Recommended</span>
                  )}
                </div>
                <p className="text-gray-300 text-sm mb-2">{technique.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">{technique.category}</span>
                  <span className="text-xs text-purple-300">Effectiveness: {technique.effectiveness}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-6 flex justify-end">
        <button
          onClick={loadRecommendations}
          className="px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-white"
        >
          Refresh Recommendations
        </button>
      </div>
    </div>
  );
}

