🛰️ SAR Earth Insights Platform

NASA Space Apps Challenge 2025 - Through the Radar Looking Glass

A comprehensive platform leveraging Synthetic Aperture Radar (SAR) technology to monitor and analyze critical Earth processes including land subsidence, glacier retreat, and agricultural health.

🌟 Features
🏙️ Land Subsidence Monitoring

Real-time displacement tracking with millimeter precision
Risk assessment for urban infrastructure
Predictive modeling for future subsidence trends
Alert system for critical areas

🏔️ Glacier Retreat Analysis

Time-series tracking of glacier boundaries
Mass balance calculations and retreat rates
Climate impact assessment
Future projection models up to 50 years

🌾 Agricultural Intelligence

Soil moisture monitoring from SAR backscatter
Crop health assessment using vegetation indices
Irrigation recommendations based on real-time data
Yield prediction for precision farming


🏗️ Architecture
┌─────────────────────────────────────────────────────────┐
│                     Frontend (React)                     │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐    │
│  │  Dashboard  │  │  Subsidence │  │   Glacier   │    │
│  └─────────────┘  └─────────────┘  └─────────────┘    │
└────────────────────────┬────────────────────────────────┘
                         │ REST API
┌────────────────────────┴────────────────────────────────┐
│              Backend API (Node.js/Express)              │
│  ┌──────────┐  ┌──────────┐  ┌──────────────────┐     │
│  │  Routes  │  │  Models  │  │  Middleware      │     │
│  └──────────┘  └──────────┘  └──────────────────┘     │
└────────┬──────────────────────┬────────────────────────┘
         │                      │
    ┌────┴────┐          ┌──────┴──────┐
    │ MongoDB │          │   Python    │
    │         │          │   Service   │
    └─────────┘          └──────┬──────┘
                                │
                         ┌──────┴──────┐
                         │ SAR Processing│
                         │  ML Models    │
                         │ NASA API      │
                         └───────────────┘

🚀 Quick Start
Prerequisites

Node.js v18+ (Download)
Python 3.9+ (Download)
MongoDB 6+ (Download)
Docker (optional, Download)

Installation
Method 1: Docker (Recommended)
bash# Clone the repository
git clone https://github.com/your-username/sar-earth-insights.git
cd sar-earth-insights

# Start all services
docker-compose up --build

# Access the application
# Frontend: http://localhost:3000
# Backend: http://localhost:5000
# Python Service: http://localhost:8000
Method 2: Manual Setup
1. Setup MongoDB
bash# Start MongoDB
mongod --dbpath /path/to/your/data
2. Setup Backend
bashcd backend
npm install
cp .env.example .env
# Edit .env with your configuration
npm run dev
3. Setup Python Service
bashcd python-service
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python app/main.py
4. Setup Frontend
bashcd frontend
npm install
npm start

🔧 Configuration
Backend Environment Variables
Create backend/.env:
env# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/sar_earth_db

# Security
JWT_SECRET=your_super_secret_jwt_key_change_in_production

# External APIs
NASA_API_KEY=DEMO_KEY
SENTINEL_API_USER=your_copernicus_username
SENTINEL_API_PASSWORD=your_copernicus_password

# Microservices
PYTHON_SERVICE_URL=http://localhost:8000

# CORS
ALLOWED_ORIGINS=http://localhost:3000
Frontend Environment Variables
Create frontend/.env:
envREACT_APP_API_URL=http://localhost:5000/api
REACT_APP_MAPBOX_TOKEN=your_mapbox_token_optional

📊 API Documentation
Subsidence Endpoints
Get All Locations
httpGET /api/subsidence/locations
Response:
json{
  "success": true,
  "data": [
    {
      "_id": "...",
      "location": {
        "type": "Point",
        "coordinates": [106.8456, -6.2088]
      },
      "displacement": -65.5,
      "velocity": -45.2,
      "riskLevel": "critical"
    }
  ]
}
Analyze Location
httpPOST /api/subsidence/analyze
Content-Type: application/json

{
  "latitude": -6.2088,
  "longitude": 106.8456,
  "startDate": "2024-01-01",
  "endDate": "2024-12-31"
}
Glacier Endpoints
Get Glacier List
httpGET /api/glacier/list
Analyze Glacier
httpPOST /api/glacier/analyze
Content-Type: application/json

{
  "glacierName": "Gangotri Glacier",
  "polygonCoords": [...],
  "startDate": "2024-01-01",
  "endDate": "2024-12-31"
}
Agriculture Endpoints
Get Farm List
httpGET /api/agriculture/farms
Analyze Farm
httpPOST /api/agriculture/analyze
Content-Type: application/json

{
  "farmId": "...",
  "date": "2024-10-05"
}

🧪 Testing
Backend Tests
bashcd backend
npm test
Frontend Tests
bashcd frontend
npm test
Python Service Tests
bashcd python-service
pytest

📦 Project Structure
sar-earth-insights/
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   └── manifest.json
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── SubsidenceMap.jsx
│   │   │   ├── GlacierTracker.jsx
│   │   │   └── AgriMonitor.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   └── index.js
│   ├── package.json
│   └── tailwind.config.js
│
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   │   ├── subsidence.js
│   │   │   ├── glacier.js
│   │   │   └── agriculture.js
│   │   ├── models/
│   │   │   ├── SubsidenceData.js
│   │   │   ├── GlacierData.js
│   │   │   └── FarmData.js
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   └── server.js
│   ├── package.json
│   └── .env.example
│
├── python-service/
│   ├── app/
│   │   ├── processors/
│   │   │   ├── sar_processor.py
│   │   │   ├── insar_analyzer.py
│   │   │   └── ml_predictor.py
│   │   └── main.py
│   ├── requirements.txt
│   └── Dockerfile
│
├── docker-compose.yml
├── README.md
└── DEPLOYMENT.md

🌐 Deployment
Deploy to Heroku
bash# Install Heroku CLI
curl https://cli-assets.heroku.com/install.sh | sh

# Login
heroku login

# Create apps
heroku create sar-backend
heroku create sar-frontend

# Deploy backend
cd backend
git push heroku main

# Deploy frontend
cd ../frontend
git push heroku main
Deploy to AWS
See DEPLOYMENT.md for detailed AWS deployment guide.
Deploy to DigitalOcean
bash# Using Docker on DigitalOcean Droplet
docker-compose up -d

🎯 NASA Space Apps Challenge Submission
Project Highlights
✅ Complete Implementation - Full-stack working application
✅ Real SAR Data Integration - Sentinel-1 and NASA EarthData
✅ Three Major Use Cases - Subsidence, Glaciers, Agriculture
✅ Machine Learning - Predictive models and trend analysis
✅ Professional UI/UX - Modern, responsive design
✅ Scalable Architecture - Microservices with Docker
✅ Social Impact - Direct benefits for cities, climate science, and farmers
✅ Innovation - Novel applications of SAR technology
