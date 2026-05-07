<div align="center">

# 🌍 GeoScope — Geopolitics Intelligence Platform

### Real-Time Global Conflict Tracking & AI-Powered Geopolitical Analysis

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev)
[![Node.js](https://img.shields.io/badge/Node.js-20+-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org)
[![MongoDB](https://img.shields.io/badge/MongoDB-7.0-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://mongodb.com)
[![Socket.io](https://img.shields.io/badge/Socket.io-4.8-010101?style=for-the-badge&logo=socket.io&logoColor=white)](https://socket.io)
[![Python](https://img.shields.io/badge/Python-3.12-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://docker.com)
[![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)

<br/>

**GeoScope** is a production-grade, full-stack intelligence platform that aggregates, analyzes, and visualizes global geopolitical events in real-time. Built with the MERN stack, powered by ML-driven sentiment analysis, and delivered through a stunning glassmorphism dark UI.

<br/>

[🚀 Live Demo](#) · [📖 Documentation](#architecture) · [🐛 Report Bug](../../issues) · [✨ Request Feature](../../issues)

</div>

---

## 📸 Screenshots

<table>
<tr>
<td width="50%">

### 🏠 Landing Page
Dark glassmorphism hero with animated gradient text, real-time stat counters, and feature showcase.

</td>
<td width="50%">

### 📊 Intelligence Dashboard
Interactive Chart.js visualizations — trend lines, sentiment donuts, category breakdowns, and top threat rankings.

</td>
</tr>
<tr>
<td width="50%">

### 🗺️ Global Conflict Map
Leaflet.js dark-themed map with severity-coded circle markers for 12+ active global hotspots.

</td>
<td width="50%">

### 📰 Live News Feed
Filterable card grid with sentiment badges, region tags, source attribution, and real-time updates.

</td>
</tr>
</table>

---

## ⚡ Key Features

| Feature | Description |
|:---|:---|
| 🔴 **Real-Time Live Ticker** | Socket.io-powered breaking news feed updating every 3 seconds with severity indicators |
| 🗺️ **Interactive World Map** | Leaflet.js dark-themed map with severity-coded markers across every continent |
| 📊 **Analytics Dashboard** | Chart.js visualizations — line trends, donut charts, bar graphs, and top threat rankings |
| 📰 **Live News Feed** | Filterable by region, category, and sentiment with card-based layout |
| ⚔️ **Conflict Tracker** | Monitor wars, insurgencies, territorial disputes with severity scores and timelines |
| 🤖 **ML Sentiment Analysis** | HuggingFace DistilBERT models for tone analysis with rule-based fallback |
| 🔔 **Breaking Alerts** | WebSocket push notifications for critical geopolitical developments |
| 🔐 **JWT Authentication** | Secure registration, login, and role-based access control |
| 📱 **Responsive Design** | Dark glassmorphism UI that works beautifully on all screen sizes |
| 🐳 **Dockerized** | 5-service Docker Compose stack with Nginx reverse proxy |
| 🔄 **CI/CD Pipeline** | GitHub Actions for automated testing, building, and deployment |

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        NGINX REVERSE PROXY                       │
│                     (Load Balancing + SSL)                        │
└───────────┬──────────────────┬──────────────────┬────────────────┘
            │                  │                  │
   ┌────────▼────────┐ ┌──────▼──────┐ ┌─────────▼─────────┐
   │  REACT FRONTEND  │ │ EXPRESS API  │ │  FLASK ML SERVICE  │
   │   (Port 5173)    │ │ (Port 5000)  │ │   (Port 5001)      │
   │                  │ │              │ │                    │
   │ • React 18       │ │ • REST API   │ │ • Sentiment        │
   │ • Vite           │ │ • Socket.io  │ │ • Classification   │
   │ • React Router   │ │ • JWT Auth   │ │ • Summarization    │
   │ • Leaflet Maps   │ │ • Rate Limit │ │ • HuggingFace      │
   │ • Chart.js       │ │ • CORS       │ │ • DistilBERT       │
   │ • Socket.io      │ │ • Winston    │ │ • Fallback Rules   │
   └──────────────────┘ └──────┬───────┘ └────────────────────┘
                               │
              ┌────────────────┼────────────────┐
              │                │                │
       ┌──────▼──────┐ ┌──────▼──────┐ ┌───────▼───────┐
       │   MongoDB    │ │    Redis     │ │  News APIs     │
       │   (Atlas)    │ │  (BullMQ)    │ │ (NewsData.io)  │
       │              │ │              │ │ (Currents API) │
       └──────────────┘ └──────────────┘ └───────────────┘
```

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|:---|:---|
| **React 18** | Component-based UI with hooks |
| **Vite** | Lightning-fast build tool |
| **React Router 7** | Client-side routing |
| **Leaflet.js** | Interactive world map |
| **Chart.js** | Dashboard visualizations |
| **Socket.io Client** | Real-time WebSocket events |
| **Axios** | HTTP client for API calls |
| **React Icons (Feather)** | Consistent iconography |

### Backend
| Technology | Purpose |
|:---|:---|
| **Node.js 20** | Server runtime |
| **Express 5** | REST API framework |
| **MongoDB + Mongoose** | Document database + ODM |
| **Socket.io** | Real-time bidirectional events |
| **JWT + bcrypt** | Authentication & encryption |
| **Winston** | Structured logging |
| **Helmet + CORS** | Security middleware |
| **express-rate-limit** | API rate limiting |

### ML/NLP Microservice
| Technology | Purpose |
|:---|:---|
| **Python 3.12** | ML runtime |
| **Flask** | Lightweight API |
| **HuggingFace Transformers** | Pre-trained NLP models |
| **DistilBERT** | Sentiment analysis |
| **BART (facebook/bart-large-mnli)** | Zero-shot conflict classification |

### DevOps
| Technology | Purpose |
|:---|:---|
| **Docker + Docker Compose** | Containerized deployment |
| **Nginx** | Reverse proxy + static files |
| **GitHub Actions** | CI/CD pipeline |
| **MongoDB Atlas** | Cloud database (or in-memory fallback) |

---

## 🚀 Quick Start

### Prerequisites
- **Node.js 20+** ([download](https://nodejs.org))
- **Python 3.10+** ([download](https://python.org)) — optional, for ML service
- **MongoDB** — optional, uses in-memory fallback automatically

### 1. Clone & Install

```bash
git clone https://github.com/coder2004-bhavya/geoscope.git
cd geoscope

# Install frontend
cd client && npm install

# Install backend
cd ../server && npm install
```

### 2. Start the Application

```bash
# Terminal 1 — Backend (auto-starts in-memory MongoDB + seeds demo data)
cd server
node server.js

# Terminal 2 — Frontend
cd client
npm run dev
```

### 3. Open in Browser

```
http://localhost:5173
```

> **That's it!** The backend automatically creates an in-memory database with 11 conflicts, 15 articles, and 4 live alerts. The real-time simulation engine starts immediately.

### Demo Account
```
Email:    admin@geoscope.io
Password: admin123
```

---

## 🐳 Docker Deployment

```bash
# Development (with hot-reload)
docker-compose -f docker-compose.dev.yml up --build

# Production
docker-compose up --build -d
```

---

## 📁 Project Structure

```
geoscope/
├── client/                     # React + Vite Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout/         # Navbar, Sidebar
│   │   │   └── LiveTicker/     # Real-time event ticker
│   │   ├── context/            # Auth context provider
│   │   ├── hooks/              # Socket.io hooks
│   │   ├── pages/              # Landing, Dashboard, Feed, Map, Conflicts, Auth
│   │   ├── services/           # Axios API layer
│   │   └── index.css           # Global design system
│   └── package.json
│
├── server/                     # Express API Backend
│   ├── config/                 # MongoDB, Redis connections
│   ├── controllers/            # Auth, News, Conflicts, Dashboard
│   ├── middleware/             # JWT auth, error handling
│   ├── models/                 # User, Article, Conflict, Alert
│   ├── routes/                 # API route definitions
│   ├── services/               # News ingestion, real-time simulation
│   ├── sockets/                # Socket.io event handlers
│   ├── utils/                  # Logger
│   └── server.js               # Entry point
│
├── ml-service/                 # Python Flask ML Microservice
│   ├── app.py                  # Sentiment, classification, summarization
│   └── requirements.txt
│
├── docker/                     # Docker configuration
│   ├── client.Dockerfile
│   ├── server.Dockerfile
│   ├── ml.Dockerfile
│   └── nginx.conf
│
├── .github/workflows/          # CI/CD pipelines
│   ├── ci.yml
│   └── deploy.yml
│
├── docker-compose.yml          # Production compose
├── docker-compose.dev.yml      # Development compose
└── README.md
```

---

## 🔑 Environment Variables

Create `server/.env` with:

```env
# MongoDB (leave default for in-memory auto-setup)
MONGO_URI=mongodb://localhost:27017/geoscope

# JWT Authentication
JWT_SECRET=your-secret-key-here
JWT_EXPIRE=7d

# News APIs (optional — for live news ingestion)
NEWSDATA_API_KEY=          # https://newsdata.io (free)
CURRENTS_API_KEY=          # https://currentsapi.services (free)

# Server
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

---

## 🌐 API Endpoints

### Authentication
| Method | Endpoint | Description |
|:---|:---|:---|
| `POST` | `/api/auth/register` | Register new user |
| `POST` | `/api/auth/login` | Login & get JWT token |
| `GET` | `/api/auth/me` | Get current user profile |

### News Articles
| Method | Endpoint | Description |
|:---|:---|:---|
| `GET` | `/api/news` | Get articles (filterable) |
| `GET` | `/api/news/:id` | Get single article |
| `POST` | `/api/news/:id/bookmark` | Toggle bookmark |

### Conflicts
| Method | Endpoint | Description |
|:---|:---|:---|
| `GET` | `/api/conflicts` | Get all conflicts |
| `GET` | `/api/conflicts/hotspots` | Get map hotspot data |

### Dashboard
| Method | Endpoint | Description |
|:---|:---|:---|
| `GET` | `/api/dashboard/stats` | Aggregated analytics |
| `GET` | `/api/health` | Server health check |

### WebSocket Events
| Event | Direction | Description |
|:---|:---|:---|
| `live:event` | Server → Client | New intelligence event (every 3-5s) |
| `live:stats` | Server → Client | Updated stats (every 2s) |
| `live:conflict-update` | Server → Client | Conflict status change (every 8-12s) |
| `live:breaking` | Server → Client | Critical breaking alert (every 20-40s) |

---

## 📊 Data Coverage

### Tracked Conflicts (11+)
- 🇷🇺🇺🇦 Russia-Ukraine War
- 🇮🇱🇵🇸 Israel-Palestine Conflict
- 🇸🇩 Sudan Civil War
- 🇨🇳🇹🇼 Taiwan Strait Tensions
- 🇲🇲 Myanmar Civil War
- 🇾🇪 Yemen Conflict
- 🇮🇳🇵🇰 India-Pakistan Tensions
- 🇰🇵 North Korea Nuclear Threat
- 🌊 South China Sea Disputes
- 🇮🇷 Iran Nuclear Standoff
- 🌍 Sahel Insurgency

### News Categories
`war` · `diplomacy` · `sanctions` · `terrorism` · `cyber` · `military` · `nuclear` · `humanitarian` · `trade` · `election` · `territorial`

### Monitored Regions
`Middle East` · `Europe` · `East Asia` · `South Asia` · `Africa` · `Southeast Asia` · `North America` · `South America` · `Global`

---

## 🧠 ML Pipeline

```
Input Text → DistilBERT Sentiment → BART Classifier → Category + Score
                    ↓                       ↓
              sentiment: {              type: "war"
                score: -0.72,           confidence: 0.89
                label: "negative"
              }
```

**Fallback**: When ML models are unavailable, rule-based keyword matching ensures sentiment analysis continues working with zero downtime.

---

## ☁️ Cloud Deployment

### Render.com (Recommended — Free Tier)

1. Push to GitHub
2. Connect repo to Render
3. Create **Web Service** for backend (`server/`)
4. Create **Static Site** for frontend (`client/`)
5. Add environment variables in Render dashboard

### Docker (Any Cloud)

```bash
docker-compose up --build -d
```

Works on AWS EC2, DigitalOcean, Google Cloud, Azure, or any Docker host.

---

## 🤝 Contributing

1. Fork the repo
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.

---

<div align="center">

**Built with ❤️ for global intelligence and awareness**

⭐ Star this repo if you find it useful!

</div>
