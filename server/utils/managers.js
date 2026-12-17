import axios from 'axios';

const TOKEN_ROTATION_DAYS = 30;

/**
 * Token Manager - Handles token validation, rotation, and health checks
 */
class TokenManager {
  constructor() {
    this.currentToken = process.env.WHATSAPP_ACCESS_TOKEN || '';
    this.tokenCreatedAt = new Date();
    this.rotationScheduled = false;
    this.tokenHistory = [];
  }

  /**
   * Check if token is valid and working
   */
  async validateToken() {
    try {
      const response = await axios.get(
        `https://graph.instagram.com/v18.0/me?access_token=${this.currentToken}`,
        { timeout: 5000 }
      );
      
      console.log('✅ WhatsApp token is valid');
      return { valid: true, data: response.data };
    } catch (error) {
      console.error('❌ Token validation failed:', error.message);
      return { valid: false, error: error.message };
    }
  }

  /**
   * Schedule automatic token rotation
   */
  scheduleRotation() {
    if (this.rotationScheduled) return;
    
    const rotationTime = TOKEN_ROTATION_DAYS * 24 * 60 * 60 * 1000;
    
    setTimeout(() => {
      console.warn('⏰ Token rotation time reached - please update your token');
      this.rotationScheduled = false;
    }, rotationTime);
    
    this.rotationScheduled = true;
  }

  /**
   * Update token
   */
  updateToken(newToken) {
    this.tokenHistory.push({
      token: this.currentToken,
      createdAt: this.tokenCreatedAt,
      updatedAt: new Date(),
    });
    
    this.currentToken = newToken;
    this.tokenCreatedAt = new Date();
    process.env.WHATSAPP_ACCESS_TOKEN = newToken;
    
    console.log('✅ Token updated successfully');
    this.scheduleRotation();
  }

  /**
   * Get token info
   */
  getTokenInfo() {
    return {
      currentToken: this.currentToken ? '***hidden***' : 'Not set',
      createdAt: this.tokenCreatedAt,
      ageInDays: Math.floor(
        (Date.now() - this.tokenCreatedAt.getTime()) / (1000 * 60 * 60 * 24)
      ),
      needsRotation: 
        Math.floor(
          (Date.now() - this.tokenCreatedAt.getTime()) / (1000 * 60 * 60 * 24)
        ) > TOKEN_ROTATION_DAYS,
      rotationScheduled: this.rotationScheduled,
    };
  }
}

/**
 * Cost Tracker - Monitors API usage and costs
 */
class CostTracker {
  constructor() {
    this.costs = {
      daily: 0,
      monthly: 0,
      yearly: 0,
      byRegion: {},
      messageCount: 0,
    };
    this.dailyReset = new Date();
    this.monthlyReset = new Date();
  }

  /**
   * Regional rates (USD per conversation)
   */
  RATES = {
    'US': { business: 0.0263, customer: 0.0119 },
    'CA': { business: 0.0263, customer: 0.0119 },
    'MX': { business: 0.0263, customer: 0.0119 },
    'UK': { business: 0.0280, customer: 0.0126 },
    'EU': { business: 0.0280, customer: 0.0126 },
    'BR': { business: 0.0276, customer: 0.0124 },
    'IN': { business: 0.0119, customer: 0.0054 },
    'default': { business: 0.0135, customer: 0.0061 },
  };

  /**
   * Calculate cost for a message
   */
  calculateCost(region = 'US', isBusinessInitiated = true) {
    const rate = this.RATES[region] || this.RATES['default'];
    return isBusinessInitiated ? rate.business : rate.customer;
  }

  /**
   * Track a sent message
   */
  trackMessage(phoneNumber, region = 'US', isBusinessInitiated = true) {
    const cost = this.calculateCost(region, isBusinessInitiated);
    
    this.costs.daily += cost;
    this.costs.monthly += cost;
    this.costs.yearly += cost;
    this.costs.messageCount += 1;
    
    if (!this.costs.byRegion[region]) {
      this.costs.byRegion[region] = 0;
    }
    this.costs.byRegion[region] += cost;

    return cost;
  }

  /**
   * Get cost report
   */
  getReport() {
    return {
      summary: {
        today: this.costs.daily.toFixed(4),
        month: this.costs.monthly.toFixed(4),
        year: this.costs.yearly.toFixed(4),
        messageCount: this.costs.messageCount,
        estimatedMonthly: (this.costs.daily * 30).toFixed(4),
      },
      byRegion: Object.entries(this.costs.byRegion).reduce(
        (acc, [region, cost]) => ({
          ...acc,
          [region]: cost.toFixed(4),
        }),
        {}
      ),
      timestamp: new Date(),
    };
  }

  /**
   * Check budget status
   */
  checkBudget(dailyBudget = 100, monthlyBudget = 3000) {
    const dailyStatus = this.costs.daily > dailyBudget;
    const monthlyStatus = this.costs.monthly > monthlyBudget;

    return {
      daily: {
        budget: dailyBudget,
        spent: parseFloat(this.costs.daily.toFixed(4)),
        exceeded: dailyStatus,
        percentage: ((this.costs.daily / dailyBudget) * 100).toFixed(1),
      },
      monthly: {
        budget: monthlyBudget,
        spent: parseFloat(this.costs.monthly.toFixed(4)),
        exceeded: monthlyStatus,
        percentage: ((this.costs.monthly / monthlyBudget) * 100).toFixed(1),
      },
      alert: dailyStatus || monthlyStatus,
    };
  }

  /**
   * Reset daily costs
   */
  resetDaily() {
    this.costs.daily = 0;
    this.dailyReset = new Date();
  }

  /**
   * Reset monthly costs
   */
  resetMonthly() {
    this.costs.monthly = 0;
    this.monthlyReset = new Date();
  }
}

export { TokenManager, CostTracker };
