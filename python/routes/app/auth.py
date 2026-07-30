from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from config.database import get_db
from app.requests.auth_request import RegisterRequest, LoginRequest
from app.resources.user_resource import UserResource
from app.controllers.auth.register import register_controller
from app.controllers.auth.login import login_controller

router = APIRouter(prefix="/auth", tags=["Auth"])

@router.post("/register", response_model=UserResource)
def register(data: RegisterRequest, db: Session = Depends(get_db)):
    return register_controller(data, db)

@router.post("/login")
def login(data: LoginRequest, db: Session = Depends(get_db)):
    return login_controller(data, db)