import { createLoginRequest, getAllAuthUsers, getAllUnauthUsers } from '../helpers/create-request';
import { hideConnectMessage } from '../helpers/hide-connect-message';
import { checkAuth } from '../helpers/redirect-user';
import { searchDOMDialog } from '../helpers/search-dom-dialog';
import { setStateAfterReload } from '../helpers/set-state-after-reload';
import type { ServerRequest } from '../types/interfaces';
import type { CallbackFunction } from '../types/types';
import { handleError, handleSuccess } from './callbacks';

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
    if (checkAuth()) {
      sendMessage(createLoginRequest(setStateAfterReload()));
      sendMessage(getAllAuthUsers());
      sendMessage(getAllUnauthUsers());
      subscribeToUpdates(handleSuccess, handleError);
    }
  };
};

const resetMain = () => {
  const { dialogUserName, statusMessage, infoMessage, messagesContainer, messageInput, messageButton } =
    searchDOMDialog();
  const users = document.querySelector('.users');
  if (users && dialogUserName && statusMessage && messagesContainer && infoMessage && messageInput && messageButton) {
    users.innerHTML = '';
    dialogUserName.innerHTML = '';
    statusMessage.innerHTML = '';
    messagesContainer.innerHTML = '';
    infoMessage.classList.remove('hidden');
    infoMessage.textContent = 'Select a user to send a message to...';
    messageInput.setAttribute('disabled', 'true');
    messageButton.setAttribute('disabled', 'true');
  }
};

export const checkConnection = () => {
  closeConnection();
  socket = new WebSocket(API);

  setTimeout(() => {
    if (socket.readyState === WebSocket.OPEN) {
      hideConnectMessage(true);
    }
  }, 3000);

  socket.onclose = () => {
    hideConnectMessage(false);
    resetMain();

    setTimeout(() => {
      checkConnection();
    }, 1000);
  };

  socket.onopen = () => {
    if (checkAuth()) {
      sendMessage(createLoginRequest(setStateAfterReload()));
      sendMessage(getAllAuthUsers());
      sendMessage(getAllUnauthUsers());
      subscribeToUpdates(handleSuccess, handleError);
    }
  };
};

checkConnection();

export { sendMessage, subscribeToUpdates, closeConnection, openConnection };
