from sqlalchemy.orm import Session
from app.models.post import Post

def list_posts(db: Session) -> list[Post]:
    return db.query(Post).order_by(Post.created_at.desc()).all()