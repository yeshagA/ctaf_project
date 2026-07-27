import os
from pathlib import Path
from dotenv import load_dotenv

# Load backend/.env (if it exists). Safe to skip in environments where
# real env vars are injected another way (e.g. deployment platforms).
BASE_DIR = Path(__file__).resolve().parent.parent
load_dotenv(BASE_DIR / ".env")

SECRET_KEY = os.getenv("SECRET_KEY", "dev-only-insecure-key-change-me")
ALGORITHM = os.getenv("ALGORITHM", "HS256")
ACCESS_TOKEN_EXPIRE_MINUTES = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "60"))

# Where JSON "database" files live.
DATA_DIR = BASE_DIR / "app" / "data"
USERS_FILE = DATA_DIR / "users.json"
PROPOSALS_FILE = DATA_DIR / "proposals.json"

# Allowed frontend origin(s) for CORS.
FRONTEND_ORIGIN = os.getenv("FRONTEND_ORIGIN", "http://localhost:3000")