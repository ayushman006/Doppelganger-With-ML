# Digital Doppelgänger Backend API

Backend server for the Digital Doppelgänger platform built with Node.js, Express.js, and MongoDB.

## Features

- **User Authentication**: Register, login, and avatar management
- **Scheduler**: Task management and schedule generation
- **Study Sessions**: Track Pomodoro and infinity timer sessions
- **Activity Tracking**: Store and analyze study hours, scores, and performance
- **Digital Doppelgänger**: AI-powered analysis and recommendations
- **AI Chatbot**: Study assistant with technique recommendations (optional OpenAI integration)

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance like MongoDB Atlas)
- npm or yarn

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```bash
cp .env.example .env
```

4. Update the `.env` file with your configuration:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/doppelganger
JWT_SECRET=your_jwt_secret_key_here_change_in_production
NODE_ENV=development

# Optional: For AI Chatbot (OpenAI API)
OPENAI_API_KEY=your_openai_api_key_here
```

## Running the Server

### Development Mode (with auto-reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

The server will start on `http://localhost:5000` (or the PORT specified in your `.env` file).

## API Endpoints

### Authentication (`/api/auth`)

- `POST /api/auth/register` - Register a new user
  ```json
  {
    "email": "user@example.com",
    "password": "password123",
    "avatar": {
      "color": "#8b5cf6",
      "nickname": "Student"
    }
  }
  ```

- `POST /api/auth/login` - Login user
  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```

- `GET /api/auth/profile` - Get user profile (requires authentication)
- `PUT /api/auth/avatar` - Update avatar (requires authentication)
  ```json
  {
    "color": "#8b5cf6",
    "nickname": "My Avatar"
  }
  ```

### Tasks (`/api/tasks`)

All task endpoints require authentication.

- `GET /api/tasks` - Get all tasks for the user
- `POST /api/tasks` - Create a new task
  ```json
  {
    "name": "Study Math",
    "startTime": "09:00",
    "endTime": "10:00",
    "priority": "high"
  }
  ```
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task
- `PATCH /api/tasks/:id/time` - Update time spent on a task
  ```json
  {
    "timeSpent": 3600
  }
  ```

### Schedules (`/api/schedules`)

All schedule endpoints require authentication.

- `GET /api/schedules` - Get all schedules
- `POST /api/schedules` - Create a new schedule
- `POST /api/schedules/generate` - Generate a schedule based on tasks
  ```json
  {
    "tasks": ["Math", "Science", "English"],
    "priorities": ["high", "medium", "low"]
  }
  ```
- `GET /api/schedules/:id` - Get a specific schedule
- `PUT /api/schedules/:id` - Update a schedule
- `DELETE /api/schedules/:id` - Delete a schedule

### Study Sessions (`/api/study-sessions`)

All study session endpoints require authentication.

- `GET /api/study-sessions` - Get all study sessions
- `GET /api/study-sessions/stats` - Get study session statistics
- `POST /api/study-sessions` - Create a new study session
  ```json
  {
    "type": "pomodoro",
    "duration": 1500
  }
  ```
- `PUT /api/study-sessions/:id` - Update a study session

### Activities (`/api/activities`)

All activity endpoints require authentication.

- `GET /api/activities` - Get all activities
- `GET /api/activities/stats` - Get activity statistics
- `POST /api/activities` - Create a new activity
  ```json
  {
    "date": "2025-01-15",
    "studyHours": 4,
    "score": 85,
    "breaks": 3,
    "sleepHours": 8,
    "tasksCompleted": 5
  }
  ```
- `PUT /api/activities/:id` - Update an activity
- `DELETE /api/activities/:id` - Delete an activity

### Digital Doppelgänger (`/api/doppelganger`)

All doppelgänger endpoints require authentication.

- `GET /api/doppelganger` - Get all analyses
- `GET /api/doppelganger/latest` - Get the latest analysis
- `POST /api/doppelganger` - Create a new analysis
  ```json
  {
    "studyHours": 4,
    "breaks": 3,
    "sleepHours": 8,
    "pastPerformance": 75
  }
  ```
- `POST /api/doppelganger/simulate` - Simulate a scenario
  ```json
  {
    "studyHours": 5,
    "breaks": 4,
    "sleepHours": 9
  }
  ```

### Chat (`/api/chat`)

All chat endpoints require authentication.

- `GET /api/chat` - Get chat history
- `POST /api/chat/message` - Send a message to the AI chatbot
  ```json
  {
    "message": "What is the best study technique?"
  }
  ```
- `DELETE /api/chat` - Clear chat history

## Authentication

Most endpoints require authentication. Include the JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## Database Models

- **User**: User accounts with avatar information
- **Task**: Individual tasks with time tracking
- **Schedule**: Complete schedules with multiple tasks
- **StudySession**: Pomodoro and infinity timer sessions
- **Activity**: Daily activity records with scores
- **DoppelgangerAnalysis**: AI analysis and recommendations
- **Chat**: Chat history with AI assistant

## Error Handling

The API returns standard HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Internal Server Error

Error responses follow this format:
```json
{
  "message": "Error description"
}
```

## Development

### Project Structure

```
backend/
├── config/
│   └── database.js          # MongoDB connection
├── controllers/             # Route controllers
│   ├── authController.js
│   ├── taskController.js
│   ├── scheduleController.js
│   ├── studySessionController.js
│   ├── activityController.js
│   ├── doppelgangerController.js
│   └── chatController.js
├── middleware/
│   └── auth.js              # Authentication middleware
├── models/                  # MongoDB models
│   ├── User.js
│   ├── Task.js
│   ├── Schedule.js
│   ├── StudySession.js
│   ├── Activity.js
│   ├── DoppelgangerAnalysis.js
│   └── Chat.js
├── routes/                  # API routes
│   ├── authRoutes.js
│   ├── taskRoutes.js
│   ├── scheduleRoutes.js
│   ├── studySessionRoutes.js
│   ├── activityRoutes.js
│   ├── doppelgangerRoutes.js
│   └── chatRoutes.js
├── server.js                # Express server setup
├── package.json
└── .env                     # Environment variables
```

## Notes

- The AI chatbot works without OpenAI API key but provides basic responses. For enhanced AI responses, add your OpenAI API key to the `.env` file.
- All timestamps are stored in UTC. Convert to local time in the frontend.
- JWT tokens expire after 30 days. Users need to log in again after expiration.

## License

ISC

