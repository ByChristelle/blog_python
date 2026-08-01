from sqlalchemy.orm import Session
from app.models.user import User

def list_users_controller(db: Session, search: str = "", page: int = 1, per_page: int = 10):
    query = db.query(User).order_by(User.username.asc())
    if search:
        query = query.filter(User.username.ilike(f"%{search}%"))
    total = query.count()
    users = query.offset((page - 1) * per_page).limit(per_page).all()
    return {"total": total, "page": page, "per_page": per_page, "users": users}
