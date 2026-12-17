import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import http from 'http';
import { Server as SocketIOServer } from 'socket.io';
import path from 'path';
import { fileURLToPath } from 'url';
import { TokenManager, CostTracker } from './utils/managers.js';

// Load environment variables
dotenv.config();

const app = express();
const server = http.createServer(app);

// Initialize managers
const tokenManager = new TokenManager();
const costTracker = new CostTracker();

// Validate token on startup
await tokenManager.validateToken();

const allowedOrigins = [
  'http://localhost:3000',
  'http://localhost:5173',
  'http://127.0.0.1:3000',
  'http://127.0.0.1:5173',
];

const io = new SocketIOServer(server, {
  cors: {
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
}));

// Store active bot instances and their configurations
const botInstances = new Map();
const botConfigurations = new Map();

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date() });
});

// Get all bot configurations for the user
app.get('/api/bots', (req, res) => {
  try {
    const bots = Array.from(botConfigurations.entries()).map(([id, config]) => ({
      id,
      ...config,
    }));
    res.json(bots);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create a new bot configuration
app.post('/api/bots', (req, res) => {
  try {
    const { name, description, welcomeMessage, responses, whatsappToken } = req.body;

    if (!name) {
      return res.status(400).json({ error: 'Bot name is required' });
    }

    const botId = `bot-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const config = {
      name,
      description: description || '',
      welcomeMessage: welcomeMessage || 'Hello! How can I help you?',
      responses: responses || [],
      whatsappToken: whatsappToken || '',
      active: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    botConfigurations.set(botId, config);
    res.status(201).json({ id: botId, ...config });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get bot configuration by ID
app.get('/api/bots/:botId', (req, res) => {
  try {
    const { botId } = req.params;
    const config = botConfigurations.get(botId);

    if (!config) {
      return res.status(404).json({ error: 'Bot not found' });
    }

    res.json({ id: botId, ...config });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update bot configuration
app.put('/api/bots/:botId', (req, res) => {
  try {
    const { botId } = req.params;
    const config = botConfigurations.get(botId);

    if (!config) {
      return res.status(404).json({ error: 'Bot not found' });
    }

    const updatedConfig = {
      ...config,
      ...req.body,
      updatedAt: new Date(),
    };

    botConfigurations.set(botId, updatedConfig);
    res.json({ id: botId, ...updatedConfig });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete bot configuration
app.delete('/api/bots/:botId', (req, res) => {
  try {
    const { botId } = req.params;

    if (!botConfigurations.has(botId)) {
      return res.status(404).json({ error: 'Bot not found' });
    }

    botConfigurations.delete(botId);
    botInstances.delete(botId);
    res.json({ message: 'Bot deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Activate bot
app.post('/api/bots/:botId/activate', (req, res) => {
  try {
    const { botId } = req.params;
    const config = botConfigurations.get(botId);

    if (!config) {
      return res.status(404).json({ error: 'Bot not found' });
    }

    if (!config.whatsappToken) {
      return res.status(400).json({ error: 'WhatsApp token is required' });
    }

    config.active = true;
    botConfigurations.set(botId, config);
    botInstances.set(botId, { running: true });

    // Notify connected clients
    io.emit('bot-activated', { botId, config });

    res.json({ message: 'Bot activated successfully', botId });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Deactivate bot
app.post('/api/bots/:botId/deactivate', (req, res) => {
  try {
    const { botId } = req.params;
    const config = botConfigurations.get(botId);

    if (!config) {
      return res.status(404).json({ error: 'Bot not found' });
    }

    config.active = false;
    botConfigurations.set(botId, config);
    botInstances.delete(botId);

    io.emit('bot-deactivated', { botId });

    res.json({ message: 'Bot deactivated successfully', botId });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add response handler
app.post('/api/bots/:botId/responses', (req, res) => {
  try {
    const { botId } = req.params;
    const { trigger, response } = req.body;
    const config = botConfigurations.get(botId);

    if (!config) {
      return res.status(404).json({ error: 'Bot not found' });
    }

    if (!trigger || !response) {
      return res.status(400).json({ error: 'Trigger and response are required' });
    }

    const responseId = `resp-${Date.now()}`;
    config.responses.push({
      id: responseId,
      trigger,
      response,
      createdAt: new Date(),
    });

    botConfigurations.set(botId, config);
    res.status(201).json({ id: responseId, trigger, response });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update response handler
app.put('/api/bots/:botId/responses/:responseId', (req, res) => {
  try {
    const { botId, responseId } = req.params;
    const { trigger, response } = req.body;
    const config = botConfigurations.get(botId);

    if (!config) {
      return res.status(404).json({ error: 'Bot not found' });
    }

    const responseIndex = config.responses.findIndex((r) => r.id === responseId);

    if (responseIndex === -1) {
      return res.status(404).json({ error: 'Response not found' });
    }

    config.responses[responseIndex] = {
      ...config.responses[responseIndex],
      trigger: trigger || config.responses[responseIndex].trigger,
      response: response || config.responses[responseIndex].response,
      updatedAt: new Date(),
    };

    botConfigurations.set(botId, config);
    res.json(config.responses[responseIndex]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete response handler
app.delete('/api/bots/:botId/responses/:responseId', (req, res) => {
  try {
    const { botId, responseId } = req.params;
    const config = botConfigurations.get(botId);

    if (!config) {
      return res.status(404).json({ error: 'Bot not found' });
    }

    const responseIndex = config.responses.findIndex((r) => r.id === responseId);

    if (responseIndex === -1) {
      return res.status(404).json({ error: 'Response not found' });
    }

    config.responses.splice(responseIndex, 1);
    botConfigurations.set(botId, config);

    res.json({ message: 'Response deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================================================
// COST & TOKEN MANAGEMENT ENDPOINTS
// ============================================================================

// Get cost report
app.get('/api/costs/report', (req, res) => {
  try {
    const report = costTracker.getReport();
    res.json(report);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get budget status
app.get('/api/costs/budget', (req, res) => {
  try {
    const dailyBudget = parseFloat(req.query.daily) || 100;
    const monthlyBudget = parseFloat(req.query.monthly) || 3000;
    
    const status = costTracker.checkBudget(dailyBudget, monthlyBudget);
    res.json(status);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Track a message (for testing)
app.post('/api/costs/track-message', (req, res) => {
  try {
    const { phoneNumber, region = 'US', isBusinessInitiated = true } = req.body;
    
    if (!phoneNumber) {
      return res.status(400).json({ error: 'Phone number is required' });
    }

    const cost = costTracker.trackMessage(phoneNumber, region, isBusinessInitiated);
    
    res.json({
      cost: cost.toFixed(4),
      message: 'Message tracked successfully',
      report: costTracker.getReport(),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get token information
app.get('/api/token/info', (req, res) => {
  try {
    const info = tokenManager.getTokenInfo();
    res.json(info);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Validate token
app.post('/api/token/validate', async (req, res) => {
  try {
    const result = await tokenManager.validateToken();
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update token
app.post('/api/token/update', (req, res) => {
  try {
    const { newToken } = req.body;
    
    if (!newToken) {
      return res.status(400).json({ error: 'New token is required' });
    }

    tokenManager.updateToken(newToken);
    
    res.json({
      message: 'Token updated successfully',
      info: tokenManager.getTokenInfo(),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// WebSocket connection
io.on('connection', (socket) => {
  console.log(`Client connected: ${socket.id}`);

  socket.on('disconnect', () => {
    console.log(`Client disconnected: ${socket.id}`);
  });

  // Listen for bot configuration changes
  socket.on('bot-config-update', (data) => {
    console.log('Bot config update:', data);
    io.emit('bot-config-updated', data);
  });

  // Listen for incoming messages from WhatsApp
  socket.on('message-received', (data) => {
    console.log('Message received:', data);
    io.emit('new-message', data);
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error', message: err.message });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`\n🚀 WhatsApp Bot Builder Server is running on http://localhost:${PORT}`);
  console.log(`📡 WebSocket server active on ws://localhost:${PORT}`);
  console.log(`💾 Database: In-memory (can be connected to MongoDB or any database)\n`);
});
