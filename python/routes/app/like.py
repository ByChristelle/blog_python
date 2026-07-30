from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from config.database import get_db
from app.middlewares.auth_middleware import get_current_user
from app.models.user import User
from app.controllers.like.toggle import toggle_like_controller

router = APIRouter(prefix="/posts/{post_id}/like", tags=["Likes"])

@router.post("/")
def toggle(post_id: int, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return toggle_like_controller(post_id, current_user, db)