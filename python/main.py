from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from config.database import Base, engine
from routes.api import api_router
from routes.ws.user_socket import router as ws_router
from fastapi.staticfiles import StaticFiles
import os


Base.metadata.create_all(bind=engine)  # crée les tables si elles n'existent pas

app = FastAPI(title="Mini Blog API")
app.include_router(ws_router)
app.include_router(api_router)

# Crée le dossier 'uploads' automatiquement s'il est manquant
if not os.path.exists("uploads"):
    os.makedirs("uploads")

app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # adresse de ton React (Vite)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# app.include_router(api_router)