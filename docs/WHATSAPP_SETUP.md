# WhatsApp Bot Builder - Token & Connection Guide

## 🔑 Getting Your WhatsApp API Credentials

### Step 1: Create a Meta Developer Account

1. Go to [Meta for Developers](https://developers.facebook.com)
2. Click "Get Started"
3. Create an account or log in with your Facebook account
4. Verify your email address

### Step 2: Create a Business Application

1. Go to [My Apps](https://developers.facebook.com/apps)
2. Click "Create App"
3. Choose "Business" as app type
4. Fill in:
   - **App Name**: e.g., "WhatsApp Bot"
   - **App Contact Email**: Your email
   - **App Purpose**: Select "Other"
5. Click "Create App"

### Step 3: Add WhatsApp Business Account

1. In your app dashboard, click "Add Product"
2. Search for "WhatsApp" and click "Add"
3. Click "Get Started" on the WhatsApp Business Account setup

### Step 4: Create or Connect WhatsApp Business Account

You have two options:

#### Option A: Create a New Business Account

1. Click "Create a WhatsApp Business Account"
2. Fill in your business details
3. Verify your phone number
4. Complete setup

#### Option B: Use Existing Business Account

1. If you already have a WhatsApp Business Account, select it
2. Grant necessary permissions

### Step 5: Get Your Credentials

After setup, navigate to **WhatsApp > API Setup**:

#### Phone Number ID

1. Go to "Phone Numbers" section
2. Select your verified phone number
3. The ID will be displayed in the left sidebar

```
Example: 123456789012345
```

#### Business Account ID

1. Go to "Dashboard" or "API Setup"
2. Look for "Business Account ID" or "WABA ID"

```
Example: 987654321098765
```

#### Access Token

1. Go to "Settings > API Credentials"
2. Find "Access Token" section
3. Click "Show Token" or "Generate Token"
4. Copy the token

```
Example: EAAxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

> **⚠️ IMPORTANT**: Never share your access token! Treat it like a password.

## 🔧 Configuration

### 1. Create `.env` File

In the `server` directory, create a file named `.env`:

```bash
cp .env.example .env
```

### 2. Add Your Credentials

Edit `server/.env` with your actual credentials:

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000

# Your WhatsApp API Credentials
WHATSAPP_API_URL=https://graph.instagram.com/v18.0
WHATSAPP_PHONE_NUMBER_ID=123456789012345
WHATSAPP_BUSINESS_ACCOUNT_ID=987654321098765
WHATSAPP_ACCESS_TOKEN=EAAxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

## 🧪 Testing Your Connection

### Test 1: Verify Access Token

Use this curl command to test your token:

```bash
curl -X GET "https://graph.instagram.com/v18.0/me?access_token=YOUR_TOKEN_HERE"
```

You should get a response with your business account info.

### Test 2: Send a Test Message

```bash
curl -X POST "https://graph.instagram.com/v18.0/YOUR_PHONE_NUMBER_ID/messages" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "messaging_product": "whatsapp",
    "recipient_type": "individual",
    "to": "1234567890",
    "type": "text",
    "text": {
      "body": "Hello from WhatsApp Bot!"
    }
  }'
```

Replace `1234567890` with an actual WhatsApp number (with country code, no +).

## 📱 Webhook Configuration

To receive messages from users, you need to configure a webhook:

### For Local Development

For testing locally, you have a few options:

1. **ngrok** - Expose local server to internet
2. **Localtunnel** - Quick tunnel to localhost
3. **LocalXpose** - Similar to ngrok

#### Using ngrok

```bash
# Install ngrok
brew install ngrok

# Start ngrok tunnel (pointing to port 5000)
ngrok http 5000
```

You'll get a URL like: `https://abc123.ngrok.io`

### Configure Webhook in Meta Console

1. Go to **WhatsApp > Configuration**
2. Under "Webhooks", click "Edit"
3. Set:
   - **Callback URL**: `https://your-domain.com/webhook` or `https://abc123.ngrok.io/webhook`
   - **Verify Token**: Can be any string, e.g., `my_secure_webhook_token`
4. Click "Verify and Save"

### For Production

When deploying to production:

1. Use your actual domain
2. Ensure HTTPS is enabled
3. Use a secure, random verify token
4. Update in Meta console

## 🔄 How the Connection Works

```
User sends message on WhatsApp
         ↓
Meta WhatsApp API receives message
         ↓
Meta API calls your webhook
         ↓
Your server processes message
         ↓
Your bot generates response
         ↓
Your server calls Meta API to send reply
         ↓
Meta API sends reply to user via WhatsApp
```

## 🚀 Integration in Your Bot

The bot builder automatically handles:

1. **Receiving messages** - Through the webhook
2. **Matching triggers** - Compares incoming message against your response triggers
3. **Sending replies** - Calls Meta API to send the response

### Example Bot Flow

```
User: "hello"
   ↓
Bot detects trigger "hello"
   ↓
Bot retrieves response from database
   ↓
Bot sends response: "Hi! Welcome to our support bot"
   ↓
Response appears on user's WhatsApp
```

## ⚠️ Common Issues

### "Invalid Access Token"

- Check token is correctly copied (no spaces before/after)
- Token may have expired - regenerate in Meta console
- Token might be for wrong app

### "Invalid Phone Number ID"

- Verify phone number is registered in WhatsApp Business Account
- Use only the ID, not the phone number itself
- Ensure phone number is verified

### "Webhook not configured"

- Webhook must be publicly accessible (not localhost)
- Use ngrok, Railway, or similar for local testing
- Ensure verify token matches in Meta console

### "Cannot send message"

- Recipient must have WhatsApp account
- Phone number must include country code (e.g., 1 for US)
- Access token must have required permissions
- Recipient must have initiated a conversation first (sandbox mode)

## 🛡️ Security Best Practices

1. **Never commit `.env` to Git**
   ```bash
   # Add to .gitignore
   echo ".env" >> .gitignore
   ```

2. **Use environment variables for all secrets**
   ```javascript
   const token = process.env.WHATSAPP_ACCESS_TOKEN;
   ```

3. **Rotate tokens regularly**
   - Generate new tokens periodically
   - Revoke old tokens in Meta console

4. **Validate webhook requests**
   - Always verify the signature
   - Check the verify token

5. **Use HTTPS in production**
   - Self-signed certificates for testing
   - Valid SSL certificate for production

## 📚 Useful Resources

- [WhatsApp Cloud API Docs](https://developers.facebook.com/docs/whatsapp/cloud-api/get-started)
- [WhatsApp Business Accounts](https://www.whatsapp.com/business/en)
- [Meta Developer Dashboard](https://developers.facebook.com/apps)
- [API Reference](https://developers.facebook.com/docs/graph-api)

## 💡 Tips

- **Test Mode**: WhatsApp offers a test/sandbox mode for development
- **Rate Limits**: Be aware of WhatsApp's rate limiting (typically high for legitimate use)
- **Message Templates**: Consider using pre-approved message templates for better delivery
- **Phone Number Format**: Always include country code (e.g., +1 for USA becomes 1 without +)

---

**Need help?** Check the main [README.md](../README.md) or contact Meta support through the Developer Portal.
