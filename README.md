# 🌍 CTAF Project Proposal Portal

> A web application for submitting, tracking, and reviewing Climate Technology Accelerator Fund (CTAF) project proposals across GGGI member countries.

![Status](https://img.shields.io/badge/status-in--development-yellow)
![Frontend](https://img.shields.io/badge/frontend-React-61DAFB?logo=react&logoColor=black)
![Backend](https://img.shields.io/badge/backend-FastAPI-009688?logo=fastapi&logoColor=white)
![Storage](https://img.shields.io/badge/storage-JSON-lightgrey)
![License](https://img.shields.io/badge/license-MIT-blue)

---

## 📖 Overview

The CTAF Portal lets registered users submit climate technology project proposals through a structured form, browse and filter previously submitted proposals, and manage them through full CRUD operations — all behind a simple authentication layer.

## ✨ Features

- 🔐 **Authentication** — signup / login, credentials stored in a JSON-backed user store
- 📝 **Structured proposal form** — project name, target GGGI country, technology category, budget, start date, summary (with live character counter)
- ✅ **Validation** — required fields, positive budget, character limits, inline error messages
- 📋 **List view** — table of all proposals with filters by country and technology category
- 🔍 **Detail view** — click any proposal to see the full record
- 🗑️ **Delete** — with confirmation prompt
- ✏️ **Edit** — update an existing proposal
- 🌗 **Light / Dark mode** toggle
- 🧭 **Navigation bar** across all pages
- 🎨 Clean, professional, light-first design

## 🛠️ Tech Stack

| Layer     | Technology                          |
|-----------|--------------------------------------|
| Frontend  | React (via Node.js / npm)            |
| Backend   | FastAPI (Python)                     |
| Storage   | JSON files (no database required)   |
| Auth      | JWT-based session tokens             |

## 📁 Folder Structure

```
ctaf-project/
├── frontend/                      # React application
│   ├── public/
│   ├── src/
│   │   ├── components/            # Navbar, ProposalForm, ProposalList, etc.
│   │   ├── pages/                 # Landing, Login, Signup, Dashboard, etc.
│   │   ├── context/                # AuthContext, ThemeContext
│   │   ├── styles/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── index.js
│   └── package.json
│
├── backend/                        # FastAPI application
│   ├── app/
│   │   ├── main.py                 # App entry point
│   │   ├── routers/                # auth.py, proposals.py
│   │   ├── models/                 # Data models
│   │   ├── schemas/                # Pydantic request/response schemas
│   │   ├── services/               # storage.py — JSON read/write logic
│   │   ├── utils/                  # security.py — hashing, JWT
│   │   └── data/                   # users.json, proposals.json
│   └── requirements.txt
│
├── docs/
│   └── ai-prompt-notes.md          # AI tool usage notes for submission
│
├── .gitignore
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18.x and npm
- Python ≥ 3.10

### 1. Clone the repository
```bash
git clone <repo-url>
cd ctaf-project
```

### 2. Backend setup (FastAPI)
```bash
cd backend
python -m venv venv

# Activate the virtual environment
source venv/bin/activate        # macOS / Linux
venv\Scripts\activate           # Windows

pip install -r requirements.txt

# Run the API server
uvicorn app.main:app --reload --port 8000
```
The API will be available at `http://localhost:8000` (docs at `http://localhost:8000/docs`).

### 3. Frontend setup (React)
```bash
cd frontend
npm install
npm start
```
The app will be available at `http://localhost:3000`.

## 🔑 Environment Variables

**backend/.env**
```
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60
```

**frontend/.env**
```
REACT_APP_API_URL=http://localhost:8000
```

## 📡 API Endpoints (planned)

| Method | Endpoint                  | Description                    |
|--------|----------------------------|--------------------------------|
| POST   | `/auth/signup`              | Register a new user            |
| POST   | `/auth/login`                | Authenticate and get JWT        |
| GET    | `/proposals`                 | List all proposals (with filters) |
| POST   | `/proposals`                 | Create a new proposal          |
| GET    | `/proposals/{id}`            | Get proposal detail            |
| PUT    | `/proposals/{id}`            | Edit a proposal                |
| DELETE | `/proposals/{id}`            | Delete a proposal              |

## 🤖 AI Tool Usage

See [`docs/ai-prompt-notes.md`](docs/ai-prompt-notes.md) for the key prompts used during development and notes on what was modified vs. used as-is.

## 📄 License

MIT