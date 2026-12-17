# Advanced WhatsApp Bot Response System

## Overview

The WhatsApp Bot Builder now supports advanced response types that allow you to create sophisticated, interactive conversations beyond simple text messages. Each bot can have multiple different response types triggered by different keywords or phrases.

## Supported Response Types

### 1. **Text Response** 💬
Simple text-based messages that are sent directly to the user.

**Use Case**: FAQ answers, quick replies, notifications

```javascript
{
  type: 'text',
  trigger: 'help|hello|hi',
  body: 'Hello! How can I help you today?'
}
```

### 2. **Button Response** 🔘
Interactive buttons that the user can click to trigger actions. Up to 3 buttons per message.

**Use Cases**:
- Product selection
- Appointment booking
- Call-to-action buttons

**Button Types**:
- `reply` - Send a text reply
- `url` - Open a website
- `phone_number` - Call a phone number

```javascript
{
  type: 'button',
  trigger: 'products|shop|catalog',
  body: 'Choose what you\'re looking for:',
  buttons: [
    { title: 'View Products', type: 'url', payload: 'https://shop.example.com' },
    { title: 'Chat Support', type: 'reply', payload: 'support' },
    { title: 'Call Us', type: 'phone_number', payload: '+1234567890' }
  ]
}
```

### 3. **Quick Reply Response** ⚡
Multiple quick reply buttons that appear in a compact format.

**Use Cases**:
- Multiple choice questions
- Quick options for filtering
- Fast navigation

```javascript
{
  type: 'quick_reply',
  trigger: 'what do you offer|services',
  body: 'What are you interested in?',
  quickReplies: ['Pricing', 'Features', 'Demo', 'Contact']
}
```

### 4. **List Response** 📋
Organized lists with sections and descriptions for detailed selections.

**Use Cases**:
- Product catalogs
- FAQ categories
- Service listings

```javascript
{
  type: 'list',
  trigger: 'help|support',
  body: 'How can we help?',
  sections: [
    {
      title: 'Common Issues',
      rows: [
        { title: 'App Crashes', description: 'App keeps crashing', payload: 'crashes' },
        { title: 'Login Issues', description: 'Cannot log in', payload: 'login' },
        { title: 'Performance', description: 'App is slow', payload: 'slow' }
      ]
    }
  ]
}
```

### 5. **Menu Response** 📱
Interactive menu with icons, labels, and descriptions.

**Use Cases**:
- Main navigation menu
- Category selection
- Feature showcase

```javascript
{
  type: 'menu',
  trigger: 'menu|help|start',
  body: 'Welcome! Select an option:',
  options: [
    { label: '💳 Billing', description: 'Manage your billing', icon: '💳' },
    { label: '⚙️ Settings', description: 'Adjust preferences', icon: '⚙️' },
    { label: '📱 Contact', description: 'Get support', icon: '📱' }
  ]
}
```

### 6. **Sequence Response** ⏱️
Multiple messages sent in sequence with configurable delays between them.

**Use Cases**:
- Step-by-step instructions
- Narratives/stories
- Multi-part information

```javascript
{
  type: 'sequence',
  trigger: 'tutorial|guide|how-to',
  messages: [
    { content: 'Here\'s a quick tutorial:', delay: 0 },
    { content: 'Step 1: Open the app', delay: 500 },
    { content: 'Step 2: Click settings', delay: 1000 },
    { content: 'Step 3: Done!', delay: 1500 }
  ]
}
```

### 7. **Conditional Response** 🔀
Different responses based on conditions (e.g., day of week, user input).

**Use Cases**:
- Business hours responses
- Dynamic content based on conditions
- Contextual replies

```javascript
{
  type: 'conditional',
  trigger: 'appointment|book|schedule',
  conditions: [
    {
      trigger: 'monday|tuesday|wednesday|thursday|friday',
      response: { /* weekday availability */ }
    },
    {
      trigger: 'saturday|sunday',
      response: { body: 'We\'re closed on weekends!' },
      isDefault: true
    }
  ]
}
```

## Examples

### Customer Support Bot

```javascript
{
  name: 'Customer Support Bot',
  welcomeMessage: 'Welcome! How can we help you today?',
  responses: [
    {
      trigger: 'help|support|hello',
      type: 'menu',
      body: '👋 Choose your issue:',
      options: [
        { label: '💳 Billing Issues', icon: '💳', nextTrigger: 'billing' },
        { label: '🐛 Report Bug', icon: '🐛', nextTrigger: 'bug' },
        { label: '📦 Track Order', icon: '📦', nextTrigger: 'order' }
      ]
    },
    {
      trigger: 'billing',
      type: 'quick_reply',
      body: 'What\'s your billing question?',
      quickReplies: ['Refund', 'Invoice', 'Payment Method']
    }
  ]
}
```

### E-Commerce Bot

```javascript
{
  name: 'Store Bot',
  welcomeMessage: 'Browse our products!',
  responses: [
    {
      trigger: 'products|shop|catalog',
      type: 'menu',
      body: '🛍️ Shop by category:',
      options: [
        { label: '👕 Clothing', icon: '👕' },
        { label: '👟 Shoes', icon: '👟' },
        { label: '👜 Accessories', icon: '👜' }
      ]
    },
    {
      trigger: 'shipping|delivery',
      type: 'sequence',
      messages: [
        { content: '📦 Shipping Information', delay: 0 },
        { content: 'Standard: 5-7 business days', delay: 300 },
        { content: 'Express: 2-3 business days', delay: 600 }
      ]
    }
  ]
}
```

### Appointment Booking Bot

```javascript
{
  name: 'Booking Bot',
  welcomeMessage: '📅 Schedule your appointment',
  responses: [
    {
      trigger: 'appointment|book|schedule',
      type: 'menu',
      body: 'Select a service:',
      options: [
        { label: '🏥 Medical', icon: '🏥' },
        { label: '💇 Beauty', icon: '💇' },
        { label: '🏋️ Fitness', icon: '🏋️' }
      ]
    },
    {
      trigger: 'available|when|time',
      type: 'quick_reply',
      body: 'What time works best?',
      quickReplies: ['9:00 AM', '10:00 AM', '2:00 PM', '3:00 PM']
    }
  ]
}
```

## Trigger Patterns

Triggers use regex patterns. Use the pipe `|` character to create multiple triggers:

```javascript
// Single trigger
trigger: 'hello'

// Multiple triggers
trigger: 'hello|hi|hey|greetings'

// Partial matches
trigger: 'help|support|assist'

// Case-insensitive (handled automatically)
trigger: 'HELP|help|Help'
```

## Best Practices

### 1. **Clear Trigger Phrases**
- Use intuitive, common phrases users would naturally type
- Include synonyms separated by pipes
- Keep triggers concise

```javascript
// ✅ Good
trigger: 'help|support|assist|info'

// ❌ Avoid
trigger: 'asdfghjkl'
```

### 2. **Appropriate Response Types**
- Use **Text** for simple answers
- Use **Menu** for 3+ choices
- Use **Quick Reply** for 2-4 options
- Use **List** for detailed options with descriptions
- Use **Sequence** for step-by-step instructions
- Use **Button** for calls-to-action

### 3. **User Experience**
- Keep messages concise and clear
- Use emojis to enhance visual appeal
- Provide context for every response
- Always offer a way to go back or get help

```javascript
// ✅ Good
{
  type: 'menu',
  body: '👋 Welcome! Choose a category:',
  options: [
    { label: '📧 Email Support', icon: '📧' },
    { label: '📞 Call Us', icon: '📞' },
    { label: '💬 Chat', icon: '💬' }
  ]
}
```

### 4. **Avoid Dead Ends**
Always provide a way for users to continue the conversation:

```javascript
{
  type: 'quick_reply',
  body: 'Got it! What else can I help with?',
  quickReplies: ['More Help', 'Main Menu', 'Talk to Agent']
}
```

### 5. **Optimize for Mobile**
- Keep text short
- Use meaningful emojis
- Avoid too many buttons (max 3)
- Ensure descriptions are brief

## Tips for Multiple Bot Responses

The same bot can have many different responses. Here's how to structure them effectively:

```javascript
{
  name: 'Complete Support Bot',
  welcomeMessage: 'Welcome! Type "help" for options',
  responses: [
    // Greeting responses
    { trigger: 'hello|hi|hey', type: 'text', body: 'Hello! 👋' },
    
    // Navigation
    { trigger: 'help|menu|options', type: 'menu', body: '📋 Main Menu:', ... },
    
    // FAQ
    { trigger: 'hours|open|operating', type: 'text', body: '🕐 We\'re open 9-5 EST' },
    { trigger: 'shipping|delivery', type: 'sequence', messages: [...] },
    
    // Support
    { trigger: 'support|issue|problem', type: 'quick_reply', body: '❓ What\'s the issue?', ... },
    
    // Sales
    { trigger: 'products|pricing|cost', type: 'list', body: '🛍️ Our Products:', ... }
  ]
}
```

## Creating Conversational Flows

Design responses that naturally flow from one to another:

```javascript
// User: "help"
// Bot shows menu with 3 options

// User: "billing" (clicks menu option)
// Bot: "billing" trigger shows quick reply with billing questions

// User: "refund" (clicks quick reply)
// Bot: "refund" trigger shows refund policy

// User: "more help"
// Bot: Shows main menu again
```

## Cost Considerations

Different response types have different costs:
- **Text**: 1 message = 1 cost unit
- **Button**: 1 message = 1 cost unit
- **Quick Reply**: 1 message = 1 cost unit
- **List**: 1 message = 1 cost unit
- **Menu**: 1 message = 1 cost unit
- **Sequence**: N messages = N cost units

Optimize by using fewer sequence messages or combining information into single messages.

## Troubleshooting

### Responses not triggering?
- Check trigger spelling (triggers are case-insensitive but must match)
- Ensure trigger is separated by pipes: `help|support`
- Check for leading/trailing spaces

### Response looks wrong?
- Verify the response type is correct
- Check that all required fields are filled
- Ensure button/option labels are not too long

### Too many buttons?
- Buttons are limited to 3 per message
- Use List or Menu for more options
- Consider splitting into multiple responses

## API Integration

When ready to integrate with WhatsApp API, the response system handles:
- Converting response types to WhatsApp format
- Managing button IDs and payloads
- Tracking user interactions
- Logging conversation flow
- Calculating costs in real-time

See the backend documentation for webhook integration details.

---

**Last Updated**: December 2026  
**Version**: 1.0 Advanced Response System
