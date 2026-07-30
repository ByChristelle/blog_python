from sqlalchemy.orm import Session
from app.models.like import Like

def toggle_like(post_id: int, user_id: int, db: Session) -> dict:
    existing = db.query(Like).filter(Like.post_id == post_id, Like.user_id == user_id).first()

    if existing:
        db.delete(existing)
        db.commit()
        liked = False
    else:
        db.add(Like(post_id=post_id, user_id=user_id))
        db.commit()
        liked = True

    total = db.query(Like).filter(Like.post_id == post_id).count()
    return {"liked": liked, "total_likes": total}