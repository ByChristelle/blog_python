from pydantic import BaseModel
from datetime import datetime
from app.resources.user_resource import UserResource
from typing import Optional

class PostResource(BaseModel):
    id: int
    title: str
    content: str
    image_url: Optional[str] = None
    created_at: datetime
    author: UserResource  
    total_likes: int
    comment_count: int

    class Config:
        from_attributes = True