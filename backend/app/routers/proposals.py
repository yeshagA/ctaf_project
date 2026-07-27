import uuid
from datetime import datetime, timezone
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, status

from app.config import PROPOSALS_FILE
from app.schemas.proposal import ProposalCreate, ProposalOut, ProposalUpdate
from app.services import storage
from app.utils.deps import get_current_user

router = APIRouter(prefix="/proposals", tags=["proposals"])


def _now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


@router.get("", response_model=list[ProposalOut])
def list_proposals(
    country: Optional[str] = None,
    category: Optional[str] = None,
    search: Optional[str] = None,
    min_budget: Optional[float] = None,
    max_budget: Optional[float] = None,
    start_after: Optional[str] = None,
    start_before: Optional[str] = None,
    current_user: dict = Depends(get_current_user),
):
    records = storage.read_all(PROPOSALS_FILE)

    if country:
        records = [r for r in records if r.get("targetCountry") == country]
    if category:
        records = [r for r in records if r.get("category") == category]
    if search:
        needle = search.lower()
        records = [r for r in records if needle in r.get("projectName", "").lower()]
    if min_budget is not None:
        records = [r for r in records if r.get("budgetUsd", 0) >= min_budget]
    if max_budget is not None:
        records = [r for r in records if r.get("budgetUsd", 0) <= max_budget]
    if start_after:
        records = [r for r in records if r.get("startDate", "") >= start_after]
    if start_before:
        records = [r for r in records if r.get("startDate", "") <= start_before]

    # Most recently created first.
    records.sort(key=lambda r: r.get("createdAt", ""), reverse=True)
    return records


@router.post("", response_model=ProposalOut, status_code=status.HTTP_201_CREATED)
def create_proposal(payload: ProposalCreate, current_user: dict = Depends(get_current_user)):
    record = payload.model_dump(mode="json")
    record["id"] = str(uuid.uuid4())
    record["ownerId"] = current_user["id"]
    record["createdAt"] = _now_iso()
    record["updatedAt"] = None
    storage.insert(PROPOSALS_FILE, record)
    return record


@router.get("/{proposal_id}", response_model=ProposalOut)
def get_proposal(proposal_id: str, current_user: dict = Depends(get_current_user)):
    record = storage.find_one(PROPOSALS_FILE, lambda r: r.get("id") == proposal_id)
    if record is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Proposal not found.")
    return record


@router.put("/{proposal_id}", response_model=ProposalOut)
def update_proposal(
    proposal_id: str, payload: ProposalUpdate, current_user: dict = Depends(get_current_user)
):
    existing = storage.find_one(PROPOSALS_FILE, lambda r: r.get("id") == proposal_id)
    if existing is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Proposal not found.")

    updates = payload.model_dump(mode="json")
    updates["updatedAt"] = _now_iso()
    updated = storage.update_one(PROPOSALS_FILE, proposal_id, updates)
    return updated


@router.delete("/{proposal_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_proposal(proposal_id: str, current_user: dict = Depends(get_current_user)):
    deleted = storage.delete_one(PROPOSALS_FILE, proposal_id)
    if not deleted:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Proposal not found.")
    return None