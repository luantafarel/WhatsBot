# 💰 WhatsApp API Cost Management & Token Guide

## 🎯 Overview

Managing costs and tokens properly is crucial for running a WhatsApp bot business. This guide covers everything about WhatsApp API pricing, token management, and cost optimization.

---

## 💵 WhatsApp API Pricing (2024)

### Free Tier (Sandbox Mode)
- **Cost**: FREE ✓
- **Purpose**: Testing and development
- **Limitations**:
  - Limited to 5 phone numbers for testing
  - Can only message pre-approved numbers
  - Up to 1,000 messages/day
  - Lower rate limits

### Production Tier (Business Accounts)

#### Conversation-Based Pricing
WhatsApp uses **Conversation-Based Pricing**, not per-message pricing.

A "conversation" is a 24-hour session between your business and a customer.

**Pricing by Region:**

| Region | Business Initiated | Customer Initiated | Free Messages/Day |
|--------|-------------------|-------------------|------------------|
| **US & CA** | $0.0263 | $0.0119 | 1,000 |
| **Mexico** | $0.0263 | $0.0119 | 1,000 |
| **UK & EU** | $0.0280 | $0.0126 | 1,000 |
| **Brazil** | $0.0276 | $0.0124 | 1,000 |
| **India** | $0.0119 | $0.0054 | 1,000 |
| **Rest of World** | $0.0135 | $0.0061 | 1,000 |

**Key Points:**
- **Business Initiated**: You start the conversation
- **Customer Initiated**: Customer messages you first
- **24-Hour Window**: One conversation per 24 hours
- **Multiple Messages**: Send unlimited messages within that 24-hour window

### Example Calculations

**Scenario 1: US Business Sending Messages**
```
100 customers/day × $0.0263/conversation = $2.63/day
                                        ≈ $78.90/month
```

**Scenario 2: Mixed (50% Business, 50% Customer Initiated)**
```
50 business-initiated × $0.0263 = $1.315
50 customer-initiated × $0.0119 = $0.595
                       Total = $1.91/day ≈ $57.30/month
```

**Scenario 3: Large Scale (India)**
```
10,000 customers/day × $0.0119 = $119/day
                               ≈ $3,570/month
```

---

## 🔑 Token Management

### What is a WhatsApp Access Token?

An **Access Token** is a temporary credential that allows your application to:
- Send messages
- Receive messages via webhooks
- Manage phone numbers
- Access API endpoints
- Access media files

### Token Structure

```
EAA[random-characters-128-chars]...
```

Example:
```
EABsbGLngZCDBAOvFfHZCZAixkJmj3g4jVZCZCrp3ZCXP...
```

### Token Types & Lifespan

| Token Type | Lifespan | Use Case | Renewal |
|-----------|----------|----------|---------|
| **User Token** | 60 days | Business API access | Manual or automatic |
| **App Token** | Long-lived | Programmatic access | Revoke/regenerate |
| **Business Token** | Long-lived | Business Account access | Secure storage required |

### Best Practices for Token Security

1. **Never Commit Tokens to Git**
   ```bash
   # In .gitignore
   .env
   .env.local
   .env.*.local
   ```

2. **Use Environment Variables**
   ```javascript
   const token = process.env.WHATSAPP_ACCESS_TOKEN;
   ```

3. **Store Securely**
   - Use encrypted vaults (AWS Secrets Manager, HashiCorp Vault)
   - Use environment variable services
   - Never hardcode in source code

4. **Rotate Tokens Regularly**
   - Rotate every 30-60 days
   - Immediately revoke compromised tokens
   - Keep rotation logs

5. **Use Token with HTTPS Only**
   - Never send tokens over HTTP
   - Use TLS 1.2+
   - Validate SSL certificates

6. **Monitor Token Usage**
   - Log token API calls
   - Set up alerts for unusual activity
   - Track rate limit usage

---

## 📊 Cost Optimization Strategies

### 1. Prioritize Customer-Initiated Conversations
- **Savings**: 54% cheaper than business-initiated (US)
- **Strategy**: Encourage customers to message first
  - Add "Message us" buttons
  - Include WhatsApp link in emails
  - Use CTA in social media

### 2. Batch Messages in 24-Hour Window
```javascript
// Cost: $0.0263/conversation (business-initiated US)
// Don't send: 10 separate conversations
// Do send: 1 conversation with 10 messages = $0.0263 total
```

### 3. Use Message Templates
- **Cost**: First template message is free!
- **Templates**: Pre-approved marketing messages
- **Setup**: Create in Meta Business Manager

```javascript
// API call for template messages
// Free first contact, then charged at conversation rate
```

### 4. Filter Duplicate Contacts
```javascript
// Good: Check if contacted in last 24h
// Bad: Send duplicate messages in same 24h
// Saves: Unlimited messages per conversation

const contacted = await db.query(
  'SELECT * FROM messages WHERE phone = ? AND created_at > NOW() - INTERVAL 24 HOUR'
);

if (contacted.length > 0) {
  // Add to existing conversation - no charge
} else {
  // New conversation - will be charged
}
```

### 5. Use Webhooks Efficiently
- Incoming messages are FREE
- Encourage two-way conversation
- Build engagement features

### 6. Regional Strategy
If you have customers globally, consider:
- Prioritize high-cost regions (US/EU) → fewer messages
- Batch operations during off-peak hours
- Route similar messages together

### 7. Implement Message Queuing
```javascript
// Queue messages to send within 24h window
// Reduces number of conversations needed

// Bad approach
sendMessage(user1) // $0.0263
sendMessage(user2) // $0.0263

// Good approach
queueMessage(user1) // $0.0263 (batch send)
queueMessage(user2) // Included in same conversation
```

### 8. Monitor and Alert
```javascript
// Track costs
const dailyCosts = {
  businessInitiated: messageCount * 0.0263,
  customerInitiated: messageCount * 0.0119
};

if (dailyCosts > DAILY_BUDGET) {
  alert('Budget exceeded');
}
```

---

## 🔄 Token Generation & Rotation

### How to Generate a New Token

**Step 1: Go to Meta Developer Console**
1. Visit: https://developers.facebook.com
2. Navigate to Your App → Settings → Basic
3. Find "Access Tokens" section

**Step 2: Create System User Token**
```
App Roles > System Users
  → Create System User (Type: System)
  → Generate Token for this user
```

**Step 3: Configure Token Permissions**
Required permissions:
- `whatsapp_business_messaging`
- `whatsapp_business_account_access`
- `business_management`

**Step 4: Store Securely**
```bash
# In server/.env
WHATSAPP_ACCESS_TOKEN=EAA...your_token_here...
```

### Token Rotation Implementation

```javascript
// File: server/services/tokenRotation.js

import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const TOKEN_ROTATION_DAYS = 30;

class TokenManager {
  constructor() {
    this.currentToken = process.env.WHATSAPP_ACCESS_TOKEN;
    this.tokenCreatedAt = new Date();
    this.rotationScheduled = false;
  }

  /**
   * Check if token needs rotation
   */
  async checkTokenHealth() {
    try {
      const response = await axios.get(
        `https://graph.instagram.com/v18.0/me?access_token=${this.currentToken}`
      );
      
      console.log('✓ Token is valid');
      this.scheduleRotation();
      return { valid: true };
    } catch (error) {
      console.error('✗ Token validation failed:', error.message);
      return { valid: false, error: error.message };
    }
  }

  /**
   * Schedule automatic token rotation
   */
  scheduleRotation() {
    if (this.rotationScheduled) return;
    
    const rotationTime = TOKEN_ROTATION_DAYS * 24 * 60 * 60 * 1000; // ms
    
    setTimeout(() => {
      console.log('⏰ Token rotation time reached');
      this.notifyRotationNeeded();
    }, rotationTime);
    
    this.rotationScheduled = true;
  }

  /**
   * Notify admin to rotate token
   */
  async notifyRotationNeeded() {
    // Send email/slack/dashboard notification
    console.warn('⚠️  Please rotate your WhatsApp API token');
    // Implement your notification logic
  }

  /**
   * Revoke old token
   */
  async revokeToken(tokenToRevoke) {
    try {
      // Note: Facebook doesn't provide a direct revoke endpoint
      // Instead, use Business Manager UI or regenerate in System User
      console.log('Token revoked from Business Manager');
      return { revoked: true };
    } catch (error) {
      console.error('Failed to revoke token:', error);
      return { revoked: false, error: error.message };
    }
  }

  /**
   * Update token
   */
  updateToken(newToken) {
    this.currentToken = newToken;
    this.tokenCreatedAt = new Date();
    process.env.WHATSAPP_ACCESS_TOKEN = newToken;
    console.log('✓ Token updated successfully');
  }
}

export default new TokenManager();
```

### Integrate Token Health Check

```javascript
// In server/index.js
import tokenManager from './services/tokenRotation.js';

// Check token health on startup
tokenManager.checkTokenHealth();

// Check periodically (every 24 hours)
setInterval(() => {
  tokenManager.checkTokenHealth();
}, 24 * 60 * 60 * 1000);
```

---

## 📈 Monitoring & Analytics

### Track API Costs in Your App

```javascript
// File: server/services/costTracker.js

class CostTracker {
  constructor() {
    this.costs = {
      daily: 0,
      monthly: 0,
      yearly: 0,
      byRegion: {},
    };
  }

  /**
   * Calculate cost per message
   */
  calculateMessageCost(region = 'US', isBusinessInitiated = true) {
    const rates = {
      'US': { business: 0.0263, customer: 0.0119 },
      'CA': { business: 0.0263, customer: 0.0119 },
      'EU': { business: 0.0280, customer: 0.0126 },
      'India': { business: 0.0119, customer: 0.0054 },
      'Brazil': { business: 0.0276, customer: 0.0124 },
    };

    const regionRate = rates[region] || rates['US'];
    return isBusinessInitiated ? regionRate.business : regionRate.customer;
  }

  /**
   * Track sent message
   */
  trackMessage(phoneNumber, region = 'US', isBusinessInitiated = true) {
    const cost = this.calculateMessageCost(region, isBusinessInitiated);
    
    this.costs.daily += cost;
    this.costs.monthly += cost;
    this.costs.yearly += cost;
    
    if (!this.costs.byRegion[region]) {
      this.costs.byRegion[region] = 0;
    }
    this.costs.byRegion[region] += cost;

    // Log to database
    this.logCost({
      phoneNumber,
      region,
      cost,
      timestamp: new Date(),
      type: isBusinessInitiated ? 'business' : 'customer',
    });
  }

  /**
   * Get cost report
   */
  getCostReport() {
    return {
      summary: {
        today: this.costs.daily.toFixed(2),
        month: this.costs.monthly.toFixed(2),
        year: this.costs.yearly.toFixed(2),
      },
      byRegion: Object.entries(this.costs.byRegion).reduce(
        (acc, [region, cost]) => ({
          ...acc,
          [region]: cost.toFixed(2),
        }),
        {}
      ),
      timestamp: new Date(),
    };
  }

  /**
   * Check if over budget
   */
  checkBudget(dailyBudget = 100) {
    if (this.costs.daily > dailyBudget) {
      return {
        exceeded: true,
        budget: dailyBudget,
        spent: this.costs.daily.toFixed(2),
        overage: (this.costs.daily - dailyBudget).toFixed(2),
      };
    }
    return { exceeded: false };
  }

  /**
   * Log cost to database
   */
  async logCost(data) {
    // Store in database for analytics
    // This would use your database connection
    console.log('💰 Cost logged:', data);
  }
}

export default new CostTracker();
```

### Add Cost Dashboard to UI

```javascript
// In client/src/pages/CostDashboard.jsx

import React, { useEffect, useState } from 'react';
import axios from 'axios';

function CostDashboard() {
  const [costs, setCosts] = useState(null);
  const [budget, setBudget] = useState(100);

  useEffect(() => {
    const fetchCosts = async () => {
      try {
        const response = await axios.get('/api/costs/report');
        setCosts(response.data);
      } catch (error) {
        console.error('Error fetching costs:', error);
      }
    };

    fetchCosts();
    // Refresh every hour
    const interval = setInterval(fetchCosts, 60 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  if (!costs) return <div>Loading...</div>;

  const isBudgetExceeded = parseFloat(costs.summary.today) > budget;

  return (
    <div className="cost-dashboard">
      <h1>💰 Cost Management</h1>
      
      <div className="cost-cards">
        <div className={`cost-card ${isBudgetExceeded ? 'exceeded' : ''}`}>
          <h3>Today's Spending</h3>
          <p className="cost-amount">${costs.summary.today}</p>
          <p className="budget">Daily Budget: ${budget}</p>
        </div>

        <div className="cost-card">
          <h3>This Month</h3>
          <p className="cost-amount">${costs.summary.month}</p>
        </div>

        <div className="cost-card">
          <h3>This Year</h3>
          <p className="cost-amount">${costs.summary.year}</p>
        </div>
      </div>

      <div className="regional-breakdown">
        <h2>Spending by Region</h2>
        {Object.entries(costs.byRegion).map(([region, cost]) => (
          <div key={region} className="region-row">
            <span>{region}</span>
            <span>${cost}</span>
          </div>
        ))}
      </div>

      {isBudgetExceeded && (
        <div className="alert alert-warning">
          ⚠️ You've exceeded your daily budget of ${budget}
        </div>
      )}
    </div>
  );
}

export default CostDashboard;
```

---

## 🚨 Cost Alerts & Budgeting

### Set Up Budget Alerts

```javascript
// File: server/services/budgetAlert.js

class BudgetAlert {
  constructor(dailyBudget = 100, monthlyBudget = 3000) {
    this.dailyBudget = dailyBudget;
    this.monthlyBudget = monthlyBudget;
    this.alerts = [];
  }

  /**
   * Check if spending is approaching budget
   */
  async checkBudgetStatus(currentDailySpend, currentMonthlySpend) {
    const dailyPercentage = (currentDailySpend / this.dailyBudget) * 100;
    const monthlyPercentage = (currentMonthlySpend / this.monthlyBudget) * 100;

    // 50% threshold
    if (dailyPercentage >= 50 && dailyPercentage < 75) {
      this.sendAlert('Daily budget 50% reached', dailyPercentage);
    }

    // 75% threshold
    if (dailyPercentage >= 75 && dailyPercentage < 100) {
      this.sendAlert('Daily budget 75% reached', dailyPercentage);
    }

    // 100% threshold
    if (dailyPercentage >= 100) {
      this.sendAlert('⚠️ Daily budget EXCEEDED!', dailyPercentage);
      this.pauseOperations(); // Stop sending messages
    }

    // Monthly alerts
    if (monthlyPercentage >= 100) {
      this.sendAlert('⚠️ Monthly budget EXCEEDED!', monthlyPercentage);
    }
  }

  /**
   * Send alert via email/SMS/Slack
   */
  async sendAlert(message, percentage) {
    console.log(`🚨 ${message} (${percentage.toFixed(1)}%)`);
    
    // Send email
    // await emailService.send({
    //   to: 'admin@company.com',
    //   subject: message,
    //   body: `Budget alert: ${percentage.toFixed(1)}%`
    // });
    
    // Send SMS
    // await smsService.send({
    //   to: '+1234567890',
    //   message: message
    // });
  }

  /**
   * Pause operations when budget exceeded
   */
  async pauseOperations() {
    console.log('⛔ Operations paused - budget exceeded');
    // Stop processing message queue
    // Set flags to prevent new API calls
  }
}

export default new BudgetAlert(100, 3000); // $100 daily, $3000 monthly
```

---

## 📋 Free Tier Checklist

Before going to production:

- [ ] Test with sandbox token
- [ ] Verify webhook configuration
- [ ] Test message sending/receiving
- [ ] Test response handlers
- [ ] Monitor sandbox API quotas
- [ ] Load test locally
- [ ] Security audit of token handling
- [ ] Database backup strategy
- [ ] Error handling for API failures
- [ ] Rate limiting strategy

---

## 🎯 Production Checklist

Before launching:

- [ ] Purchase production credits
- [ ] Configure production token
- [ ] Enable cost monitoring
- [ ] Set up budget alerts
- [ ] Enable automatic token rotation
- [ ] Configure SSL/HTTPS
- [ ] Set up logging
- [ ] Enable rate limiting
- [ ] Test with real phone numbers
- [ ] Configure webhook URL
- [ ] Set up backups
- [ ] Monitor costs daily

---

## 💡 Cost Reduction Ideas

1. **A/B Test Message Types**
   - Compare conversion rates
   - Only send high-performing messages

2. **Implement Opt-In Strategy**
   - Let customers choose message frequency
   - Reduces unnecessary messages

3. **Use Scheduled Sends**
   - Batch messages together
   - Optimize delivery times

4. **Implement Auto-Responders**
   - Free incoming messages
   - Build conversation engagement

5. **Regional Prioritization**
   - Focus on cheaper regions (India, Brazil)
   - Use templates for expensive regions

6. **Customer Segmentation**
   - Only message high-value customers
   - Prioritize conversion-focused messages

---

## 📞 Meta Support & Resources

- **Pricing Calculator**: https://www.whatsapp.com/business/pricing
- **API Docs**: https://developers.facebook.com/docs/whatsapp/cloud-api
- **Cost Overview**: https://developers.facebook.com/docs/whatsapp/cloud-api/get-started#pricing
- **Business Manager**: https://business.facebook.com

---

**Remember**: Start in sandbox mode, monitor costs carefully, and scale gradually! 📊💰

