from pydantic import BaseModel, Field
from datetime import date as dt_date


# Base Schema
class ExpenseBase(BaseModel):
    title: str
    amount: float
    category: str
    expense_date: dt_date = Field(..., example="2026-02-15")


# Create Schema
class ExpenseCreate(ExpenseBase):
    pass


# Update Schema
class ExpenseUpdate(BaseModel):
    title: str | None = None
    amount: float | None = None
    category: str | None = None
    expense_date: dt_date | None = None


# Output Schema
class ExpenseOut(ExpenseBase):
    id: int

    class Config:
        from_attributes = True