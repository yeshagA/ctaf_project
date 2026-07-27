from datetime import date
from typing import Literal, Optional

from pydantic import BaseModel, EmailStr, Field

TechCategory = Literal[
    "Renewable Energy",
    "Carbon Measurement (MRV)",
    "Smart Grid",
    "Climate Risk Mapping",
    "Other",
]


class ProposalBase(BaseModel):
    projectName: str = Field(min_length=1, max_length=150)
    targetCountry: str = Field(min_length=1)
    category: TechCategory
    budgetUsd: float = Field(gt=0, description="Must be a positive number")
    startDate: date
    summary: str = Field(min_length=1, max_length=300)

    # Optional extras — not in the original brief, added for depth.
    implementingOrg: Optional[str] = Field(default=None, max_length=150)
    contactEmail: Optional[EmailStr] = None
    expectedCo2Reduction: Optional[float] = Field(default=None, ge=0)
    additionalNotes: Optional[str] = Field(default=None, max_length=500)


class ProposalCreate(ProposalBase):
    pass


class ProposalUpdate(ProposalBase):
    pass


class ProposalOut(ProposalBase):
    id: str
    createdAt: str
    updatedAt: Optional[str] = None