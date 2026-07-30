from sqlalchemy.orm import Session
from app.requests.auth_request import RegisterRequest
from app.resources.user_resource import UserResource
from app.actions.auth.register_user import register_user

def register_controller(data: RegisterRequest, db: Session) -> UserResource:
    user = register_user(data, db)
    return UserResource.model_validate(user)