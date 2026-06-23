const socket = new WebSocket("ws://127.0.0.1:8000/ws");

socket.onopen = () => {
  console.log("✅ WebSocket Connected");
};

socket.onerror = (error) => {
  console.log("❌ WebSocket Error", error);
};

socket.onclose = () => {
  console.log("🔌 WebSocket Closed");
};

export default socket;
