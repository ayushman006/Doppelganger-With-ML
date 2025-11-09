# 🚀 Quick Start Guide - Run Both Frontend & Backend

## Prerequisites

- ✅ Node.js installed
- ✅ MongoDB running
- ✅ Backend dependencies installed (`cd backend && npm install`)
- ✅ Frontend dependencies installed (`npm install`)

## Quick Start (2 Terminals)

### Terminal 1: Backend

```bash
cd backend
npm run dev
```

**Wait for:** `Server is running on port 5000`

### Terminal 2: Frontend

```bash
# Make sure you're in root directory (not backend)
npm run dev
```

**Wait for:** `Local: http://localhost:5173/`

## Open Browser

Go to: **http://localhost:5173**

## First Time Setup

1. **Register a new account:**
   - Email: `test@example.com`
   - Password: `password123`
   - Nickname: `My AI Twin`
   - Select avatar color

2. **You're in!** Start using the app.

## Troubleshooting

**Backend not starting?**
- Check MongoDB is running
- Check `backend/.env` file exists
- Check port 5000 is available

**Frontend not starting?**
- Check port 5173 is available
- Run `npm install` again

**Can't connect?**
- Make sure both servers are running
- Check browser console for errors
- Verify backend health: `http://localhost:5000/api/health`

---

**That's it! You're ready to go! 🎉**

