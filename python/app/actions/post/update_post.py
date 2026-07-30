from sqlalchemy.orm import Session
from app.models.post import Post
from app.requests.post_request import PostUpdateRequest

def update_post(post: Post, data: PostUpdateRequest, db: Session) -> Post:
    post.title = data.title
    post.content = data.content
    db.commit()
    db.refresh(post)
    return post