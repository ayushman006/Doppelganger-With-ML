# 🚀 Run All Services - Complete Guide

## Quick Start (4 Terminals)

### Terminal 1: MongoDB
```bash
# Make sure MongoDB is running
# Windows: net start MongoDB
# Mac/Linux: sudo systemctl start mongod
```

### Terminal 2: ML Service
```bash
cd ml_service
pip install -r requirements.txt
python ml_api.py
```
**Expected:** `Running on http://0.0.0.0:5001`

### Terminal 3: Backend
```bash
cd backend
npm install  # If not done
npm run dev
```
**Expected:** `Server is running on port 5000`

### Terminal 4: Frontend
```bash
# In root directory
npm install  # If not done
npm run dev
```
**Expected:** `Local: http://localhost:5173/`

## Configuration

### Backend .env
Create `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/doppelganger
JWT_SECRET=your_secret_key_here
NODE_ENV=development
ML_SERVICE_URL=http://localhost:5001
```

## Verification

1. **ML Service:** `http://localhost:5001/health`
2. **Backend:** `http://localhost:5000/api/health`
3. **Frontend:** `http://localhost:5173`

## Features Available

✅ **ML Recommendations** - AI-powered recommendations
✅ **ML Training** - Train ML with your data
✅ **Doppelgänger** - ML-powered analysis
✅ **Scheduler** - Task management
✅ **Study With Me** - Timer sessions
✅ **Previous Activity** - Activity history

## Troubleshooting

**ML Service not starting?**
- Check Python installed
- Check dependencies: `pip install -r requirements.txt`
- Check port 5001 available

**Backend not starting?**
- Check MongoDB running
- Check `.env` file exists
- Check port 5000 available

**Frontend not starting?**
- Check Node.js installed
- Check dependencies: `npm install`
- Check port 5173 available

**Can't connect?**
- Make sure all services running
- Check browser console for errors
- Verify all URLs correct

---

**🎉 Everything is ready! Open http://localhost:5173 to start!**

