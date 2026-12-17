/**
 * Advanced Response Types for WhatsApp Bot Builder
 * Supports: Text, Buttons, Lists, Quick Replies, Images, Documents, etc.
 */

export const RESPONSE_TYPES = {
  TEXT: 'text',
  BUTTON: 'button',
  LIST: 'list',
  QUICK_REPLY: 'quick_reply',
  IMAGE: 'image',
  DOCUMENT: 'document',
  LOCATION: 'location',
  CONDITIONAL: 'conditional',
  SEQUENCE: 'sequence',
  MENU: 'menu',
};

/**
 * Text Response - Simple text message
 */
export const createTextResponse = (body) => ({
  type: RESPONSE_TYPES.TEXT,
  body,
});

/**
 * Button Response - Interactive buttons with actions
 * Max 3 buttons per message
 */
export const createButtonResponse = (body, buttons = []) => ({
  type: RESPONSE_TYPES.BUTTON,
  body, // Header text
  buttons: buttons.map((btn, idx) => ({
    id: `btn_${idx}`,
    title: btn.title,
    type: btn.type || 'reply', // 'reply', 'url', 'phone_number'
    payload: btn.payload || btn.title,
  })),
});

/**
 * List Response - Interactive list menu
 */
export const createListResponse = (body, sections = []) => ({
  type: RESPONSE_TYPES.LIST,
  body,
  sections: sections.map((section) => ({
    title: section.title,
    rows: section.rows.map((row, idx) => ({
      id: `row_${idx}`,
      title: row.title,
      description: row.description || '',
      payload: row.payload || row.title,
    })),
  })),
  footer: 'Select an option',
});

/**
 * Quick Reply Response - Multiple quick reply buttons
 */
export const createQuickReplyResponse = (body, quickReplies = []) => ({
  type: RESPONSE_TYPES.QUICK_REPLY,
  body,
  quickReplies: quickReplies.map((reply, idx) => ({
    id: `qr_${idx}`,
    title: reply,
  })),
});

/**
 * Menu Response - Interactive menu with options
 */
export const createMenuResponse = (body, options = []) => ({
  type: RESPONSE_TYPES.MENU,
  body,
  options: options.map((opt, idx) => ({
    id: opt.id || `opt_${idx}`,
    label: opt.label,
    description: opt.description || '',
    icon: opt.icon || '•',
    nextTrigger: opt.nextTrigger, // Trigger next response
  })),
});

/**
 * Conditional Response - Different responses based on conditions
 */
export const createConditionalResponse = (conditions = []) => ({
  type: RESPONSE_TYPES.CONDITIONAL,
  conditions: conditions.map((cond) => ({
    trigger: cond.trigger, // e.g., "user_message === 'help'"
    response: cond.response,
    priority: cond.priority || 0,
  })),
  default: conditions.find((c) => c.isDefault)?.response,
});

/**
 * Sequence Response - Multiple messages sent in sequence
 */
export const createSequenceResponse = (messages = []) => ({
  type: RESPONSE_TYPES.SEQUENCE,
  messages: messages.map((msg, idx) => ({
    id: `msg_${idx}`,
    delay: msg.delay || 0, // ms between messages
    content: msg.content,
  })),
});

/**
 * Image Response - Send image with caption
 */
export const createImageResponse = (url, caption = '') => ({
  type: RESPONSE_TYPES.IMAGE,
  url,
  caption,
});

/**
 * Document Response - Send document/file
 */
export const createDocumentResponse = (url, filename = '') => ({
  type: RESPONSE_TYPES.DOCUMENT,
  url,
  filename: filename || 'document',
});

/**
 * Location Response - Send location
 */
export const createLocationResponse = (latitude, longitude, name = '') => ({
  type: RESPONSE_TYPES.LOCATION,
  latitude,
  longitude,
  name,
});

/**
 * Example Bot with Advanced Responses
 */
export const EXAMPLE_BOTS = {
  /**
   * Customer Support Bot
   */
  SUPPORT_BOT: {
    name: 'Customer Support Bot',
    description: 'Multi-level support system with categories and options',
    welcomeMessage: 'Welcome to customer support! How can we help?',
    responses: [
      {
        trigger: 'help|support|hello',
        type: RESPONSE_TYPES.MENU,
        body: '👋 Welcome to Support! Choose a category:',
        options: [
          {
            id: 'billing',
            label: '💳 Billing & Payments',
            description: 'Questions about charges',
            nextTrigger: 'billing',
          },
          {
            id: 'technical',
            label: '⚙️ Technical Issues',
            description: 'Report bugs or issues',
            nextTrigger: 'technical',
          },
          {
            id: 'orders',
            label: '📦 Orders & Shipping',
            description: 'Track shipments',
            nextTrigger: 'orders',
          },
        ],
      },
      {
        trigger: 'billing',
        type: RESPONSE_TYPES.SEQUENCE,
        messages: [
          {
            content: '💳 Billing Support',
            delay: 0,
          },
          {
            content: 'Common billing questions:',
            delay: 500,
          },
          {
            type: RESPONSE_TYPES.QUICK_REPLY,
            body: 'What is your question?',
            quickReplies: [
              'Refund Status',
              'Invoice Details',
              'Payment Methods',
              'Back to Menu',
            ],
          },
        ],
      },
      {
        trigger: 'technical',
        type: RESPONSE_TYPES.LIST,
        body: '⚙️ Technical Support',
        sections: [
          {
            title: 'Common Issues',
            rows: [
              {
                title: 'App Crashes',
                description: 'App keeps crashing',
                payload: 'crashes',
              },
              {
                title: 'Login Issues',
                description: 'Cannot log in',
                payload: 'login',
              },
              {
                title: 'Performance',
                description: 'App is slow',
                payload: 'performance',
              },
            ],
          },
        ],
      },
    ],
  },

  /**
   * Sales Bot
   */
  SALES_BOT: {
    name: 'Sales Bot',
    description: 'Product recommendations and sales funnel',
    welcomeMessage: 'Hello! 👋 Looking for something? Browse our products!',
    responses: [
      {
        trigger: 'products|catalog|shop',
        type: RESPONSE_TYPES.MENU,
        body: '🛍️ Our Products:',
        options: [
          { label: '👕 Clothing', id: 'clothing', nextTrigger: 'clothing' },
          { label: '👟 Shoes', id: 'shoes', nextTrigger: 'shoes' },
          { label: '👜 Accessories', id: 'accessories', nextTrigger: 'accessories' },
          { label: '💰 Special Offers', id: 'offers', nextTrigger: 'offers' },
        ],
      },
      {
        trigger: 'clothing',
        type: RESPONSE_TYPES.BUTTON,
        body: '👕 Clothing Collection - $20-$50',
        buttons: [
          { title: '👀 View Details', type: 'url', payload: 'https://shop.example.com/clothing' },
          { title: '🛒 Add to Cart', type: 'reply', payload: 'add_clothing' },
          { title: '❓ Ask Question', type: 'reply', payload: 'question' },
        ],
      },
      {
        trigger: 'offers',
        type: RESPONSE_TYPES.SEQUENCE,
        messages: [
          { content: '🎉 Special Offers This Week!', delay: 0 },
          { content: '50% OFF on selected items - Use code: SAVE50', delay: 500 },
          {
            type: RESPONSE_TYPES.QUICK_REPLY,
            body: 'Want to shop now?',
            quickReplies: ['Shop Now', 'Tell Me More', 'Back'],
          },
        ],
      },
    ],
  },

  /**
   * HR/Appointment Bot
   */
  APPOINTMENT_BOT: {
    name: 'Appointment Scheduler',
    description: 'Book appointments with conditional responses',
    welcomeMessage: '📅 Schedule your appointment now!',
    responses: [
      {
        trigger: 'appointment|schedule|book',
        type: RESPONSE_TYPES.CONDITIONAL,
        conditions: [
          {
            trigger: 'monday|tuesday|wednesday|thursday|friday',
            response: {
              type: RESPONSE_TYPES.MENU,
              body: '📅 Available time slots:',
              options: [
                { label: '9:00 AM', id: 'time_9' },
                { label: '10:00 AM', id: 'time_10' },
                { label: '2:00 PM', id: 'time_2' },
                { label: '3:00 PM', id: 'time_3' },
              ],
            },
          },
          {
            trigger: 'saturday|sunday',
            response: {
              type: RESPONSE_TYPES.TEXT,
              body: '😴 Sorry, we are closed on weekends! Book for a weekday instead.',
            },
            isDefault: true,
          },
        ],
      },
    ],
  },

  /**
   * FAQ Bot
   */
  FAQ_BOT: {
    name: 'FAQ Bot',
    description: 'Frequently asked questions with smart matching',
    welcomeMessage: '❓ Have a question? Let me help!',
    responses: [
      {
        trigger: 'shipping|delivery|how long',
        type: RESPONSE_TYPES.TEXT,
        body: '📦 Shipping typically takes 5-7 business days. Express shipping available for 2-3 days.',
      },
      {
        trigger: 'return|refund|money back',
        type: RESPONSE_TYPES.SEQUENCE,
        messages: [
          { content: '💰 Returns & Refunds', delay: 0 },
          { content: 'We offer 30-day returns for unused items', delay: 300 },
          { content: 'Refunds processed within 5-7 business days', delay: 600 },
          {
            type: RESPONSE_TYPES.BUTTON,
            body: 'Need help?',
            buttons: [
              { title: 'Start Return', type: 'reply' },
              { title: 'Contact Support', type: 'phone_number' },
            ],
          },
        ],
      },
      {
        trigger: 'hours|operating|open|close',
        type: RESPONSE_TYPES.TEXT,
        body: '🕐 We are open Monday-Friday 9AM-6PM EST, Saturday 10AM-4PM EST',
      },
    ],
  },
};

/**
 * Utilities for Response Management
 */
export const ResponseUtils = {
  /**
   * Validate response structure
   */
  validateResponse: (response) => {
    if (!response.type || !Object.values(RESPONSE_TYPES).includes(response.type)) {
      throw new Error(`Invalid response type: ${response.type}`);
    }
    return true;
  },

  /**
   * Get response preview
   */
  getPreview: (response) => {
    switch (response.type) {
      case RESPONSE_TYPES.TEXT:
        return response.body;
      case RESPONSE_TYPES.BUTTON:
        return `${response.body} [${response.buttons?.length || 0} buttons]`;
      case RESPONSE_TYPES.LIST:
        return `${response.body} [List with ${response.sections?.length || 0} sections]`;
      case RESPONSE_TYPES.MENU:
        return `${response.body} [${response.options?.length || 0} options]`;
      case RESPONSE_TYPES.SEQUENCE:
        return `Sequence: ${response.messages?.length || 0} messages`;
      case RESPONSE_TYPES.QUICK_REPLY:
        return `${response.body} [${response.quickReplies?.length || 0} quick replies]`;
      default:
        return response.type;
    }
  },

  /**
   * Clone response
   */
  cloneResponse: (response) => {
    return JSON.parse(JSON.stringify(response));
  },

  /**
   * Merge response sets
   */
  mergeResponses: (...responseSets) => {
    return responseSets.reduce((acc, set) => [...acc, ...set], []);
  },
};

export default {
  RESPONSE_TYPES,
  createTextResponse,
  createButtonResponse,
  createListResponse,
  createQuickReplyResponse,
  createMenuResponse,
  createConditionalResponse,
  createSequenceResponse,
  createImageResponse,
  createDocumentResponse,
  createLocationResponse,
  EXAMPLE_BOTS,
  ResponseUtils,
};
