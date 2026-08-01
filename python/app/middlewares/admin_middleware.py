from fastapi import Depends, HTTPException, status
from app.middlewares.auth_middleware import get_current_user
from app.models.user import User

def require_admin(current_user: User = Depends(get_current_user)) -> User:
    if current_user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Accès réservé aux administrateurs",
        )
    return current_user
