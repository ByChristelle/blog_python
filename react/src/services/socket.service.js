let socket = null;

export const connectSocket = (token, onMessage) => {
  socket = new WebSocket(`ws://127.0.0.1:8000/ws?token=${token}`);

  socket.onmessage = (event) => {
    const data = JSON.parse(event.data);
    onMessage(data);
  };

  socket.onerror = (err) => {
    console.error("Erreur WebSocket", err);
  };

  return socket;
};

export const disconnectSocket = () => {
  if (socket) {
    socket.close();
    socket = null;
  }
};