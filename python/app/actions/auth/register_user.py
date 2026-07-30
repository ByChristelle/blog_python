from sqlalchemy.orm import Session
from fastapi import HTTPException, status
from app.models.user import User
from app.requests.auth_request import RegisterRequest
from app.actions.auth.hash_password import hash_password

def register_user(data: RegisterRequest, db: Session) -> User:
    existing = db.query(User).filter(User.email == data.email).first()
    if existing:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Email déjà utilisé")

    new_user = User(
        username=data.username,
        email=data.email,
        hashed_password=hash_password(data.password),
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user