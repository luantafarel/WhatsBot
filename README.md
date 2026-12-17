# 🤖 WhatsApp Bot Builder

A complete platform to create, customize, and manage WhatsApp bots without coding. Build intelligent chat bots with custom responses, trigger keywords, and full WhatsApp integration.

## 🌟 Features

- **Easy Bot Creation**: Create custom WhatsApp bots with an intuitive interface
- **Response Management**: Add unlimited response handlers with trigger keywords
- **Real-time Updates**: WebSocket integration for real-time bot configuration changes
- **Bot Activation**: Easily activate/deactivate bots
- **Local First**: Work locally before deploying to production
- **Full Customization**: Customize welcome messages, responses, and bot behavior

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ (installed via Homebrew)
- npm (comes with Node.js)
- Git

### Installation

1. **Install Dependencies**

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

2. **Create Environment File**

```bash
cd ../server
cp .env.example .env
```

3. **Configure WhatsApp API**

Edit `server/.env` with your WhatsApp API credentials:

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000

WHATSAPP_API_URL=https://graph.instagram.com/v18.0
WHATSAPP_PHONE_NUMBER_ID=your_phone_number_id
WHATSAPP_BUSINESS_ACCOUNT_ID=your_business_account_id
WHATSAPP_ACCESS_TOKEN=your_access_token
```

Get these from [Meta Developer Console](https://developers.facebook.com)

### Running the Application

**Terminal 1 - Start Backend Server**

```bash
cd server
npm run dev
```

The server will start on `http://localhost:5000`

**Terminal 2 - Start Frontend Development Server**

```bash
cd client
npm run dev
```

The client will start on `http://localhost:3000`

## 📋 Project Structure

```
whatsappBot/
├── server/                 # Node.js backend
│   ├── index.js           # Main server file
│   ├── package.json       # Dependencies
│   └── .env.example       # Environment template
├── client/                # React frontend
│   ├── src/
│   │   ├── pages/         # Page components
│   │   ├── components/    # Reusable components
│   │   ├── store/         # State management (Zustand)
│   │   ├── styles/        # Component styles
│   │   └── App.jsx        # Main app component
│   └── package.json       # Dependencies
├── config/                # Configuration files
└── docs/                  # Documentation
```

## 🛠️ API Endpoints

### Bot Management

- **GET** `/api/bots` - Get all bots
- **POST** `/api/bots` - Create new bot
- **GET** `/api/bots/:botId` - Get bot by ID
- **PUT** `/api/bots/:botId` - Update bot
- **DELETE** `/api/bots/:botId` - Delete bot

### Bot Control

- **POST** `/api/bots/:botId/activate` - Activate bot
- **POST** `/api/bots/:botId/deactivate` - Deactivate bot

### Response Handlers

- **POST** `/api/bots/:botId/responses` - Add response handler
- **PUT** `/api/bots/:botId/responses/:responseId` - Update response
- **DELETE** `/api/bots/:botId/responses/:responseId` - Delete response

## 🔌 WebSocket Events

The application uses Socket.IO for real-time updates:

- `bot-activated` - Bot activated
- `bot-deactivated` - Bot deactivated
- `bot-config-updated` - Bot configuration changed
- `new-message` - New message received from WhatsApp

## 🎯 Usage Guide

### 1. Create a Bot

1. Go to Dashboard
2. Click "Create New Bot"
3. Fill in bot details:
   - Bot Name
   - Description (optional)
   - Welcome Message
   - WhatsApp Access Token
4. Click "Create Bot"

### 2. Add Response Handlers

1. After creating a bot, you'll be on the edit page
2. In the "Response Handlers" section, click "+ Add Response"
3. Enter:
   - **Trigger**: Keyword that triggers this response (e.g., "hello", "help")
   - **Response**: Bot's reply message
4. Click "Add Response"

### 3. Activate Your Bot

1. Go to Bot List
2. Find your bot
3. Click "Activate" button
4. Bot is now active and responding to messages

## 🔐 Getting WhatsApp API Credentials

1. Go to [Meta Developer Console](https://developers.facebook.com)
2. Create a new application
3. Add WhatsApp Business Account product
4. Navigate to API Setup
5. Create a Business Account
6. Get your credentials:
   - Phone Number ID
   - Business Account ID
   - Access Token
7. Configure webhook URL to `http://your-domain/webhook` (when deployed)

## 📝 Bot Response Matching

Bots match incoming messages against trigger keywords:

- **Case-insensitive**: "Hello" matches "hello"
- **Keyword matching**: Message contains the trigger keyword
- **Multiple triggers**: Add multiple response handlers for different keywords

## 🚀 Production Deployment

### Deploy Backend

You can deploy to platforms like:

- Heroku
- Railway
- Render
- AWS
- DigitalOcean

### Deploy Frontend

You can deploy to platforms like:

- Vercel
- Netlify
- GitHub Pages

### Production Checklist

- [ ] Update `CLIENT_URL` in `.env`
- [ ] Configure proper CORS settings
- [ ] Set `NODE_ENV=production`
- [ ] Use strong `JWT_SECRET`
- [ ] Store tokens securely
- [ ] Configure SSL/HTTPS
- [ ] Set up database (MongoDB, PostgreSQL, etc.)
- [ ] Configure webhooks for WhatsApp

## 🛠️ Development

### Technologies Used

**Frontend:**
- React 18
- Vite (build tool)
- React Router (navigation)
- Zustand (state management)
- Axios (HTTP client)
- Socket.IO Client (real-time)

**Backend:**
- Node.js with Express
- Socket.IO (WebSocket)
- Axios (HTTP requests)
- dotenv (environment config)

### Available Scripts

**Server:**

```bash
npm run dev      # Start development server with hot reload
npm start        # Start production server
```

**Client:**

```bash
npm run dev      # Start Vite dev server
npm run build    # Build for production
npm run preview  # Preview production build
```

## 🐛 Troubleshooting

### Server won't start

```bash
# Check if port 5000 is in use
lsof -i :5000

# Kill the process if needed
kill -9 <PID>

# Try different port
PORT=5001 npm run dev
```

### Client can't connect to server

- Make sure server is running on `http://localhost:5000`
- Check `CLIENT_URL` in server `.env`
- Clear browser cache

### WhatsApp token errors

- Verify token is valid in [Meta Console](https://developers.facebook.com)
- Check token hasn't expired
- Ensure correct Business Account ID

## 📚 Resources

- [WhatsApp Cloud API Docs](https://developers.facebook.com/docs/whatsapp/cloud-api)
- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [Socket.IO Documentation](https://socket.io)
- [Zustand Store Guide](https://github.com/pmndrs/zustand)

## 📄 License

ISC

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

## 💬 Support

For issues and questions, please open an issue on GitHub or check the documentation.

---

**Happy Bot Building! 🎉**
