# 🌍 GeoScope — Geopolitics Intelligence Platform

A full-stack geopolitical intelligence platform that aggregates global news about tensions, wars, conflicts, and geopolitical shifts with real-time analysis, interactive maps, and ML-powered insights.

## 🛠 Tech Stack

| Layer | Technology |
|:---|:---|
| **Frontend** | React 18 + Vite + React Router + Leaflet.js + Chart.js |
| **Backend** | Node.js + Express 5 + Socket.io |
| **Database** | MongoDB (Mongoose ODM) + Redis (BullMQ) |
| **ML/NLP** | Python Flask + HuggingFace Transformers (DistilBERT) |
| **Auth** | JWT + bcrypt |
| **DevOps** | Docker + Docker Compose + GitHub Actions + Nginx |

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- MongoDB (local or Atlas)
- Redis (optional, for background jobs)
- Python 3.10+ (optional, for ML service)

### Development Setup

```bash
# Clone the repo
git clone <your-repo-url>
cd geoscope

# Frontend
cd client
npm install
npm run dev

# Backend (new terminal)
cd server
cp ../.env.example .env  # Edit with your values
npm install
npm run seed  # Seed demo data
npm run dev

# ML Service (optional, new terminal)
cd ml-service
pip install -r requirements.txt
python app.py
```

### Docker (Full Stack)

```bash
# Development (with hot-reload)
docker-compose -f docker-compose.dev.yml up --build

# Production
docker-compose up --build -d
```

## 📁 Project Structure

```
geoscope/
├── client/          # React + Vite frontend
├── server/          # Express API backend
├── ml-service/      # Python ML microservice
├── docker/          # Dockerfiles + Nginx config
├── .github/         # CI/CD workflows
└── docker-compose.yml
```

## 🔑 Environment Variables

Copy `.env.example` to `.env` in the server directory and fill in:

- `MONGO_URI` — MongoDB connection string
- `JWT_SECRET` — Secret key for JWT tokens
- `NEWSDATA_API_KEY` — NewsData.io API key (free tier)
- `CURRENTS_API_KEY` — Currents API key (free tier)

## 📊 Features

- **Interactive World Map** — Leaflet-based with severity-coded conflict markers
- **Live News Feed** — Real-time aggregation with filters and infinite scroll
- **Conflict Tracker** — Monitor wars, insurgencies, disputes with timelines
- **Analytics Dashboard** — Charts, sentiment analysis, region heatmaps
- **ML Sentiment Analysis** — DistilBERT-powered tone analysis
- **Breaking Alerts** — WebSocket push notifications
- **User Auth** — JWT-based registration and login
- **Bookmarks** — Save articles for later

## 👤 Demo Account

After seeding: `admin@geoscope.io` / `admin123`

## 📝 License

MIT
