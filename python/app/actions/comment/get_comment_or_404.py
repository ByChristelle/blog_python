from sqlalchemy.orm import Session
from fastapi import HTTPException, status
from app.models.comment import Comment

def get_comment_or_404(comment_id: int, db: Session) -> Comment:
    comment = db.query(Comment).filter(Comment.id == comment_id).first()
    if not comment:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Commentaire introuvable")
    return comment