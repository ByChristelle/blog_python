from sqlalchemy.orm import Session
from app.models.user import User
from app.actions.like.toggle_like import toggle_like

def toggle_like_controller(post_id: int, current_user: User, db: Session) -> dict:
    return toggle_like(post_id, current_user.id, db)