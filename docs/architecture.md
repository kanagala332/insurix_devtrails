# Insurix – System Architecture

## High-Level Architecture

```mermaid
graph TD
    A[Delivery Partner<br>React App] --> B[API Gateway<br>Express.js]
    B --> C[Auth Service<br>JWT]
    B --> D[Risk Engine<br>Python ML]
    B --> E[Claims Processor<br>Parametric Triggers]
    B --> F[Payout Service<br>Razorpay]
    
    D --> G[(MongoDB<br>User/Policy/Claims)]
    E --> G
    
    D --> H[OpenWeather API]
    D --> I[AQI API]
    E --> H
    
    E --> J{Fraud Detection<br>ML + Rules}
    J -->|Approved| F
    J -->|Flagged| K[Manual Review]
    
    style A fill:#4F46E5,color:#fff
    style D fill:#22C55E,color:#fff
    style J fill:#F59E0B,color:#fff
```

## Parametric Trigger Flow

```mermaid
sequenceDiagram
    participant W as Weather API
    participant M as Monitor Service
    participant AI as AI Risk Engine
    participant C as Claims Processor
    participant F as Fraud Detector
    participant P as Payout Service
    participant U as User

    W->>M: Real-time weather data
    M->>AI: Evaluate trigger thresholds
    AI->>AI: Check: Rainfall > 50mm/3hr?
    AI->>C: Trigger breach confirmed
    C->>F: Validate claim
    F->>F: GPS check + weather cross-validation
    F->>C: Claim approved
    C->>P: Initiate payout
    P->>U: ₹300 credited via UPI
    P->>U: Push notification sent
```

## Data Model

```mermaid
erDiagram
    USER ||--o{ POLICY : has
    USER {
        string name
        string city
        string deliveryType
        string phone
        float riskScore
    }
    POLICY ||--o{ CLAIM : triggers
    POLICY {
        date startDate
        date endDate
        float weeklyPremium
        string status
        json coverageDetails
    }
    CLAIM {
        string triggerType
        float payoutAmount
        string status
        datetime triggeredAt
        json weatherData
        json fraudCheckResult
    }
```

## Infrastructure (Production)

| Component | Service | Notes |
|-----------|---------|-------|
| Frontend | Vercel / Netlify | CDN-backed, auto-deploy from GitHub |
| Backend | Railway / Render | Node.js auto-scaling |
| AI Service | Railway / AWS Lambda | Python microservice |
| Database | MongoDB Atlas | Free tier for prototype |
| Cache | Upstash Redis | Serverless Redis |
| Payments | Razorpay | Test mode for prototype |
