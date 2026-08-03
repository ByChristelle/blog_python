from sqlalchemy.orm import Session
from app.models.user import User
from app.requests.user_request import UserCreateRequest

def create_user(data:UserCreateRequest , db: Session) -> User:
    new_user= User(
        username=data.username ,
        email=data.email,
        hashed_password ='password' )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user
