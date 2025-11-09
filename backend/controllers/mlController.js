import axios from 'axios';
import Activity from '../models/Activity.js';
import DoppelgangerAnalysis from '../models/DoppelgangerAnalysis.js';

const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://localhost:5001';

// Get ML recommendations
export const getMLRecommendations = async (req, res) => {
  try {
    // Get user's current data
    const activities = await Activity.find({ userId: req.userId })
      .sort({ date: -1 })
      .limit(30);

    const latestActivity = activities[0] || {};
    const avgStudyHours = activities.length > 0
      ? activities.reduce((sum, a) => sum + (a.studyHours || 0), 0) / activities.length
      : 3;
    const avgBreaks = activities.length > 0
      ? activities.reduce((sum, a) => sum + (a.breaks || 0), 0) / activities.length
      : 2;
    const avgSleep = activities.length > 0
      ? activities.reduce((sum, a) => sum + (a.sleepHours || 8), 0) / activities.length
      : 8;
    const avgScore = activities.length > 0
      ? activities.filter(a => a.score > 0).reduce((sum, a) => sum + (a.score || 0), 0) / activities.filter(a => a.score > 0).length
      : 70;

    try {
      const response = await axios.post(`${ML_SERVICE_URL}/recommendations`, {
        study_hours: avgStudyHours,
        breaks: avgBreaks,
        sleep_hours: avgSleep,
        current_score: avgScore
      });

      res.json({
        success: true,
        recommendations: response.data.recommendations,
        current_state: {
          study_hours: avgStudyHours,
          breaks: avgBreaks,
          sleep_hours: avgSleep,
          current_score: avgScore
        }
      });
    } catch (mlError) {
      console.error('ML Service Error:', mlError);
      res.status(500).json({
        success: false,
        message: 'ML service unavailable',
        error: mlError.message
      });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Train ML with user data
export const trainML = async (req, res) => {
  try {
    const { historical_data } = req.body;

    // If no data provided, get from database
    let trainingData = historical_data;
    if (!trainingData || trainingData.length === 0) {
      const activities = await Activity.find({ userId: req.userId })
        .sort({ date: -1 })
        .limit(100);

      trainingData = activities.map(a => ({
        study_hours: a.studyHours || 0,
        breaks: a.breaks || 0,
        sleep_hours: a.sleepHours || 8,
        tasks_completed: a.tasksCompleted || 0,
        score: a.score || 0
      }));
    }

    try {
      const response = await axios.post(`${ML_SERVICE_URL}/analyze`, {
        historical_data: trainingData
      });

      res.json({
        success: true,
        message: 'ML model trained successfully',
        analysis: response.data.analysis,
        data_points: trainingData.length
      });
    } catch (mlError) {
      console.error('ML Training Error:', mlError);
      res.status(500).json({
        success: false,
        message: 'ML training failed',
        error: mlError.message
      });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Simulate scenario with ML
export const simulateWithML = async (req, res) => {
  try {
    const { study_hours, breaks, sleep_hours, tasks_completed, baseline_score } = req.body;

    // Get baseline if not provided
    let baseline = baseline_score;
    if (!baseline) {
      const latestAnalysis = await DoppelgangerAnalysis.findOne({ userId: req.userId })
        .sort({ createdAt: -1 });
      baseline = latestAnalysis?.pastPerformance || 70;
    }

    try {
      const response = await axios.post(`${ML_SERVICE_URL}/simulate`, {
        study_hours: study_hours || 3,
        breaks: breaks || 2,
        sleep_hours: sleep_hours || 8,
        tasks_completed: tasks_completed || 0,
        baseline_score: baseline
      });

      res.json({
        success: true,
        simulation: response.data.simulation
      });
    } catch (mlError) {
      console.error('ML Simulation Error:', mlError);
      res.status(500).json({
        success: false,
        message: 'ML simulation failed',
        error: mlError.message
      });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Learn from actual result
export const learnFromResult = async (req, res) => {
  try {
    const { scenario, actual_result } = req.body;

    try {
      await axios.post(`${ML_SERVICE_URL}/learn`, {
        scenario: {
          study_hours: scenario.study_hours,
          breaks: scenario.breaks,
          sleep_hours: scenario.sleep_hours,
          baseline_score: scenario.baseline_score,
          rl_action: scenario.rl_action
        },
        actual_result: {
          study_hours: actual_result.study_hours,
          breaks: actual_result.breaks,
          sleep_hours: actual_result.sleep_hours,
          score: actual_result.score
        }
      });

      res.json({
        success: true,
        message: 'ML model updated with new data'
      });
    } catch (mlError) {
      console.error('ML Learning Error:', mlError);
      res.status(500).json({
        success: false,
        message: 'ML learning failed',
        error: mlError.message
      });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Generate schedule with ML
export const generateMLSchedule = async (req, res) => {
  try {
    const { tasks, priorities } = req.body;

    try {
      const response = await axios.post(`${ML_SERVICE_URL}/generate-schedule`, {
        tasks: tasks || [],
        priorities: priorities || null
      });

      res.json({
        success: true,
        schedule: response.data.schedule
      });
    } catch (mlError) {
      console.error('ML Schedule Generation Error:', mlError);
      res.status(500).json({
        success: false,
        message: 'ML schedule generation failed',
        error: mlError.message
      });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get ML analysis
export const getMLAnalysis = async (req, res) => {
  try {
    const activities = await Activity.find({ userId: req.userId })
      .sort({ date: -1 })
      .limit(30);

    const historical_data = activities.map(a => ({
      study_hours: a.studyHours || 0,
      breaks: a.breaks || 0,
      sleep_hours: a.sleepHours || 8,
      tasks_completed: a.tasksCompleted || 0,
      score: a.score || 0
    }));

    try {
      const response = await axios.post(`${ML_SERVICE_URL}/analyze`, {
        historical_data
      });

      res.json({
        success: true,
        analysis: response.data.analysis
      });
    } catch (mlError) {
      console.error('ML Analysis Error:', mlError);
      res.status(500).json({
        success: false,
        message: 'ML analysis failed',
        error: mlError.message
      });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

