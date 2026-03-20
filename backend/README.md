# Insurix Backend

## Node.js + Express.js API Server (Phase 2)

This directory will contain the backend service for Insurix.

### Planned Architecture

```
backend/
├── server.js                # Express app entry point
├── config/
│   └── db.js               # MongoDB connection
├── models/
│   ├── User.js             # Delivery partner profile
│   ├── Policy.js           # Insurance policy (weekly)
│   └── Claim.js            # Parametric claims
├── routes/
│   ├── auth.js             # Registration & login
│   ├── policy.js           # Policy creation & management
│   ├── claims.js           # Claim processing & payouts
│   └── risk.js             # Risk assessment endpoints
├── middleware/
│   ├── auth.js             # JWT authentication
│   └── fraud.js            # Fraud detection middleware
├── services/
│   ├── weatherService.js   # OpenWeatherMap integration
│   ├── riskEngine.js       # AI risk scoring proxy
│   ├── payoutService.js    # Razorpay integration
│   └── fraudDetector.js    # Rule-based fraud checks
└── utils/
    └── triggers.js         # Parametric trigger definitions
```

### Tech Stack
- **Runtime:** Node.js v18+
- **Framework:** Express.js
- **Database:** MongoDB (Mongoose ODM)
- **Auth:** JWT + bcrypt
- **Payments:** Razorpay SDK (test mode)
- **Weather:** OpenWeatherMap API
