import type { ServerRequest } from '../types/interfaces';
import type { CallbackFunction } from '../types/types';

const API = 'ws://localhost:4000';
const socket = new WebSocket(API);

const sendMessage = (message: ServerRequest) => {
  if (socket.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify(message));
  } else {
    console.error('Socket is not open for communication');
  }
};

const subscribeToUpdates = (callback: CallbackFunction, errorCallback: CallbackFunction) => {
  socket.onmessage = (event) => {
    const data = JSON.parse(event.data);
    if (data.type === 'ERROR') {
      errorCallback(data);
    } else {
      callback(data);
    }
  };
};

export { sendMessage, subscribeToUpdates };
