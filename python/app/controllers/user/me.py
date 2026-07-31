from app.models.user import User
from app.resources.user_resource import UserResource
from app.actions.user.get_current_user_info import get_current_user_info

def get_me_controller(current_user: User) -> UserResource:
    user = get_current_user_info(current_user)
    return UserResource.model_validate(user)