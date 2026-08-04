from pydantic import BaseModel, EmailStr , Field 
from typing import Optional
from app.models.user import StatusEnum

class UserCreateRequest(BaseModel):
    username: str = Field(..., min_length=3)
    email: str
    password: str = Field(..., min_length=8)  # Reçu en clair, sera haché par l'API
    role: str = "user"
    status: StatusEnum = StatusEnum.active



class AdminUpdateUserRequest(BaseModel):
    username: Optional[str] = None
    email: Optional[EmailStr] = None
    role: Optional[str] = None
    status: Optional[StatusEnum] = None
