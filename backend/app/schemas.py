import datetime

from pydantic import BaseModel, Field

from app.models import ClaimStatus, LossType


class ClaimCreate(BaseModel):
    policy_number: str = Field(..., min_length=1, max_length=50)
    claimant_name: str = Field(..., min_length=1, max_length=200)
    contact_email: str = Field(..., min_length=1, max_length=200)
    contact_phone: str = Field(..., min_length=1, max_length=30)
    date_of_loss: str = Field(..., min_length=1)
    loss_type: LossType
    description: str = Field(..., min_length=1)
    location: str = Field(default="", max_length=500)


class ClaimUpdate(BaseModel):
    status: ClaimStatus


class ClaimResponse(BaseModel):
    id: int
    policy_number: str
    claimant_name: str
    contact_email: str
    contact_phone: str
    date_of_loss: str
    loss_type: LossType
    description: str
    location: str
    status: ClaimStatus
    created_at: datetime.datetime
    updated_at: datetime.datetime

    model_config = {"from_attributes": True}


class ClaimListResponse(BaseModel):
    claims: list[ClaimResponse]
    total: int


class DashboardStats(BaseModel):
    total_claims: int
    submitted: int
    under_review: int
    approved: int
    denied: int
    closed: int
