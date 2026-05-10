from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Claim, ClaimStatus
from app.schemas import (
    ClaimCreate,
    ClaimListResponse,
    ClaimResponse,
    ClaimUpdate,
    DashboardStats,
)

router = APIRouter(prefix="/api")


@router.post("/claims", response_model=ClaimResponse, status_code=201)
def create_claim(claim: ClaimCreate, db: Session = Depends(get_db)):
    db_claim = Claim(**claim.model_dump())
    db.add(db_claim)
    db.commit()
    db.refresh(db_claim)
    return db_claim


@router.get("/claims", response_model=ClaimListResponse)
def list_claims(
    skip: int = 0,
    limit: int = 50,
    status: ClaimStatus | None = None,
    db: Session = Depends(get_db),
):
    query = db.query(Claim)
    if status:
        query = query.filter(Claim.status == status)
    total = query.count()
    claims = query.order_by(Claim.created_at.desc()).offset(skip).limit(limit).all()
    return ClaimListResponse(claims=claims, total=total)


@router.get("/claims/{claim_id}", response_model=ClaimResponse)
def get_claim(claim_id: int, db: Session = Depends(get_db)):
    claim = db.query(Claim).filter(Claim.id == claim_id).first()
    if not claim:
        raise HTTPException(status_code=404, detail="Claim not found")
    return claim


@router.patch("/claims/{claim_id}", response_model=ClaimResponse)
def update_claim(
    claim_id: int, claim_update: ClaimUpdate, db: Session = Depends(get_db)
):
    claim = db.query(Claim).filter(Claim.id == claim_id).first()
    if not claim:
        raise HTTPException(status_code=404, detail="Claim not found")
    claim.status = claim_update.status
    db.commit()
    db.refresh(claim)
    return claim


@router.delete("/claims/{claim_id}", status_code=204)
def delete_claim(claim_id: int, db: Session = Depends(get_db)):
    claim = db.query(Claim).filter(Claim.id == claim_id).first()
    if not claim:
        raise HTTPException(status_code=404, detail="Claim not found")
    db.delete(claim)
    db.commit()


@router.get("/dashboard/stats", response_model=DashboardStats)
def get_dashboard_stats(db: Session = Depends(get_db)):
    total = db.query(func.count(Claim.id)).scalar() or 0
    status_counts = (
        db.query(Claim.status, func.count(Claim.id)).group_by(Claim.status).all()
    )
    counts = {s.value: c for s, c in status_counts}
    return DashboardStats(
        total_claims=total,
        submitted=counts.get("submitted", 0),
        under_review=counts.get("under_review", 0),
        approved=counts.get("approved", 0),
        denied=counts.get("denied", 0),
        closed=counts.get("closed", 0),
    )
