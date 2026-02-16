from sqlalchemy import Column, Integer, String, Float, DateTime, Date
from database import Base
from datetime import datetime

class Expense(Base):
    __tablename__ = "expenses"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(100), nullable=False)
    amount = Column(Float, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    expense_date = Column(Date, nullable=False)  # खर्चाची तारीख

    def __repr__(self):
        return f"<Expense(id={self.id}, title='{self.title}', amount={self.amount}, expense_date={self.expense_date})>"