# 🚀 CivicSetu – AI Powered Smart Governance Platform

CivicSetu is a full-stack AI-driven civic complaint management system built using microservices architecture.  
It enables citizens to report issues, government officers to track complaints, and administrators to analyze trends using real-time dashboards and geospatial heatmaps.

---

## 🏗 Architecture Overview

Frontend → API Gateway → Microservices → PostgreSQL

### Tech Stack

- Frontend: React (Vite)
- Backend: Node.js + Express
- Database: PostgreSQL
- Authentication: JWT
- AI Layer: Rule-based NLP tagging + Sentiment detection
- Geo Visualization: Leaflet + OpenStreetMap
- Containerization: Docker + Docker Compose

---

## 📦 Microservices

| Service | Port | Description |
|----------|------|--------------|
| Auth Service | 5001 | JWT authentication & role-based access |
| Complaint Service | 5002 | Complaint submission + AI tagging |
| Routing Service | 5003 | Complaint routing logic |
| Analytics Service | 5004 | Dashboard stats & leaderboard |
| Gateway | 5000 | API routing layer |
| PostgreSQL | 5432 | Persistent database |

---

## 🤖 AI Features

- Auto-tagging complaints (Infrastructure, Water, Sanitation, etc.)
- Sentiment detection (Positive, Neutral, Negative)
- Geo-based complaint clustering
- Real-time dashboard statistics

---

## 🔐 Security

- JWT-based authentication
- Role-based authorization (Citizen / Officer / Admin)
- Protected backend routes

---

## 🗺 Geospatial Visualization

- Leaflet integration
- OpenStreetMap tiles (free)
- Complaint heatmap based on latitude & longitude

---

## 🐳 Running with Docker

### 1. Clone Repository

```bash
git clone https://github.com/Abhiii22/CIVICSETU.git
cd CIVICSETU