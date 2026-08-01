from fastapi import HTTPException, status
from sqlalchemy.orm import Session
from app.models.user import User
from app.requests.user_request import AdminUpdateUserRequest

def update_user_controller(user_id: int, data: AdminUpdateUserRequest, db: Session) -> User:
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Utilisateur introuvable")
    if data.username is not None:
        user.username = data.username
    if data.email is not None:
        user.email = data.email
    if data.role is not None:
        if data.role not in ("admin", "user"):
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Rôle invalide")
        user.role = data.role
    db.commit()
    db.refresh(user)
    return user
