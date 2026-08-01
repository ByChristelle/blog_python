from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from config.database import get_db
from app.middlewares.auth_middleware import get_current_user
from app.models.user import User
from app.requests.comment_request import CommentCreateRequest
from app.resources.comment_resource import CommentResource
from app.controllers.comment.create import create_comment_controller
from app.controllers.comment.list import list_comments_controller
from app.controllers.comment.delete import delete_comment_controller
from app.requests.comment_request import CommentCreateRequest, CommentUpdateRequest
from app.controllers.comment.update import update_comment_controller



router = APIRouter(prefix="/posts/{post_id}/comments", tags=["Comments"])

@router.post("/", response_model=CommentResource)
def create(post_id: int, data: CommentCreateRequest, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return create_comment_controller(post_id, data, current_user, db)

@router.get("/", response_model=list[CommentResource])
def list_all(post_id: int, db: Session = Depends(get_db)):
    return list_comments_controller(post_id, db)


@router.put("/{comment_id}", response_model=CommentResource)
def update(comment_id: int, data: CommentUpdateRequest, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return update_comment_controller(comment_id, data, current_user, db)

    
@router.delete("/{comment_id}")
def delete(comment_id: int, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return delete_comment_controller(comment_id, current_user, db)