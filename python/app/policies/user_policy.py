from fastapi import HTTPException, status
from app.models.user import User

def can_create_user(current_user: User) -> bool:
    """
    Vérifie si l'utilisateur connecté a le droit de créer un autre utilisateur.
    Seul le rôle 'admin' est autorisé.
    """
    if current_user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Action non autorisée. Seuls les administrateurs peuvent créer un utilisateur."
        )
    return True
