from sqlalchemy.orm import Session
from app.requests.user_request import UserCreateRequest
from app.resources.user_resource import UserResource
from app.actions.user.create_user import create_user

def create_user_controller(data: UserCreateRequest, db: Session) -> UserResource:
    user = create_user(data, db)
    return UserResource.model_validate(user)
