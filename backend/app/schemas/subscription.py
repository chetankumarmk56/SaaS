from typing import Optional
import datetime
from pydantic import BaseModel, constr

class SubscriptionBase(BaseModel):
    tool_name: str
    price: float
    billing_cycle: constr(pattern="^(monthly|yearly)$")
    category: Optional[str] = None

class SubscriptionCreate(SubscriptionBase):
    renewal_date: Optional[datetime.datetime] = None

class SubscriptionUpdate(BaseModel):
    tool_name: Optional[str] = None
    price: Optional[float] = None
    billing_cycle: Optional[constr(pattern="^(monthly|yearly)$")] = None
    category: Optional[str] = None
    renewal_date: Optional[datetime.datetime] = None

class Subscription(SubscriptionBase):
    id: int
    user_id: int
    renewal_date: Optional[datetime.datetime] = None
    created_at: datetime.datetime

    class Config:
        from_attributes = True
