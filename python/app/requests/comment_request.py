from pydantic import BaseModel

class CommentCreateRequest(BaseModel):
    content: str