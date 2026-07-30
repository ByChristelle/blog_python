from sqlalchemy.orm import Session
from fastapi import HTTPException, status
from app.models.post import Post

def get_post_or_404(post_id: int, db: Session) -> Post:
    post = db.query(Post).filter(Post.id == post_id).first()
    if not post:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Post introuvable")
    return post