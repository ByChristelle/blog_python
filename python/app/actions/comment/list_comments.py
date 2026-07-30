from sqlalchemy.orm import Session
from app.models.comment import Comment

def list_comments(post_id: int, db: Session) -> list[Comment]:
    return db.query(Comment).filter(Comment.post_id == post_id).order_by(Comment.created_at.asc()).all()