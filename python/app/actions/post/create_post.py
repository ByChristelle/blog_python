from sqlalchemy.orm import Session
from app.models.post import Post
from app.requests.post_request import PostCreateRequest

def create_post(data: PostCreateRequest, author_id: int, db: Session) -> Post:
    new_post = Post(title=data.title, content=data.content, author_id=author_id)
    db.add(new_post)
    db.commit()
    db.refresh(new_post)
    return new_post