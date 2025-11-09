import { useState, useEffect, useRef } from "react";
import { studySessionsAPI } from "../utils/api";

export default function StudyWithMe() {
  const [seconds, setSeconds] = useState(25 * 60); // default 25 min
  const [isRunning, setIsRunning] = useState(false);
  const [infinity, setInfinity] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const [startTime, setStartTime] = useState(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        if (!infinity && seconds <= 0) {
          handleStop();
        } else {
          setSeconds((s) => (infinity ? s + 1 : s - 1));
        }
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, seconds, infinity]);

  const createSession = async () => {
    try {
      const session = await studySessionsAPI.create({
        type: infinity ? 'infinity' : 'pomodoro',
        duration: infinity ? 0 : 25 * 60
      });
      setSessionId(session._id);
      setStartTime(new Date());
      return session._id;
    } catch (error) {
      console.error('Failed to create session:', error);
      return null;
    }
  };

  const updateSession = async (duration, completed = false) => {
    if (!sessionId) return;
    
    try {
      await studySessionsAPI.update(sessionId, {
        duration,
        completed
      });
    } catch (error) {
      console.error('Failed to update session:', error);
    }
  };

  const handleStart = async () => {
    if (!sessionId) {
      const id = await createSession();
      if (!id) return;
    }
    setIsRunning(true);
  };

  const handleStop = async () => {
    setIsRunning(false);
    if (sessionId && startTime) {
      const duration = infinity 
        ? seconds 
        : (25 * 60) - seconds;
      await updateSession(duration, true);
      setSessionId(null);
      setStartTime(null);
    }
  };

  const handleReset = () => {
    setIsRunning(false);
    if (sessionId) {
      updateSession(infinity ? seconds : (25 * 60) - seconds, false);
      setSessionId(null);
      setStartTime(null);
    }
    setSeconds(infinity ? 0 : 25 * 60);
  };

  const handleToggleInfinity = () => {
    if (isRunning) {
      setIsRunning(false);
    }
    setInfinity(!infinity);
    setSeconds(0);
    setSessionId(null);
    setStartTime(null);
  };

  const formatTime = (s) => {
    if (infinity) {
      const hrs = Math.floor(s / 3600);
      const mins = Math.floor((s % 3600) / 60);
      const secs = s % 60;
      return `${hrs}:${("0" + mins).slice(-2)}:${("0" + secs).slice(-2)}`;
    } else {
      return `${Math.floor(s / 60)}:${("0" + (s % 60)).slice(-2)}`;
    }
  };

  // Save progress periodically
  useEffect(() => {
    if (isRunning && sessionId) {
      const saveInterval = setInterval(() => {
        const duration = infinity 
          ? seconds 
          : (25 * 60) - seconds;
        updateSession(duration, false);
      }, 30000); // Save every 30 seconds

      return () => clearInterval(saveInterval);
    }
  }, [isRunning, sessionId, seconds, infinity]);

  return (
    <div className="p-8 bg-gradient-to-br from-purple-800 to-gray-900 rounded-3xl border border-purple-500 shadow-lg text-center">
      <h2 className="text-3xl font-bold text-purple-300 mb-4">Study With Me</h2>
      <h3 className="text-6xl font-bold mb-6">{formatTime(seconds)}</h3>
      <div className="flex justify-center gap-4 mb-4">
        <button
          onClick={isRunning ? handleStop : handleStart}
          className="px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg text-white"
        >
          {isRunning ? "Pause" : "Start"}
        </button>
        <button
          onClick={handleReset}
          className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg text-white"
        >
          Reset
        </button>
      </div>
      <button
        onClick={handleToggleInfinity}
        className="mt-2 px-6 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white"
      >
        {infinity ? "Disable Infinity Mode" : "Enable Infinity Mode"}
      </button>
      {sessionId && (
        <p className="mt-4 text-sm text-gray-400">Session active</p>
      )}
    </div>
  );
}
