#!/bin/bash

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}╔════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║   🤖 WhatsApp Bot Builder - Quick Start           ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════════════╝${NC}\n"

# Check if Node.js is installed
echo -e "${YELLOW}Checking prerequisites...${NC}"
if ! command -v node &> /dev/null; then
    echo -e "${RED}✗ Node.js is not installed${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Node.js ${NC}$(node --version)"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo -e "${RED}✗ npm is not installed${NC}"
    exit 1
fi
echo -e "${GREEN}✓ npm ${NC}$(npm --version)\n"

# Install dependencies
echo -e "${YELLOW}Installing dependencies...${NC}"
echo -e "${BLUE}→ Installing server dependencies${NC}"
cd server
npm install > /dev/null 2>&1
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Server dependencies installed${NC}"
else
    echo -e "${RED}✗ Failed to install server dependencies${NC}"
    exit 1
fi

echo -e "${BLUE}→ Installing client dependencies${NC}"
cd ../client
npm install > /dev/null 2>&1
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Client dependencies installed${NC}"
else
    echo -e "${RED}✗ Failed to install client dependencies${NC}"
    exit 1
fi
cd ..

# Check environment file
echo -e "\n${YELLOW}Checking configuration...${NC}"
if [ ! -f "server/.env" ]; then
    echo -e "${BLUE}→ Creating .env file from template${NC}"
    cp server/.env.example server/.env
    echo -e "${YELLOW}! Created .env file - please configure WhatsApp credentials${NC}"
    echo -e "${YELLOW}  Edit: server/.env${NC}"
else
    echo -e "${GREEN}✓ .env file already exists${NC}"
fi

echo -e "\n${GREEN}╔════════════════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║   ✓ Setup Complete!                               ║${NC}"
echo -e "${GREEN}╚════════════════════════════════════════════════════╝${NC}\n"

echo -e "${BLUE}📝 Next Steps:${NC}\n"

echo -e "${YELLOW}1. Configure WhatsApp Credentials${NC}"
echo -e "   Edit: ${BLUE}server/.env${NC}"
echo -e "   Guide: ${BLUE}docs/WHATSAPP_SETUP.md${NC}\n"

echo -e "${YELLOW}2. Start the Backend Server${NC}"
echo -e "   Run: ${BLUE}cd server && npm run dev${NC}"
echo -e "   Server: ${BLUE}http://localhost:5000${NC}\n"

echo -e "${YELLOW}3. Start the Frontend (new terminal)${NC}"
echo -e "   Run: ${BLUE}cd client && npm run dev${NC}"
echo -e "   Client: ${BLUE}http://localhost:3000${NC}\n"

echo -e "${BLUE}📚 Resources:${NC}"
echo -e "   • README: ${BLUE}./README.md${NC}"
echo -e "   • WhatsApp Setup: ${BLUE}./docs/WHATSAPP_SETUP.md${NC}\n"

echo -e "${GREEN}Happy Bot Building! 🚀${NC}\n"
