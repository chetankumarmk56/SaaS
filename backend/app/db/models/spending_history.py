import datetime
from sqlalchemy import Column, Integer, Float, DateTime, ForeignKey
from app.db.session import Base

class SpendingHistory(Base):
    __tablename__ = "spending_history"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    month = Column(Integer, nullable=False)
    year = Column(Integer, nullable=False)
    total_cost = Column(Float, nullable=False, default=0.0)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
