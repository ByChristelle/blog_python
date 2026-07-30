from sqlalchemy.orm import Session
from app.models.comment import Comment

def delete_comment(comment: Comment, db: Session) -> None:
    db.delete(comment)
    db.commit()