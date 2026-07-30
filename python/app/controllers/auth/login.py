from sqlalchemy.orm import Session
from app.requests.auth_request import LoginRequest
from app.actions.auth.login_user import login_user

def login_controller(data: LoginRequest, db: Session) -> dict:
    token = login_user(data, db)
    return {"access_token": token, "token_type": "bearer"}