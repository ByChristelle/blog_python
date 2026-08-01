from pydantic import BaseModel
from datetime import datetime

class UserResource(BaseModel):
    id: int
    username: str
    email: str
    role: str
    created_at: datetime

    class Config:
        from_attributes = True