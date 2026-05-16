from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime, timedelta

from database import get_db
from models.plan import Plan
from models.user import User
from schemas.plan import PlanOut
from core.dependencies import get_current_user

router = APIRouter(prefix="/subscriptions", tags=["subscriptions"])

@router.get("/plans", response_model=List[PlanOut])
def get_plans(db: Session = Depends(get_db)):
    return db.query(Plan).all()

@router.post("/buy/{plan_id}")
def buy_subscription(
    plan_id: int, 
    current_user: User = Depends(get_current_user), 
    db: Session = Depends(get_db)
):
    plan = db.query(Plan).filter(Plan.id == plan_id).first()
    if not plan:
        raise HTTPException(status_code=404, detail="Plan not found")
    
    if not current_user.subscription_end or current_user.subscription_end < datetime.utcnow():
        current_user.subscription_end = datetime.utcnow() + timedelta(days=plan.days)
    else:
        current_user.subscription_end = current_user.subscription_end + timedelta(days=plan.days)
    
    db.commit()
    return {"message": "Subscription activated", "expires_at": current_user.subscription_end}
