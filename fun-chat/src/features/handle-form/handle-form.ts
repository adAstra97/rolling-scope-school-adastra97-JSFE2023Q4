import { isInstanceOf } from 'src/shared/helpers/check-types';
import { setSessionStorage } from 'src/shared/helpers/set-session-storage';
import { currentUser } from 'src/shared/state';
import type { CurrentUser, ServerRequest } from 'src/shared/types/interfaces';
import { sendMessage, subscribeToUpdates } from 'src/shared/websocket';

const createRequest = (user: CurrentUser) => ({
  id: crypto.randomUUID(),
  type: 'USER_LOGIN',
  payload: {
    user: {
      login: user.login,
      password: user.password,
    },
  },
});

const handleSuccess = (data: ServerRequest) => {
  window.location.hash = '#main';
  setSessionStorage();
  console.log(data);
};

const handleError = (error: ServerRequest) => {
  const modal = document.querySelector('.modal-error')!;
  const text = modal.querySelector('.modal-error__text');
  const textError = error.payload.error;
  if (text && textError) {
    modal.classList.remove('hidden');
    text.textContent = textError[0].toUpperCase() + textError.slice(1);
  }
};

const serializeForm = (formNode: HTMLFormElement) => {
  const formData = new FormData(formNode);
  const entries = Object.fromEntries(formData.entries());

  if (typeof entries.name === 'string' && typeof entries.password === 'string') {
    currentUser.login = entries.name;
    currentUser.password = entries.password;
    currentUser.isLogined = true;

    const request: ServerRequest = createRequest(currentUser);

    sendMessage(request);
    subscribeToUpdates(handleSuccess, handleError);
  }
};

export const handleForm = (event: Event) => {
  event.preventDefault();

  if (isInstanceOf(event.target, HTMLFormElement)) {
    serializeForm(event.target);
  }
};
