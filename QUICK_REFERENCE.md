# 🚀 Quick Reference Guide

## Installation Summary ✅

Your terminal has been configured with:

### Tools Installed
- ✅ **oh my zsh** - Beautiful terminal with themes and plugins
- ✅ **Powerlevel10k** - Modern prompt with icons and colors
- ✅ **zsh-syntax-highlighting** - Syntax highlighting in terminal
- ✅ **zsh-autosuggestions** - Command suggestions as you type
- ✅ **GitHub CLI (gh)** - GitHub commands in terminal
- ✅ **Node.js 26.15.0** - JavaScript runtime
- ✅ **npm 11.21.3** - Package manager
- ✅ **bat** - Better `cat` with colors
- ✅ **eza** - Better `ls` with colors
- ✅ **fzf** - Fuzzy finder
- ✅ **ripgrep** - Ultra-fast grep

### Your .zshrc is configured with:
- Powerlevel10k theme
- Auto-suggestions and syntax highlighting
- Useful aliases (ls → eza, cat → bat, grep → rg)
- Homebrew environment

---

## Project Structure

```
/Users/luantafarel/dev/whatsappBot/
├── server/              ← Backend (Node.js + Express)
├── client/              ← Frontend (React + Vite)
├── docs/                ← Documentation
├── config/              ← Configuration files
├── README.md            ← Full documentation
├── PROJECT_OVERVIEW.md  ← Detailed overview
└── start.sh             ← Quick start script
```

---

## ⚡ Quick Start Commands

### First Time Setup

```bash
cd /Users/luantafarel/dev/whatsappBot

# Option 1: Use script
bash start.sh

# Option 2: Manual setup
cd server && npm install
cd ../client && npm install
```

### Start Development Servers

**Terminal 1 - Backend**
```bash
eval "$(/opt/homebrew/bin/brew shellenv)"
cd /Users/luantafarel/dev/whatsappBot/server
npm run dev
```

**Terminal 2 - Frontend**
```bash
eval "$(/opt/homebrew/bin/brew shellenv)"
cd /Users/luantafarel/dev/whatsappBot/client
npm run dev
```

**Then open**: http://localhost:3000

---

## 🔑 WhatsApp Configuration

### Required Steps

1. **Get WhatsApp API Credentials**
   - Visit: https://developers.facebook.com
   - Create Meta App
   - Get: Phone Number ID, Business Account ID, Access Token

2. **Update Configuration**
   ```bash
   # Edit this file:
   server/.env
   
   # Add your credentials:
   WHATSAPP_PHONE_NUMBER_ID=your_id
   WHATSAPP_BUSINESS_ACCOUNT_ID=your_id
   WHATSAPP_ACCESS_TOKEN=your_token
   ```

3. **Full Guide**: See `docs/WHATSAPP_SETUP.md`

---

## 🌐 Application URLs

| Service | URL | Port |
|---------|-----|------|
| **Frontend** | http://localhost:3000 | 3000 |
| **Backend** | http://localhost:5000 | 5000 |
| **WebSocket** | ws://localhost:5000 | 5000 |

---

## 📋 Available Routes

### Frontend Pages
- `/` - Dashboard (home)
- `/bots` - All bots list
- `/bot/new` - Create new bot
- `/bot/:botId/edit` - Edit bot
- `/settings` - Settings & documentation

### Backend API
- `GET /api/health` - Server status
- `GET /api/bots` - Get all bots
- `POST /api/bots` - Create bot
- `PUT /api/bots/:botId` - Update bot
- `DELETE /api/bots/:botId` - Delete bot
- `POST /api/bots/:botId/activate` - Activate bot
- `POST /api/bots/:botId/deactivate` - Deactivate bot
- `POST /api/bots/:botId/responses` - Add response
- `PUT /api/bots/:botId/responses/:responseId` - Update response
- `DELETE /api/bots/:botId/responses/:responseId` - Delete response

---

## 📚 Key Files to Know

### Backend
- `server/index.js` - Main server, all API endpoints
- `server/.env` - Configuration (create from .env.example)
- `server/package.json` - Dependencies

### Frontend
- `client/src/App.jsx` - Main app routing
- `client/src/pages/` - Page components
- `client/src/components/` - Reusable components
- `client/src/store/botStore.js` - State management (Zustand)
- `client/src/styles/` - CSS files for each page

### Documentation
- `README.md` - Main documentation
- `PROJECT_OVERVIEW.md` - Detailed overview
- `docs/WHATSAPP_SETUP.md` - WhatsApp API setup

---

## 🎨 Terminal Customization

Your terminal is now beautiful! Commands work:

```bash
# These are aliased:
ls              # → eza -la (colorful file list)
cat file.txt    # → bat file.txt (syntax highlighted)
grep pattern    # → rg pattern (ultra-fast search)

# Press Ctrl+R for fuzzy history search
# Type to search your command history
```

---

## 🔄 Development Workflow

### 1. Create a Bot
- Go to http://localhost:3000
- Click "Create New Bot"
- Fill in bot details
- Save

### 2. Add Response Handlers
- Click "Edit" on bot
- In "Response Handlers" section
- Add trigger keywords and responses

### 3. Activate Bot
- Go to bot list
- Click "Activate"
- Bot is now active

### 4. Test
- Monitor network tab (DevTools)
- Check server logs
- Verify WebSocket connection

---

## 🚀 Next Steps

### Immediate
1. ✅ Terminal configured
2. ✅ Project created
3. ⏭ Configure WhatsApp API credentials
4. ⏭ Start the servers
5. ⏭ Create your first bot

### This Week
- [ ] Create multiple test bots
- [ ] Test response handlers
- [ ] Read WhatsApp API documentation
- [ ] Set up webhook (use ngrok for local testing)

### This Month
- [ ] Connect to database
- [ ] Add authentication
- [ ] Implement analytics
- [ ] Deploy to production

---

## 🐛 Troubleshooting

### "Port already in use"
```bash
# Find process on port 5000
lsof -i :5000

# Kill process
kill -9 <PID>
```

### "Cannot connect to server"
```bash
# Make sure server is running
# Check server/.env CLIENT_URL is correct
# Try: curl http://localhost:5000/api/health
```

### "npm command not found"
```bash
# Add Homebrew to PATH
eval "$(/opt/homebrew/bin/brew shellenv)"

# Then try npm
npm --version
```

### "Node not found"
```bash
# Check installation
node --version

# If not found, install:
brew install node
```

---

## 📖 Documentation Files

| File | Purpose |
|------|---------|
| `README.md` | Complete project documentation |
| `PROJECT_OVERVIEW.md` | Detailed architecture and structure |
| `docs/WHATSAPP_SETUP.md` | Step-by-step WhatsApp API setup |
| `server/.env.example` | Environment variables template |

---

## 💾 Technology Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| **Frontend** | React + Vite | Modern, fast, great DX |
| **State** | Zustand | Lightweight state management |
| **HTTP** | Axios | Promise-based HTTP client |
| **Real-time** | Socket.IO | Real-time WebSocket communication |
| **Backend** | Express.js | Minimal, flexible web framework |
| **API Format** | REST + WebSocket | Industry standard |

---

## 🎯 Pro Tips

1. **Hot Reload**: Both frontend and backend watch files automatically
2. **WebSocket**: Real-time updates work without page refresh
3. **State Management**: All app state in Zustand store
4. **Responsive Design**: UI works on mobile and desktop
5. **API First**: Frontend calls backend via REST + WebSocket
6. **In-Memory**: Currently stores data in memory (can add database)

---

## 📞 Getting Help

### Resources
- Frontend: [React Docs](https://react.dev)
- Backend: [Express Docs](https://expressjs.com)
- WhatsApp: [Meta Developer Docs](https://developers.facebook.com/docs/whatsapp)
- State: [Zustand Docs](https://github.com/pmndrs/zustand)

### Next Steps
1. Read `docs/WHATSAPP_SETUP.md` for API setup
2. Refer to `PROJECT_OVERVIEW.md` for architecture
3. Check `README.md` for full documentation
4. Review code comments in source files

---

## 🎉 You're All Set!

Your development environment is ready:
- ✅ Beautiful terminal with oh my zsh
- ✅ All tools installed (Node, npm, gh, etc.)
- ✅ WhatsApp Bot Builder project created
- ✅ React frontend ready
- ✅ Express backend ready
- ✅ WebSocket real-time communication
- ✅ Complete documentation

**Start building! 🚀**

```bash
cd /Users/luantafarel/dev/whatsappBot
npm run server  # Terminal 1
npm run client  # Terminal 2 (new terminal)
```

Then open: http://localhost:3000

---

**Happy bot building! 🤖**
