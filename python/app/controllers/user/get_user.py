from fastapi import HTTPException, status
from sqlalchemy.orm import Session
from app.models.user import User

def get_user_controller(user_id: int, db: Session) -> User:
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Utilisateur introuvable")
    return user
