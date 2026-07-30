from sqlalchemy.orm import Session
from app.models.post import Post

def delete_post(post: Post, db: Session) -> None:
    db.delete(post)
    db.commit()