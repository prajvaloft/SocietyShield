from fastapi import WebSocket

class ConnectionManager:
    def __init__(self):
        self.active_connections = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

        print("CLIENT CONNECTED")
        print("TOTAL CLIENTS:", len(self.active_connections))

    def disconnect(self, websocket: WebSocket):
        if websocket in self.active_connections:
            self.active_connections.remove(websocket)

        print("CLIENT DISCONNECTED")
        print("TOTAL CLIENTS:", len(self.active_connections))

    async def broadcast(self, message: str):
        print("BROADCASTING:", message)
        print("ACTIVE CLIENTS:", len(self.active_connections))

        for connection in self.active_connections:
            await connection.send_text(message)

manager = ConnectionManager()