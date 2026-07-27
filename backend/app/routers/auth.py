import uuid

from fastapi import APIRouter, HTTPException, status

from app.config import USERS_FILE
from app.schemas.user import SignupRequest, LoginRequest, TokenResponse, UserOut
from app.services import storage
from app.utils.security import hash_password, verify_password, create_access_token

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/signup", response_model=TokenResponse, status_code=status.HTTP_201_CREATED)
def signup(payload: SignupRequest):
    existing = storage.find_one(
        USERS_FILE, lambda u: u.get("email", "").lower() == payload.email.lower()
    )
    if existing:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An account with this email already exists.",
        )

    user = {
        "id": str(uuid.uuid4()),
        "name": payload.name.strip(),
        "email": payload.email.lower(),
        "password_hash": hash_password(payload.password),
    }
    storage.insert(USERS_FILE, user)

    token = create_access_token({"sub": user["id"]})
    return TokenResponse(
        access_token=token,
        user=UserOut(id=user["id"], name=user["name"], email=user["email"]),
    )


@router.post("/login", response_model=TokenResponse)
def login(payload: LoginRequest):
    invalid_credentials = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Incorrect email or password.",
    )

    user = storage.find_one(
        USERS_FILE, lambda u: u.get("email", "").lower() == payload.email.lower()
    )
    if not user or not verify_password(payload.password, user["password_hash"]):
        raise invalid_credentials

    token = create_access_token({"sub": user["id"]})
    return TokenResponse(
        access_token=token,
        user=UserOut(id=user["id"], name=user["name"], email=user["email"]),
    )