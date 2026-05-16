from pydantic import BaseModel

class PlanOut(BaseModel):
    id: int
    name: str
    days: int
    price_toman: int

    class Config:
        from_attributes = True
