#!/bin/zsh

# Add Homebrew to PATH
eval "$(/opt/homebrew/bin/brew shellenv)"

cd /Users/luantafarel/dev/whatsappBot

echo "🤖 WhatsApp Bot Builder - Starting Services\n"

echo "📦 Checking if dependencies are installed..."

# Install server dependencies if needed
if [ ! -d "server/node_modules" ]; then
    echo "Installing server dependencies..."
    cd server
    npm install
    cd ..
fi

# Install client dependencies if needed
if [ ! -d "client/node_modules" ]; then
    echo "Installing client dependencies..."
    cd client
    npm install
    cd ..
fi

# Check and create .env if needed
if [ ! -f "server/.env" ]; then
    echo "Creating .env file..."
    cp server/.env.example server/.env
    echo "⚠️  Please configure your WhatsApp API credentials in server/.env"
fi

echo "✅ Setup complete!\n"

echo "🚀 To start development:\n"
echo "Terminal 1 - Backend:"
echo "  cd server && npm run dev\n"
echo "Terminal 2 - Frontend:"
echo "  cd client && npm run dev\n"
echo "Open: http://localhost:3000\n"
