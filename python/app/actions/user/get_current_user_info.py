from app.models.user import User

def get_current_user_info(current_user: User) -> User:
    return current_user