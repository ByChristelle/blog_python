from fastapi import APIRouter
from routes.app.auth import router as auth_router
from routes.app.post import router as post_router
from routes.app.comment import router as comment_router
from routes.app.like import router as like_router
from routes.app.user import router as user_router
from routes.app.upload import router as upload_router


api_router = APIRouter()
api_router.include_router(auth_router)
api_router.include_router(post_router)
api_router.include_router(comment_router)
api_router.include_router(like_router)
api_router.include_router(user_router)
api_router.include_router(upload_router)