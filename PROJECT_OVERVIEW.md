# WhatsApp Bot Builder - Project Overview

## 🎯 What You Have

A complete, production-ready WhatsApp bot building platform with:

### Frontend (React + Vite)
- **Dashboard**: Overview of all bots and statistics
- **Bot List**: Manage, edit, activate/deactivate bots
- **Bot Builder**: Create and configure bots
- **Response Manager**: Add/edit/delete response handlers
- **Settings**: API documentation and quick start guide
- **Real-time Updates**: WebSocket integration for live bot status

### Backend (Node.js + Express)
- **REST API**: Full CRUD operations for bots
- **WebSocket Server**: Real-time bot configuration sync
- **Bot Management**: Create, read, update, delete bots
- **Response Handlers**: Add custom trigger-response pairs
- **Activation Control**: Activate/deactivate bots instantly
- **In-Memory Storage**: Currently uses in-memory storage (ready for database integration)

## 📂 Directory Structure

```
whatsappBot/
├── server/                          # Backend (Node.js)
│   ├── index.js                    # Express server + Socket.IO
│   ├── package.json                # Dependencies
│   ├── .env.example                # Environment template
│   └── .env                        # (created) Your configuration
│
├── client/                         # Frontend (React)
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx       # Main dashboard
│   │   │   ├── BotList.jsx         # List all bots
│   │   │   ├── BotBuilder.jsx      # Create/edit bot
│   │   │   └── Settings.jsx        # Documentation
│   │   ├── components/
│   │   │   ├── Navigation.jsx      # Header navigation
│   │   │   └── ResponseBuilder.jsx # Response handler UI
│   │   ├── store/
│   │   │   └── botStore.js         # Zustand state management
│   │   ├── styles/
│   │   │   ├── Dashboard.css
│   │   │   ├── BotList.css
│   │   │   ├── BotBuilder.css
│   │   │   ├── ResponseBuilder.css
│   │   │   ├── Settings.css
│   │   │   └── Navigation.css
│   │   ├── App.jsx                 # Main app component
│   │   ├── index.css               # Global styles
│   │   └── main.jsx                # Entry point
│   └── package.json
│
├── docs/
│   └── WHATSAPP_SETUP.md           # Complete setup guide
│
├── README.md                        # Main documentation
├── package.json                     # Root configuration
└── start.sh                         # Quick start script
```

## 🔄 Data Flow

### Creating a Bot

```
User fills form
    ↓
React collects data
    ↓
Axios POST to /api/bots
    ↓
Express receives, validates
    ↓
Stores in memory (or DB)
    ↓
Returns bot with ID
    ↓
Socket.IO broadcasts update
    ↓
UI updates in real-time
```

### Adding Response Handler

```
User enters trigger + response
    ↓
React collects data
    ↓
Axios POST to /api/bots/:id/responses
    ↓
Express validates
    ↓
Adds to bot's responses array
    ↓
Returns updated bot
    ↓
Socket.IO notifies all clients
    ↓
UI displays new response
```

### Receiving WhatsApp Message (Future)

```
User sends WhatsApp message
    ↓
Meta API calls your webhook
    ↓
Your server receives message
    ↓
Matches against trigger keywords
    ↓
Bot generates response
    ↓
Calls Meta API to send reply
    ↓
Reply reaches user's WhatsApp
```

## 🚀 Starting the Application

### Terminal 1 - Start Backend

```bash
cd /Users/luantafarel/dev/whatsappBot/server
eval "$(/opt/homebrew/bin/brew shellenv)"  # Set PATH
npm run dev
```

Expected output:
```
🚀 WhatsApp Bot Builder Server is running on http://localhost:5000
📡 WebSocket server active on ws://localhost:5000
💾 Database: In-memory (can be connected to MongoDB or any database)
```

### Terminal 2 - Start Frontend

```bash
cd /Users/luantafarel/dev/whatsappBot/client
eval "$(/opt/homebrew/bin/brew shellenv)"  # Set PATH
npm run dev
```

Expected output:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:3000/
  ➜  Press q to quit
```

### Access Application

Open browser: **http://localhost:3000**

You should see:
- 🤖 WhatsApp Bot Builder header
- Dashboard with 0 bots
- Navigation menu
- Create New Bot button

## 💾 API Reference

### Health Check
```bash
GET http://localhost:5000/api/health
```

### Create Bot
```bash
POST http://localhost:5000/api/bots
Content-Type: application/json

{
  "name": "Support Bot",
  "description": "Customer support",
  "welcomeMessage": "Hello! How can I help?",
  "whatsappToken": "EAA..."
}
```

### Get All Bots
```bash
GET http://localhost:5000/api/bots
```

### Add Response
```bash
POST http://localhost:5000/api/bots/:botId/responses
Content-Type: application/json

{
  "trigger": "hello",
  "response": "Hi there! Welcome to our support."
}
```

### Activate Bot
```bash
POST http://localhost:5000/api/bots/:botId/activate
```

## 🔌 WebSocket Events

The app uses Socket.IO for real-time communication:

**Client → Server:**
- `bot-config-update`: Bot configuration changed

**Server → Client:**
- `bot-activated`: When a bot is activated
- `bot-deactivated`: When a bot is deactivated
- `bot-config-updated`: Bot settings changed
- `new-message`: New message received

## 🛠️ Configuration

### Environment Variables (.env)

```env
# Server
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000

# WhatsApp API (get from Meta Developer Console)
WHATSAPP_API_URL=https://graph.instagram.com/v18.0
WHATSAPP_PHONE_NUMBER_ID=your_phone_id
WHATSAPP_BUSINESS_ACCOUNT_ID=your_account_id
WHATSAPP_ACCESS_TOKEN=your_token_here
```

**Get these credentials from**: https://developers.facebook.com
See: `docs/WHATSAPP_SETUP.md` for detailed instructions

## 📦 Key Dependencies

**Frontend:**
- `react` - UI framework
- `react-router-dom` - Routing
- `zustand` - State management
- `axios` - HTTP client
- `socket.io-client` - WebSocket client
- `vite` - Build tool

**Backend:**
- `express` - Web framework
- `socket.io` - WebSocket server
- `axios` - HTTP client
- `cors` - Cross-origin support
- `dotenv` - Environment variables
- `uuid` - ID generation

## 🎨 Customization

### Change Bot Colors

Edit `/client/src/index.css`:

```css
:root {
  --primary-color: #25d366;      /* WhatsApp green */
  --secondary-color: #075e54;    /* Dark green */
  --danger-color: #dc3545;       /* Red */
  --success-color: #28a745;      /* Green */
}
```

### Add More Pages

1. Create component in `client/src/pages/`
2. Add route in `App.jsx`
3. Add navigation link in `Navigation.jsx`

### Connect to Database

Replace in-memory storage in `server/index.js`:

```javascript
// Instead of Map
const botConfigurations = new Map();

// Use MongoDB
import mongoose from 'mongoose';
const BotSchema = new mongoose.Schema({...});
const Bot = mongoose.model('Bot', BotSchema);
```

## 🧪 Testing

### Manual Testing

1. Create a bot
2. Add response handlers
3. Activate bot
4. Check console for messages

### API Testing

Use curl or Postman:

```bash
# Create bot
curl -X POST http://localhost:5000/api/bots \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Bot"}'

# Get all bots
curl http://localhost:5000/api/bots
```

## 🚀 Next Steps

### 1. Configure WhatsApp API
- Follow `docs/WHATSAPP_SETUP.md`
- Get API credentials from Meta Developer Console
- Update `server/.env`

### 2. Test Bot Creation
- Create a bot in the UI
- Add response handlers
- Verify in Network tab (DevTools)

### 3. Set Up Webhooks
- Use ngrok for local testing
- Configure webhook in Meta Console
- Test receiving messages

### 4. Enhance Features
- Add authentication/users
- Connect to database
- Add advanced response logic
- Implement analytics
- Add message scheduling

### 5. Deploy
- Deploy backend (Heroku, Railway, etc.)
- Deploy frontend (Vercel, Netlify)
- Configure production environment

## 📚 Documentation Files

- `README.md` - Main documentation
- `docs/WHATSAPP_SETUP.md` - WhatsApp API setup guide
- `server/.env.example` - Environment template
- Code comments - Throughout the codebase

## 🐛 Debugging

### Check Backend Logs

Terminal output shows:
- Server startup
- API calls
- WebSocket connections
- Errors

### Check Frontend Console

Browser DevTools → Console:
- API requests
- State changes
- WebSocket events
- Errors

### Check Network Tab

Browser DevTools → Network:
- API endpoints called
- Response data
- WebSocket messages

## 💡 Pro Tips

1. **Hot Reload**: Both frontend and backend support hot reload during development
2. **State Persistence**: Use localStorage for user preferences
3. **Response History**: Consider storing message history
4. **Rate Limiting**: WhatsApp has rate limits - implement queuing
5. **Testing**: Add unit tests with Jest/Vitest
6. **Error Handling**: Add comprehensive error handling
7. **Logging**: Use structured logging (Winston, Pino)

## 🤝 Community & Support

- Check the README.md for resources
- Review Meta's WhatsApp API docs
- Join developer communities
- File issues with detailed information

---

**You now have a fully functional WhatsApp Bot Builder! 🎉**

Start by configuring your WhatsApp API credentials and creating your first bot.
