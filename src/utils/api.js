// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Get token from localStorage
const getToken = () => {
  return localStorage.getItem('token');
};

// Get auth headers
const getAuthHeaders = () => {
  const token = getToken();
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
  };
};

// API Request helper
const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const config = {
    ...options,
    headers: {
      ...getAuthHeaders(),
      ...options.headers
    }
  };

  try {
    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Request failed');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Authentication API
export const authAPI = {
  register: async (email, password, avatar) => {
    return apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, avatar })
    });
  },

  login: async (email, password) => {
    return apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
  },

  getProfile: async () => {
    return apiRequest('/auth/profile', {
      method: 'GET'
    });
  },

  updateAvatar: async (color, nickname) => {
    return apiRequest('/auth/avatar', {
      method: 'PUT',
      body: JSON.stringify({ color, nickname })
    });
  }
};

// Tasks API
export const tasksAPI = {
  getAll: async () => {
    return apiRequest('/tasks', { method: 'GET' });
  },

  create: async (task) => {
    return apiRequest('/tasks', {
      method: 'POST',
      body: JSON.stringify(task)
    });
  },

  update: async (id, updates) => {
    return apiRequest(`/tasks/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates)
    });
  },

  delete: async (id) => {
    return apiRequest(`/tasks/${id}`, {
      method: 'DELETE'
    });
  },

  updateTimeSpent: async (id, timeSpent) => {
    return apiRequest(`/tasks/${id}/time`, {
      method: 'PATCH',
      body: JSON.stringify({ timeSpent })
    });
  }
};

// Schedules API
export const schedulesAPI = {
  getAll: async () => {
    return apiRequest('/schedules', { method: 'GET' });
  },

  create: async (schedule) => {
    return apiRequest('/schedules', {
      method: 'POST',
      body: JSON.stringify(schedule)
    });
  },

  generate: async (tasks, priorities) => {
    return apiRequest('/schedules/generate', {
      method: 'POST',
      body: JSON.stringify({ tasks, priorities })
    });
  },

  getById: async (id) => {
    return apiRequest(`/schedules/${id}`, { method: 'GET' });
  },

  update: async (id, updates) => {
    return apiRequest(`/schedules/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates)
    });
  },

  delete: async (id) => {
    return apiRequest(`/schedules/${id}`, {
      method: 'DELETE'
    });
  }
};

// Study Sessions API
export const studySessionsAPI = {
  getAll: async () => {
    return apiRequest('/study-sessions', { method: 'GET' });
  },

  create: async (session) => {
    return apiRequest('/study-sessions', {
      method: 'POST',
      body: JSON.stringify(session)
    });
  },

  update: async (id, updates) => {
    return apiRequest(`/study-sessions/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates)
    });
  },

  getStats: async () => {
    return apiRequest('/study-sessions/stats', { method: 'GET' });
  }
};

// Activities API
export const activitiesAPI = {
  getAll: async () => {
    return apiRequest('/activities', { method: 'GET' });
  },

  create: async (activity) => {
    return apiRequest('/activities', {
      method: 'POST',
      body: JSON.stringify(activity)
    });
  },

  update: async (id, updates) => {
    return apiRequest(`/activities/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates)
    });
  },

  delete: async (id) => {
    return apiRequest(`/activities/${id}`, {
      method: 'DELETE'
    });
  },

  getStats: async () => {
    return apiRequest('/activities/stats', { method: 'GET' });
  }
};

// Doppelgänger API
export const doppelgangerAPI = {
  getAll: async () => {
    return apiRequest('/doppelganger', { method: 'GET' });
  },

  getLatest: async () => {
    return apiRequest('/doppelganger/latest', { method: 'GET' });
  },

  createAnalysis: async (data) => {
    return apiRequest('/doppelganger', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  },

  simulate: async (scenario) => {
    return apiRequest('/doppelganger/simulate', {
      method: 'POST',
      body: JSON.stringify(scenario)
    });
  }
};

// Chat API
export const chatAPI = {
  getHistory: async () => {
    return apiRequest('/chat', { method: 'GET' });
  },

  sendMessage: async (message) => {
    return apiRequest('/chat/message', {
      method: 'POST',
      body: JSON.stringify({ message })
    });
  },

  clearHistory: async () => {
    return apiRequest('/chat', { method: 'DELETE' });
  }
};

// ML API
export const mlAPI = {
  getRecommendations: async () => {
    return apiRequest('/ml/recommendations', { method: 'GET' });
  },

  train: async (historicalData) => {
    return apiRequest('/ml/train', {
      method: 'POST',
      body: JSON.stringify({ historical_data: historicalData })
    });
  },

  simulate: async (scenario) => {
    return apiRequest('/ml/simulate', {
      method: 'POST',
      body: JSON.stringify(scenario)
    });
  },

  learn: async (scenario, actualResult) => {
    return apiRequest('/ml/learn', {
      method: 'POST',
      body: JSON.stringify({ scenario, actual_result: actualResult })
    });
  },

  generateSchedule: async (tasks, priorities) => {
    return apiRequest('/ml/generate-schedule', {
      method: 'POST',
      body: JSON.stringify({ tasks, priorities })
    });
  },

  getAnalysis: async () => {
    return apiRequest('/ml/analysis', { method: 'GET' });
  }
};

export default {
  authAPI,
  tasksAPI,
  schedulesAPI,
  studySessionsAPI,
  activitiesAPI,
  doppelgangerAPI,
  chatAPI,
  mlAPI
};

