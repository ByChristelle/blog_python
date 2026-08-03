from sqlalchemy.orm import Session
from fastapi import HTTPException, status
from app.models.user import User, StatusEnum
from app.requests.auth_request import LoginRequest
from app.actions.auth.verify_password import verify_password
from app.actions.auth.create_access_token import create_access_token

def login_user(data: LoginRequest, db: Session) -> str:
    user = db.query(User).filter(User.email == data.email).first()
    if not user or not verify_password(data.password, user.hashed_password):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Identifiants invalides")
    if user.status == StatusEnum.suspended:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Compte suspendu")
    return create_access_token(user.id)
