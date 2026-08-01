from pydantic import BaseModel, EmailStr
from typing import Optional

class AdminUpdateUserRequest(BaseModel):
    username: Optional[str] = None
    email: Optional[EmailStr] = None
    role: Optional[str] = None
