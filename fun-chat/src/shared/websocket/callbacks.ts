import { redirectUser } from '../helpers/redirect-user';
import { renderSendMessage } from '../helpers/render-send-message';
import { renderUserList } from '../helpers/render-user-list';
import { setNoUserState } from '../helpers/set-no-user-state';
import { setSessionStorage } from '../helpers/set-session-storage';
import type { ServerRequest } from '../types/interfaces';

export const handleSuccess = (data: ServerRequest) => {
  if (data.type === 'MSG_SEND') {
    renderSendMessage(data);
  } else {
    setSessionStorage();
    redirectUser();
    renderUserList(data);
  }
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
