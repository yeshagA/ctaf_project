from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import FRONTEND_ORIGIN
from app.routers import auth, proposals

app = FastAPI(
    title="CTAF Proposal Portal API",
    description="Backend for submitting and managing climate technology project proposals.",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_ORIGIN],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(proposals.router)


@app.get("/", tags=["health"])
def health_check():
    return {"status": "ok", "service": "ctaf-proposal-portal-api"}