import { handleError, handleSuccess } from 'src/features/handle-form/handle-form';
import { createLoginRequest, getAllAuthUsers, getAllUnauthUsers } from '../helpers/create-request';
import { setStateAfterReload } from '../helpers/set-state-after-reload';
import type { ServerRequest } from '../types/interfaces';
import type { CallbackFunction } from '../types/types';

const API = 'ws://localhost:4000';
let socket = new WebSocket(API);

const closeConnection = () => {
  if (socket.readyState === WebSocket.OPEN) {
    socket.close();
  }
};

const sendMessage = (message: ServerRequest) => {
  if (socket.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify(message));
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

const openConnection = () => {
  socket = new WebSocket(API);
  socket.onopen = () => {
    sendMessage(createLoginRequest(setStateAfterReload()));
    sendMessage(getAllAuthUsers());
    sendMessage(getAllUnauthUsers());
    subscribeToUpdates(handleSuccess, handleError);
  };
};

export { sendMessage, subscribeToUpdates, closeConnection, openConnection };
