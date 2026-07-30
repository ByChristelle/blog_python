from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from config.database import get_db
from app.middlewares.auth_middleware import get_current_user
from app.models.user import User
from app.requests.post_request import PostCreateRequest, PostUpdateRequest
from app.resources.post_resource import PostResource
from app.controllers.post.create import create_post_controller
from app.controllers.post.list import list_posts_controller
from app.controllers.post.get_one import get_post_controller
from app.controllers.post.update import update_post_controller
from app.controllers.post.delete import delete_post_controller

router = APIRouter(prefix="/posts", tags=["Posts"])

@router.post("/", response_model=PostResource)
def create(data: PostCreateRequest, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return create_post_controller(data, current_user, db)

@router.get("/", response_model=list[PostResource])
def list_all(db: Session = Depends(get_db)):
    return list_posts_controller(db)

@router.get("/{post_id}", response_model=PostResource)
def get_one(post_id: int, db: Session = Depends(get_db)):
    return get_post_controller(post_id, db)

@router.put("/{post_id}", response_model=PostResource)
def update(post_id: int, data: PostUpdateRequest, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return update_post_controller(post_id, data, current_user, db)

@router.delete("/{post_id}")
def delete(post_id: int, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return delete_post_controller(post_id, current_user, db)