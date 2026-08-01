from pydantic import BaseModel
from datetime import datetime
from app.resources.user_resource import UserResource

class PostResource(BaseModel):
    id: int
    title: str
    content: str
    created_at: datetime
    author: UserResource  
    total_likes: int
    comment_count: int

    class Config:
        from_attributes = True