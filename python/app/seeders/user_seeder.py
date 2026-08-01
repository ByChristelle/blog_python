from app.models.user import User
from app.models.post import Post
from app.models.comment import Comment
from app.models.like import Like

"""
Run depuis le dossier python/ : python -m app.seeders.user_seeder
"""
import sys
import os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", ".."))

from config.database import SessionLocal, engine, Base
from app.models.user import User
from app.actions.auth.hash_password import hash_password
from datetime import datetime, timedelta

Base.metadata.create_all(bind=engine)

db = SessionLocal()

if db.query(User).count() > 0:
    print("✋  Des utilisateurs existent déjà — seed annulé.")
    db.close()
    sys.exit(0)

USERS = [
    ("admin",   "admin@aurore.dev",   "Admin1234!",  "admin"),
    ("alice",   "alice@aurore.dev",   "Password1!",  "user"),
    ("bob",     "bob@aurore.dev",     "Password1!",  "user"),
    ("charlie", "charlie@aurore.dev", "Password1!",  "user"),
    ("diana",   "diana@aurore.dev",   "Password1!",  "user"),
    ("ethan",   "ethan@aurore.dev",   "Password1!",  "user"),
    ("fiona",   "fiona@aurore.dev",   "Password1!",  "user"),
    ("gabriel", "gabriel@aurore.dev", "Password1!",  "user"),
    ("hana",    "hana@aurore.dev",    "Password1!",  "user"),
    ("ivan",    "ivan@aurore.dev",    "Password1!",  "user"),
]

for i, (username, email, password, role) in enumerate(USERS):
    db.add(User(
        username=username,
        email=email,
        hashed_password=hash_password(password),
        role=role,
        created_at=datetime.utcnow() - timedelta(days=10 - i),
    ))

db.commit()
db.close()

print("✅  10 utilisateurs créés :")
print()
print("  ┌─────────────┬───────────────────────────┬─────────────┐")
print("  │ username    │ email                     │ password    │")
print("  ├─────────────┼───────────────────────────┼─────────────┤")
for username, email, password, role in USERS:
    print(f"  │ {username:<11} │ {email:<25} │ {password:<11} │ {role:<5} │")
print("  └─────────────┴───────────────────────────┴─────────────┘")
