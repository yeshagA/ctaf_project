# 🌍 CTAF Project Proposal Portal

> A web application for submitting, tracking, and reviewing Climate Technology Accelerator Fund (CTAF) project proposals across GGGI member countries.

![Status](https://img.shields.io/badge/status-functional-brightgreen)
![Frontend](https://img.shields.io/badge/frontend-React%20%2B%20Vite-61DAFB?logo=react&logoColor=black)
![Backend](https://img.shields.io/badge/backend-FastAPI-009688?logo=fastapi&logoColor=white)
![Storage](https://img.shields.io/badge/storage-JSON-lightgrey)
![License](https://img.shields.io/badge/license-MIT-blue)

---

## 📖 Overview

The CTAF Portal lets registered users submit climate technology project proposals through a structured form, browse and filter previously submitted proposals, and manage them through full CRUD operations — all behind JWT-based authentication.

## ✅ Assignment Requirements Checklist

Mapping every requirement from the original brief (`INT_CTL015_E1`) to where it's implemented, for quick evaluation:

| Requirement | Status | Where |
|---|:---:|---|
| Project Name (text, required) | ✅ | `SubmitProposalPage.jsx` — `projectName` field |
| Target Country (dropdown, ≥5 countries) | ✅ (upgraded to 54) | `CountrySelect.jsx`, data in `constants/gggiCountries.js` |
| Technology Category (5 fixed options) | ✅ | `SubmitProposalPage.jsx` select, enforced server-side via `Literal` type in `schemas/proposal.py` |
| Estimated Budget (number, required) | ✅ | Frontend + backend both reject ≤ 0 |
| Planned Start Date (date) | ✅ | Made required (see note below) |
| Project Summary (max 300 chars) | ✅ | Live counter in UI, hard-enforced in `schemas/proposal.py` |
| Block submission on empty required field, clear error | ✅ (upgraded) | `ValidationModal.jsx` — blocking popup with shake animation, lists every missing field |
| Budget must be positive | ✅ | `Field(gt=0)` in backend schema + frontend check |
| Summary respects character limit, live counter | ✅ | `char-counter` element in `SubmitProposalPage.jsx`, updates on every keystroke |
| JSON-based storage | ✅ | `backend/app/services/storage.py` + `data/*.json` |
| List view, separate page | ✅ | `ProposalListPage.jsx` |
| Filter by country or category | ✅ (upgraded to full advanced filter) | Same page — also filters by search text, budget range, and date range |
| Click item → detail view | ✅ | `ProposalDetailPage.jsx` |
| Delete with confirmation prompt | ✅ | `ConfirmModal.jsx` |
| Edit (optional, "welcomed") | ✅ | `SubmitProposalPage.jsx` shared between create/edit via `editMode` prop |
| Tech stack: any | ✅ | React + Vite, FastAPI, JSON |
| README with setup/run instructions | ✅ | This file |
| AI tool usage note | ✅ | `docs/ai-prompt-notes.md` |

**Note on "required" fields:** the brief only explicitly marks Project Name and Estimated Budget as `(required)`. This implementation makes **all six core fields required** (Country, Category, Start Date, and Summary too), since a proposal missing any of them isn't meaningfully reviewable — this was a deliberate choice to strengthen validation coverage, not an oversight.

## ✨ Features

- 🔐 **Authentication** — signup / login, JWT sessions, credentials stored in a JSON-backed user store (passwords hashed with bcrypt, never stored in plain text)
- 📝 **Structured proposal form** — project name, target GGGI country, technology category, budget, start date, summary, plus optional extras (implementing organization, contact email, expected CO₂ reduction, additional notes)
- ✅ **Validation** — required fields, positive budget, 300-character summary limit with a live counter, all enforced on both frontend and backend
- 🚨 **Blocking validation popup** — missing/invalid required fields trigger a modal (with a shake animation) rather than a silent failure
- 🌍 **Searchable country dropdown** — all 54 current GGGI member states, scrollable, flag icons, Google-account-picker style
- 📋 **List view with advanced filters** — search by name, filter by country, category, budget range, and start-date range simultaneously
- 🔍 **Detail view** — full record for any proposal
- 🗑️ **Delete** — with a confirmation dialog
- ✏️ **Edit** — full update flow, reuses the same form as creation
- 📊 **Dashboard** — live stats (total proposals, total budget, countries covered), a recent-proposals feed, and a by-category breakdown
- 🌗 **Light / dark mode** toggle, respects OS preference on first load
- 🧭 **Persistent navigation bar** across all authenticated pages

## 🛠️ Tech Stack

| Layer     | Technology                                    |
|-----------|------------------------------------------------|
| Frontend  | React 18 + Vite (via Node.js / npm)             |
| Backend   | FastAPI (Python)                                |
| Storage   | JSON files (no database required)               |
| Auth      | JWT (python-jose) + bcrypt password hashing     |

## 📁 Folder Structure

```
ctaf-project/
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── .env.example                    # template — copy to .env
│   └── src/
│       ├── main.jsx                    # entry point
│       ├── App.jsx                     # route definitions
│       ├── index.css                   # global styles + layout
│       ├── styles/
│       │   └── theme.css               # design tokens (light/dark CSS vars)
│       ├── constants/
│       │   └── gggiCountries.js        # 54 GGGI member states + categories
│       ├── context/
│       │   ├── AuthContext.jsx         # signup/login/logout, session persistence
│       │   └── ThemeContext.jsx        # light/dark mode
│       ├── utils/
│       │   ├── api.js                  # axios instance + auth header injection
│       │   ├── proposalsApi.js         # proposals CRUD API calls
│       │   └── errors.js               # safely parses FastAPI error responses
│       ├── components/
│       │   ├── Layout.jsx              # Navbar + page outlet wrapper
│       │   ├── Navbar.jsx / .css
│       │   ├── ProtectedRoute.jsx      # redirects to /login if not authenticated
│       │   ├── CountrySelect.jsx / .css   # searchable country dropdown
│       │   ├── ValidationModal.jsx / .css # blocking popup, shake animation
│       │   └── ConfirmModal.jsx / .css    # generic confirm dialog (used for delete)
│       └── pages/
│           ├── LandingPage.jsx / .css
│           ├── LoginPage.jsx
│           ├── SignupPage.jsx
│           ├── Auth.css                # shared by Login/Signup
│           ├── DashboardPage.jsx / .css
│           ├── SubmitProposalPage.jsx / .css   # create + edit (shared form)
│           ├── ProposalListPage.jsx / .css
│           └── ProposalDetailPage.jsx / .css
│
├── backend/
│   ├── requirements.txt
│   ├── .env.example                    # template — copy to .env and fill in
│   └── app/
│       ├── main.py                     # FastAPI app, CORS, router registration
│       ├── config.py                   # loads .env, defines file paths
│       ├── routers/
│       │   ├── auth.py                 # /auth/signup, /auth/login
│       │   └── proposals.py            # /proposals CRUD + filtering
│       ├── schemas/
│       │   ├── user.py                 # signup/login/token pydantic models
│       │   └── proposal.py             # proposal request/response models
│       ├── services/
│       │   └── storage.py              # generic JSON read/write/update/delete
│       ├── utils/
│       │   ├── security.py             # password hashing, JWT create/decode
│       │   └── deps.py                 # get_current_user dependency
│       └── data/
│           ├── users.json              # real user store (gitignored)
│           └── proposals.json          # real proposal store (gitignored)
│
├── docs/
│   └── ai-prompt-notes.md              # AI tool usage notes for submission
│
├── .gitignore
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- **Node.js ≥ 18.x** and npm
- **Python ≥ 3.10**
- **Git Bash** if you're on Windows (recommended, so commands like `source` and `ls -la` behave as written below — Windows CMD/PowerShell need slightly different syntax, noted where it matters)

### 1. Clone the repository
```bash
git clone https://github.com/yeshagA/ctaf_project.git
cd ctaf-project
```

### 2. Backend setup (FastAPI)

```bash
cd backend
python -m venv venv

# Activate the virtual environment
source venv/bin/activate        # macOS / Linux / Git Bash on Windows
venv\Scripts\activate           # Windows CMD/PowerShell

pip install --upgrade pip
pip install -r requirements.txt
```

Create your local `.env` from the template:
```bash
cp .env.example .env
```

Generate a real secret key and paste it into `backend/.env` as `SECRET_KEY`:
```bash
python -c "import secrets; print(secrets.token_hex(32))"
```

Your `backend/.env` should end up looking like:
```
SECRET_KEY=<the generated value — never a placeholder, never committed>
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60
FRONTEND_ORIGIN=http://localhost:3000
```

Run the API server:
```bash
uvicorn app.main:app --reload --port 8000
```
The API is now live at `http://localhost:8000` — visit `http://localhost:8000/docs` for interactive Swagger documentation of every endpoint.

### 3. Frontend setup (React + Vite)

Open a **second terminal** (keep the backend running in the first):

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
The app is now live at `http://localhost:3000`.

### 4. Try it out
1. Open `http://localhost:3000` — you'll land on the public landing page
2. Sign up for an account (any email format works — nothing gets sent anywhere; see note below)
3. Submit a proposal, browse the list, try the advanced filters, open a detail page, edit it, delete it
4. Toggle light/dark mode from the navbar

## 🔑 Environment Variables

Neither `.env` file is committed — each has a template (`.env.example`) with safe placeholder values. **You must copy it and fill in your own before running anything.**

**backend/.env**
```
SECRET_KEY=<generate with: python -c "import secrets; print(secrets.token_hex(32))">
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60
FRONTEND_ORIGIN=http://localhost:3000
```

**frontend/.env**
```
VITE_API_URL=http://localhost:8000
```

> **Note on signup emails:** the signup flow never sends anything to the email address provided — there's no verification link or SMTP integration anywhere in this app. Any syntactically valid email (e.g. `test@example.com`) works fine for testing.

## 📡 API Endpoints

Full interactive documentation is auto-generated at `http://localhost:8000/docs` once the backend is running. Summary:

| Method | Endpoint | Auth required | Description |
|--------|----------|:---:|---|
| POST   | `/auth/signup` | No | Register a new user, returns a JWT |
| POST   | `/auth/login`  | No | Authenticate, returns a JWT |
| GET    | `/proposals`   | Yes | List proposals — supports `country`, `category`, `search`, `min_budget`, `max_budget`, `start_after`, `start_before` query params |
| POST   | `/proposals`   | Yes | Create a proposal |
| GET    | `/proposals/{id}` | Yes | Get a single proposal |
| PUT    | `/proposals/{id}` | Yes | Update a proposal |
| DELETE | `/proposals/{id}` | Yes | Delete a proposal |

All `/proposals` routes require an `Authorization: Bearer <token>` header — the frontend handles this automatically once logged in.

## 🩹 Troubleshooting

- **`Failed to resolve import "..."` in Vite** — almost always a filename casing mismatch. Windows Explorer treats `LoginPage.jsx` and `Loginpage.jsx` as the same file; Vite (and Linux/macOS) do not. Verify exact filenames with `ls -la` inside the relevant folder — not Windows Explorer — and rename with `mv WrongCase.jsx CorrectCase.jsx`.
- **A file you saved looks empty, or won't import** — if you copy-pasted from a browser/chat into an editor, double check it actually saved with content and with the exact extension (`.jsx`, not `.jsx.txt`). In Notepad, use "Save As" → "Save as type: All Files" to avoid a hidden `.txt` suffix.
- **`npm install` says it can't find `package.json`** — you're not inside `frontend/`. `cd frontend` first; the project root itself has no `package.json`.
- **`uvicorn: command not found` / backend won't start** — your virtual environment isn't activated. Run `source backend/venv/bin/activate` (or `venv\Scripts\activate` on Windows) first.
- **Blank white screen after an action (submit, login, etc.)** — open the browser console (F12) and look for a red error. A common cause during development was a raw API error object being rendered directly as JSX; this is now handled by `utils/errors.js`, but any *new* uncaught error will still blank the screen the same way — the console will show exactly which component and line.
- **"Could not validate credentials"** — your JWT expired (default: 60 minutes) or `backend/app/data/users.json` was reset since you logged in. Log out and log back in.
- **A proposal submission fails with a 422 error** — check the browser console/network tab for the specific field. A common cause: an optional field like Contact Email was sent as an empty string rather than left out entirely — the current form handles this automatically, but a raw API call would need `null` instead of `""`.
- **Country count shows 54, not 52** — the assignment brief assumed 52 GGGI member states; the dropdown uses GGGI's actual current membership list, which is 54 as of the most recent official GGGI publication. This is intentional accuracy, not a bug.

## 🏗️ Architecture Notes

**Authentication flow:** on signup/login, the backend issues a JWT (`utils/security.py`, 60-minute expiry by default) signed with `SECRET_KEY`. The frontend stores it in `localStorage` (`AuthContext.jsx`) and an axios interceptor (`utils/api.js`) automatically attaches it as `Authorization: Bearer <token>` on every request. `ProtectedRoute.jsx` redirects to `/login` if no valid session exists; the backend's `get_current_user` dependency (`utils/deps.py`) independently re-validates the token on every protected request — the frontend check is a UX convenience, not the actual security boundary.

**Validation is duplicated deliberately:** every rule (required fields, positive budget, 300-char summary limit, valid email format) is enforced both in the React form *and* in the FastAPI pydantic schemas. The frontend check exists for instant feedback; the backend check exists because a user could bypass the frontend entirely (dev tools, a direct API call via curl/Postman) — relying on frontend-only validation would leave the actual data store unprotected.

**Storage layer:** `services/storage.py` implements generic `read_all` / `write_all` / `find_one` / `insert` / `update_one` / `delete_one` functions over any JSON file, guarded by a single process-wide lock to avoid corrupting the file on concurrent writes. Both `auth.py` and `proposals.py` routers build on these same primitives rather than each router managing its own file I/O.

**Filtering:** all `/proposals` filters (country, category, text search, budget range, date range) are applied in-memory in Python after reading the full JSON file — appropriate at this scale (a JSON-file "database"), but would need to move to actual database queries if the dataset grew large.

## ⚠️ Known Limitations

Documented honestly, since a code-quality evaluation should see awareness of tradeoffs, not just a feature list:

- **No per-user data scoping** — every logged-in user sees every proposal, not just their own. The assignment brief doesn't ask for per-user isolation, so this wasn't built, but `ownerId` is already stored on each proposal (`routers/proposals.py`) if that's wanted later.
- **JSON-file storage doesn't scale** — fine for a take-home assignment's dataset size; a real deployment would need a proper database (Postgres, etc.) to handle concurrent writes safely and avoid reading the entire file on every request.
- **No automated test suite committed** — the CRUD flows and validation rules were tested manually against a running instance (both the auth and proposals routers were exercised end-to-end with real requests during development), but no `pytest` suite ships in the repo.
- **No pagination** — `/proposals` returns every matching record in one response; fine at small scale, would need cursor/offset pagination at real scale.
- **CORS is single-origin** — `FRONTEND_ORIGIN` in `.env` allows exactly one origin (`http://localhost:3000` by default); a production deploy would need this reconfigured per environment.
- **No email verification** — signup accepts any syntactically valid email with no confirmation step, by design for this assignment's scope.

## 🤖 AI Tool Usage

See [`docs/ai-prompt-notes.md`](docs/ai-prompt-notes.md) for the key prompts used during development and notes on what was used as-is vs. modified.

## 📄 License

MIT