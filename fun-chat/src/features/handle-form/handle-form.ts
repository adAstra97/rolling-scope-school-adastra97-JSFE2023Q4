import { isInstanceOf } from 'src/shared/helpers/check-types';
import { createLoginRequest, getAllAuthUsers, getAllUnauthUsers } from 'src/shared/helpers/create-request';
import { redirectUser } from 'src/shared/helpers/redirect-user';
import { renderUserList } from 'src/shared/helpers/render-user-list';
import { setNoUserState } from 'src/shared/helpers/set-no-user-state';
import { setSessionStorage } from 'src/shared/helpers/set-session-storage';
import { currentUser } from 'src/shared/state';
import type { ServerRequest } from 'src/shared/types/interfaces';
import { sendMessage, subscribeToUpdates } from 'src/shared/websocket';

export const handleSuccess = (data: ServerRequest) => {
  setSessionStorage();
  redirectUser();
  renderUserList(data);
};

export const handleError = (error: ServerRequest) => {
  setNoUserState();
  const modal = document.querySelector('.modal-error')!;
  const text = modal.querySelector('.modal-error__text');
  const textError = error.payload?.error;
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

    sendMessage(createLoginRequest(currentUser));
    sendMessage(getAllAuthUsers());
    sendMessage(getAllUnauthUsers());
    subscribeToUpdates(handleSuccess, handleError);
  }
};

export const handleForm = (event: Event) => {
  event.preventDefault();

  if (isInstanceOf(event.target, HTMLFormElement)) {
    serializeForm(event.target);
  }
};
