from fastapi import WebSocket
from typing import Optional


class ConnectionManager:
    def __init__(self):
        self.active_connections: dict[int, WebSocket] = {}

    async def connect(self, user_id: int, websocket: WebSocket):
        await websocket.accept()
        self.active_connections[user_id] = websocket

    def disconnect(self, user_id: int):
        self.active_connections.pop(user_id, None)

    async def force_disconnect(self, user_id: int, reason: Optional[str] = None, code: int = 1008):
        websocket = self.active_connections.get(user_id)
        if not websocket:
            return
        try:
            await websocket.send_json({"event": "force_logout", "payload": {"reason": reason} if reason else {}})
        except Exception:
            pass
        try:
            await websocket.close(code=code)
        except Exception:
            pass
        self.disconnect(user_id)

    async def send_to_user(self, user_id: int, event: str, payload: dict = None):
        websocket = self.active_connections.get(user_id)
        if websocket:
            await websocket.send_json({"event": event, "payload": payload or {}})

    async def broadcast(self, event: str, payload: dict = None):
        for websocket in self.active_connections.values():
            await websocket.send_json({"event": event, "payload": payload or {}})


manager = ConnectionManager()
