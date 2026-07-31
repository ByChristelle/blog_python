from fastapi import APIRouter, Depends
from app.middlewares.auth_middleware import get_current_user
from app.models.user import User
from app.resources.user_resource import UserResource
from app.controllers.user.me import get_me_controller

router = APIRouter(prefix="/users", tags=["Users"])

@router.get("/me", response_model=UserResource)
def me(current_user: User = Depends(get_current_user)):
    return get_me_controller(current_user)