from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from config.database import get_db
from app.middlewares.auth_middleware import get_current_user
from app.middlewares.admin_middleware import require_admin
from app.models.user import User
from app.resources.user_resource import UserResource
from app.controllers.user.me import get_me_controller
from app.controllers.user.list_users import list_users_controller
from app.controllers.user.get_user import get_user_controller
from app.controllers.user.update_user import update_user_controller
from app.controllers.user.delete_user import delete_user_controller
from app.requests.user_request import AdminUpdateUserRequest
from app.requests.user_request import UserCreateRequest
from app.controllers.user.create_user import create_user_controller


router = APIRouter(prefix="/users", tags=["Users"])

@router.get("/me", response_model=UserResource)
def me(current_user: User = Depends(get_current_user)):
    return get_me_controller(current_user)

# ── Admin routes ──────────────────────────────────────────────────────────────


# Côté FastAPI
@router.post("/")  # <-- Vérifiez que c'est bien .post ici
def create_new_user_route(data: UserCreateRequest, db: Session = Depends(get_db)):
    return create_user_controller(data, db)



@router.get("/", response_model=dict)
def list_users(
    search: str = Query(""),
    page: int = Query(1, ge=1),
    per_page: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db),
    _: User = Depends(require_admin),
):
    result = list_users_controller(db, search, page, per_page)
    return {
        "total": result["total"],
        "page": result["page"],
        "per_page": result["per_page"],
        "users": [UserResource.model_validate(u) for u in result["users"]],
    }

@router.get("/{user_id}", response_model=UserResource)
def get_user(user_id: int, db: Session = Depends(get_db), _: User = Depends(require_admin)):
    return get_user_controller(user_id, db)

@router.put("/{user_id}", response_model=UserResource)
async def update_user(
    user_id: int,
    data: AdminUpdateUserRequest,
    db: Session = Depends(get_db),
    _: User = Depends(require_admin),
):
    return await update_user_controller(user_id, data, db)

@router.delete("/{user_id}")
def delete_user(
    user_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin),
):
    return delete_user_controller(user_id, current_user, db)
