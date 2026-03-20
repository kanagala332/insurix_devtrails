# 🛡️ Insurix – AI-Powered Income Protection for Gig Workers

<div align="centre">
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
**"Protecting Every Delivery, Powered by AI"**

*An AI-powered parametric insurance platform that protects delivery partners from income loss by automatically detecting disruptions and triggering instant payouts.*

[Live Demo](#-quick-start) · [Architecture](#-system-architecture) · [Features](#-key-features) · [How It Works](#-how-it-works)

</div>

---

## 📌 The Problem

India's **7.7 million+ platform-based delivery partners** (Zomato, Swiggy, Zepto, Amazon, Dunzo) are the backbone of our digital economy. Yet they face a critical vulnerability:

| Factor | Impact |
|--------|--------|
| 🌧️ **Extreme Weather** | Heavy rain, floods, heatwaves halt deliveries for hours/days |
| 🏭 **Severe Pollution** | AQI spikes make outdoor work dangerous and unviable |
| 🚧 **Social Disruptions** | Unplanned curfews, strikes, zone closures block access |
| 📉 **Income Loss** | **20–30% monthly earnings** lost to uncontrollable events |

> **The core issue:** Gig workers have **zero income protection** when external disruptions strike. They bear the full financial loss with no safety net — no employer coverage, no traditional insurance fits their cycle.

---

## 💡 Our Solution: Insurix

Insurix is a **parametric insurance platform** purpose-built for India's gig delivery workforce. Unlike traditional insurance that requires manual claims and weeks of processing, Insurix uses **AI + real-time data** to:

1. **Detect disruptions automatically** via weather APIs, pollution indices, and news feeds
2. **Trigger claims without human intervention** when parametric thresholds are breached
3. **Payout instantly** — money hits the worker's account within seconds

### What Makes Insurix Different?

| Traditional Insurance | Insurix |
|-----------------------|---------|
| Manual claim filing | ⚡ **Automatic claim triggering** |
| Weeks of processing | 💸 **Instant payout** (< 60 seconds) |
| Monthly/annual premiums | 📅 **Weekly pricing** (₹35–75/week) |
| Complex paperwork | 🤖 **AI handles everything** |
| Fixed pricing | 📊 **Dynamic risk-based premiums** |

---

## 🎯 Persona Focus

We focus on **Food Delivery Partners** (Zomato/Swiggy ecosystem):

- **Profile:** Ramesh, 28, delivers 25+ orders/day across Mumbai
- **Earnings:** ₹15,000–₹22,000/month
- **Risk:** Loses ₹3,000–₹5,000/month during monsoon season
- **Need:** Affordable, automatic income protection that fits his weekly payout cycle

### Covered Disruptions (Income Loss Only)

| Disruption | Trigger Condition | Payout |
|------------|-------------------|--------|
| 🌧️ Heavy Rainfall | > 50mm in 3 hours | ₹200–₹500/day |
| 🌡️ Extreme Heat | > 45°C sustained | ₹150–₹400/day |
| 🏭 Severe Pollution | AQI > 400 | ₹100–₹300/day |
| 🌊 Flooding | Water level > 300mm | ₹300–₹600/day |
| 🚧 Curfew/Strike | Official announcement | ₹200–₹500/day |

> ⚠️ **Exclusions:** Health, life, accidents, vehicle repairs are strictly excluded. We insure **income loss only**.

---

## ✨ Key Features

### 🧠 AI-Powered Risk Assessment
- **Dynamic weekly premium calculation** using ML models trained on weather patterns, location history, and delivery zone risk profiles
- **Predictive risk modeling** — forecasts disruption probability 7 days ahead
- Real-time risk score updates as conditions change

### 🔐 Intelligent Fraud Detection
- **GPS spoof detection** — validates location authenticity using movement pattern analysis
- **Weather cross-validation** — verifies claimed disruptions against multiple data sources
- **Duplicate claim prevention** — blockchain-grade dedup across all claims
- **Behavioral anomaly detection** — flags impossible movement patterns or claim frequency outliers

### ⚡ Parametric Automation
- **Real-time trigger monitoring** — continuously polls weather, AQI, and social disruption feeds
- **Zero-touch claim initiation** — breached threshold = automatic claim
- **Instant payout processing** — UPI/wallet credit within 60 seconds

### 📊 Analytics Dashboard
- Income protection metrics and history
- Risk trend visualization
- Earnings impact analysis (protected vs. unprotected)
- Weekly premium optimization suggestions

---

## 🏗️ System Architecture

```
┌───────────────────────────────────────────────────────┐
│                 INSURIX PLATFORM                       │
├─────────────┬────────────────┬────────────────────────┤
│  FRONTEND   │    BACKEND     │      AI SERVICE        │
│  React +    │   Node.js +    │    Python +            │
│  Tailwind   │   Express      │    Scikit-learn        │
│  Framer     │                │    Pandas              │
│  Motion     │                │    NumPy               │
├─────────────┴────────────────┴────────────────────────┤
│                    DATA LAYER                          │
│              MongoDB + Redis Cache                     │
├───────────────────────────────────────────────────────┤
│                 EXTERNAL APIs                          │
│  OpenWeather │ AQI API │ News API │ Razorpay (UPI)    │
└───────────────────────────────────────────────────────┘
```

### Data Flow

```
User Onboarding → Risk Profiling (AI) → Weekly Premium Quote
                                              ↓
Real-time Monitoring ← Weather/AQI APIs ← Trigger Thresholds
        ↓
Disruption Detected → Fraud Check (AI) → Claim Approved
                                              ↓
                                    Instant Payout (UPI/Wallet)
```

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React (Vite) + Tailwind CSS + Framer Motion | Premium Apple-level UI with smooth animations |
| **Backend** | Node.js + Express.js | REST APIs, business logic, webhook handlers |
| **AI/ML** | Python + Scikit-learn + Pandas + NumPy | Risk prediction, dynamic pricing, fraud detection |
| **Database** | MongoDB | Flexible NoSQL for user profiles, claims, policies |
| **Cache** | Redis | Real-time trigger state, session management |
| **Weather API** | OpenWeatherMap (Free tier / Mock) | Real-time weather data for parametric triggers |
| **Payments** | Razorpay (Test Mode / Mock) | UPI-based instant payouts |
| **Monitoring** | Custom analytics engine | Disruption tracking, claim metrics |

---

## 📱 Application Screens

### 1. 🔐 Onboarding
Clean, minimal multi-step form collecting:
- **Name** — personalized experience
- **City** — zone-based risk profiling
- **Delivery Type** — persona-specific coverage (Food/E-commerce/Grocery)

### 2. 📊 Dashboard
Card-based layout showing:
- **AI Risk Level** — real-time ML-computed risk (LOW / MEDIUM / HIGH)
- **Weekly Premium** — dynamic price based on current risk profile (₹50)
- **Weather Risk** — percentage likelihood of weather-based disruption (82%)
- **Coverage Status** — live indicator of active protection
- **Weekly Earnings Trend** — visual chart with protected vs. at-risk days

### 3. 🚨 Disruption Simulation
Interactive demo of the parametric trigger system:
- Step 1: 🌧️ **Heavy Rain Detected** — AI monitoring triggers weather alert
- Step 2: ⚙️ **Claim Initiated** — parametric trigger verified, automatic processing
- Step 3: 💸 **₹300 Credited Instantly** — payout sent to worker's account

### 4. 💳 Payout Confirmation
Apple-style success screen showing:
- ✅ Payment Successful
- ₹300 credited to your account
- Transaction details (claim type, trigger, processing time)
- **Protected by Insurix** branding

---

## 💰 Weekly Premium Model

Our pricing model is aligned with gig workers' **weekly payout cycles**:

```
Weekly Premium = Base Rate × Location Risk × Weather Factor × Claim History
```

| Parameter | Range | Description |
|-----------|-------|-------------|
| **Base Rate** | ₹25–₹40 | Varies by delivery segment |
| **Location Multiplier** | 0.8–1.5x | Based on zone flooding/heat history |
| **Weather Factor** | 0.9–1.8x | Current week's forecast risk |
| **Claim History** | 0.85–1.2x | NCD (No-Claim Discount) reward |
| **Final Weekly Premium** | **₹35–₹75** | Affordable for ₹15K–₹22K monthly earners |

### Affordability Validation
- Weekly premium: ₹50 → Monthly cost: ₹200
- Average monthly earnings: ₹18,000
- **Insurance cost: ~1.1% of income**
- Average monthly payout (monsoon): ₹1,200
- **ROI for workers: 6x return on premium**

---

## 🔐 Anti-Fraud Strategy

Fraud detection is **critical** for parametric insurance. Our multi-layered approach:

### Layer 1: Real-Time Validation
- **GPS Authenticity Check** — compare claimed location with device GPS trail; detect VPN/spoof apps
- **Weather Cross-Validation** — verify disruption against 3+ independent weather sources
- **Timestamp Validation** — claim times must align with actual disruption windows

### Layer 2: Pattern Analysis (ML)
- **Behavioral Profiling** — build baseline of normal claim patterns per user
- **Anomaly Detection** — flag statistical outliers (e.g., claims 3σ above mean frequency)
- **Cluster Analysis** — detect coordinated fraud rings filing similar claims

### Layer 3: Business Rules
- **Duplicate Prevention** — de-duplicate claims for same event/location/time window
- **Cooling Period** — minimum 24hr gap between consecutive claims
- **Velocity Checks** — maximum claims per week cap (prevents abuse)
- **Impossible Movement Detection** — flag if user claims in Mumbai and Delhi the same day

### Fraud Detection Pipeline
```
Claim Received → GPS Validation → Weather Cross-Check → Duplicate Check
                                                              ↓
                                              ML Anomaly Score → Approve/Flag/Reject
                                                              ↓
                                                    Human Review (if flagged)
```

---

## 🧠 AI/ML Integration Plan

### Phase 1 (Current): Rule-Based + Basic ML
- Logistic Regression for risk classification (LOW/MEDIUM/HIGH)
- Decision Tree for premium calculation
- Rule-based fraud flags (GPS mismatch, duplicates)

### Phase 2: Advanced ML
- Random Forest / XGBoost for multi-factor risk scoring
- Anomaly Detection (Isolation Forest) for fraud
- Time-series forecasting for predictive alerts (LSTM)

### Phase 3: Deep Learning
- Neural network for complex pattern recognition
- NLP for social disruption detection (news, social media)
- Reinforcement learning for premium optimization

### Training Data
| Source | Data Type | Usage |
|--------|-----------|-------|
| OpenWeatherMap | Historical weather | Risk model training |
| CPCB AQI Data | Pollution indices | Environmental trigger calibration |
| NDMA Alerts | Disaster records | Flood/cyclone trigger thresholds |
| Simulated user data | Delivery patterns | Behavioral baselines |

---

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- npm v9+

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/Insurix-DevTrails.git
cd Insurix-DevTrails

# Install frontend dependencies
cd frontend
npm install

# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📁 Project Structure

```
Insurix-DevTrails/
│
├── README.md                    # This file
│
├── frontend/                    # React + Vite application
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── main.jsx             # App entry point with routing
│       ├── App.jsx              # Route definitions + AnimatePresence
│       ├── index.css            # Design system (glassmorphism, animations)
│       └── pages/
│           ├── Onboarding.jsx   # Multi-step onboarding form
│           ├── Dashboard.jsx    # Risk cards + analytics dashboard
│           ├── Simulation.jsx   # Disruption simulation with rain FX
│           └── Payout.jsx       # Payment success confirmation
│
├── backend/                     # Node.js + Express (Phase 2)
│   └── README.md
│
└── docs/                        # Architecture & planning docs
    └── architecture.md
```

---

## 🗺️ Roadmap

### Phase 1 ✅ (Weeks 1–2) — Ideation & Foundation
- [x] Problem research and persona definition
- [x] Weekly premium model design
- [x] Tech stack selection and justification
- [x] Premium Apple-level frontend prototype
- [x] Disruption simulation with animated UX
- [x] Comprehensive documentation

### Phase 2 (Weeks 3–4) — Core Development
- [ ] Node.js backend with Express APIs
- [ ] MongoDB integration (user profiles, policies, claims)
- [ ] OpenWeatherMap API integration for real triggers
- [ ] Basic ML risk model (Scikit-learn)
- [ ] Razorpay sandbox payment integration

### Phase 3 (Weeks 5–6) — Intelligence & Polish
- [ ] Advanced fraud detection (Isolation Forest)
- [ ] Predictive disruption alerts
- [ ] Analytics dashboard with real metrics
- [ ] Performance optimization
- [ ] End-to-end testing
- [ ] Production deployment

---

## 🎬 Demo Video

> 📹 [Watch the 2-minute walkthrough](#) *(link to be added)*
---

## Why Insurix ?

| Criteria | Our Approach |
|----------|-------------|
| **Innovation** | First parametric insurance product designed for Indian gig workers |
| **Technical Depth** | AI risk scoring + multi-layer fraud detection + real-time triggers |
| **User Experience** | Apple-level premium UI with glassmorphism and smooth animations |
| **Market Fit** | Weekly pricing aligned with gig payout cycles; ₹50/week = 1.1% of income |
| **Scalability** | Persona-agnostic architecture — expand to e-commerce, grocery, logistics |
| **Impact** | Protects 7.7M+ workers from income volatility |

---

## 👥 Team

| BHANU PRAKASH ALLURI |
| VADLAPATLA KRISHNA ΜΟΗΑΝ |
| KANAGALA HARSHAVARDHAN |
| DHANEKULA HEMANTH KUMAR |
| KATHARI GIRISH KUMAR |
---

<div align="center">

**Built with ❤️ for India's Gig Workers**

🛡️ *Insurix — Because every delivery partner deserves a safety net*

</div>
