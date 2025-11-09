# 🔗 Frontend-Backend Connection Guide

## ✅ What Has Been Connected

### Frontend Components Updated:
1. **Login/Register** - Full authentication with avatar selection
2. **Scheduler** - Task management with API integration
3. **StudyWithMe** - Study session tracking with API
4. **Doppelganger** - AI analysis and recommendations from API
5. **PrevActivity** - Activity history from API
6. **Sidebar** - Shows user info and logout

### API Integration:
- ✅ Authentication API (register, login, profile, avatar)
- ✅ Tasks API (CRUD operations)
- ✅ Study Sessions API (create, update, stats)
- ✅ Activities API (get all, stats)
- ✅ Doppelgänger API (analysis, simulation)
- ✅ JWT token storage and management

## 🚀 How to Run Both Frontend and Backend

### Step 1: Start Backend Server

Open **Terminal 1** (Command Prompt or PowerShell):

```bash
cd backend
npm install  # If not already done
npm run dev
```

**Expected output:**
```
Server is running on port 5000
Environment: development
MongoDB Connected: localhost:27017
```

**Keep this terminal open!**

### Step 2: Start Frontend Server

Open **Terminal 2** (new window):

```bash
# Make sure you're in the root directory (not backend)
npm install  # If not already done
npm run dev
```

**Expected output:**
```
  VITE v7.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Step 3: Open Browser

Open your browser and go to:
```
http://localhost:5173
```

## 🧪 Testing the Connection

### Test 1: Check Backend Health

Open in browser:
```
http://localhost:5000/api/health
```

Should return:
```json
{
  "message": "Digital Doppelgänger API is running!"
}
```

### Test 2: Register a New User

1. Open `http://localhost:5173`
2. You should see the login/register page
3. Click "Don't have an account? Sign up"
4. Fill in:
   - Email: `test@example.com`
   - Password: `password123`
   - Nickname: `My AI Twin`
   - Select a color for avatar
5. Click "Create Account"

**Expected:** You should be logged in and see the main dashboard

### Test 3: Create a Task

1. Click "Scheduler" in the sidebar
2. Enter a task name: `Study Math`
3. Set start time: `09:00`
4. Set end time: `10:00`
5. Select priority: `High`
6. Click "Add"

**Expected:** Task appears in the list

### Test 4: Start Study Session

1. Click "Study With Me" in the sidebar
2. Click "Start"
3. Timer should start counting

**Expected:** Timer runs and session is saved to backend

### Test 5: View Digital Doppelgänger

1. Click "Doppelganger" in the sidebar
2. Should see analysis with graph and recommendations

**Expected:** Graph shows data, recommendations displayed

### Test 6: View Previous Activity

1. Click "Previous Activity" in the sidebar
2. Should see activity statistics and table

**Expected:** Stats displayed, table shows activities

## 🔧 Configuration

### Backend Configuration

Make sure `backend/.env` exists with:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/doppelganger
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

### Frontend Configuration

The frontend uses `http://localhost:5000/api` by default.

To change the API URL, create a `.env` file in the root directory:
```env
VITE_API_URL=http://localhost:5000/api
```

Or update `src/utils/api.js`:
```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

## 🐛 Troubleshooting

### Issue: "Failed to fetch" or CORS errors

**Solution:**
- Make sure backend is running on port 5000
- Check that `backend/.env` has correct `PORT=5000`
- Verify CORS is enabled in backend (it should be by default)

### Issue: "401 Unauthorized" errors

**Solution:**
- Make sure you're logged in
- Check that token is stored in localStorage
- Try logging out and logging back in

### Issue: Frontend can't connect to backend

**Solution:**
1. Check backend is running: `http://localhost:5000/api/health`
2. Check frontend is using correct API URL
3. Check browser console for errors

### Issue: MongoDB connection error

**Solution:**
- Make sure MongoDB is running
- Check `MONGODB_URI` in `backend/.env`
- For MongoDB Atlas, verify connection string

### Issue: Port already in use

**Solution:**
- Backend: Change `PORT=5001` in `backend/.env`
- Frontend: Vite will automatically use next available port

## 📋 File Structure

### New Files Created:

```
src/
├── utils/
│   └── api.js                    # API service utility
├── context/
│   └── AuthContext.jsx           # Authentication context
└── components/
    └── Login.jsx                 # Login/Register component
```

### Updated Files:

```
src/
├── App.jsx                       # Updated with AuthProvider
├── components/
│   ├── Scheduler.jsx             # Updated with API calls
│   ├── StudyWithMe.jsx          # Updated with API calls
│   ├── Doppelganger.jsx         # Updated with API calls
│   ├── PrevActivity.jsx         # Updated with API calls
│   └── Sidebar.jsx              # Updated with user info
└── vite.config.js               # Updated with proxy
```

## 🔐 Authentication Flow

1. **User visits app** → Sees login page
2. **User registers/logs in** → Token stored in localStorage
3. **Token included in API requests** → Backend validates token
4. **User can access protected routes** → All features available
5. **User logs out** → Token removed, redirected to login

## 📊 Data Flow

1. **User action** (e.g., create task)
2. **Frontend component** calls API service
3. **API service** makes HTTP request with token
4. **Backend validates** token and processes request
5. **Backend returns** data
6. **Frontend updates** UI with new data

## ✅ Verification Checklist

- [ ] Backend server running on port 5000
- [ ] Frontend server running on port 5173
- [ ] MongoDB connected
- [ ] Can register new user
- [ ] Can login
- [ ] Can create tasks
- [ ] Can start study sessions
- [ ] Can view doppelgänger analysis
- [ ] Can view previous activities
- [ ] Can logout

## 🎯 Next Steps

1. ✅ Both servers running
2. ✅ Test all features
3. 🔄 Add more features as needed
4. 🔄 Deploy to production (when ready)

---

**🎉 Your frontend and backend are now fully connected!**

