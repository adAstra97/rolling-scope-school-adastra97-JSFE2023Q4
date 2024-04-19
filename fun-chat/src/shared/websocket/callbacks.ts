import { changeDeleteStatus } from '../helpers/change-delete-status';
import { changeDeliveryStatus } from '../helpers/change-delivery-status';
import { changeEditableStatus } from '../helpers/change-editable-status';
import { changeReadStatus } from '../helpers/change-read-status';
import { redirectUser } from '../helpers/redirect-user';
import { renderHistory } from '../helpers/render-history';
import { renderOneMessage } from '../helpers/render-send-message';
import { renderUserList } from '../helpers/render-user-list';
import { setNoUserState } from '../helpers/set-no-user-state';
import { setSessionStorage } from '../helpers/set-session-storage';
import { recipientData } from '../state';
import type { ServerRequest } from '../types/interfaces';

export const handleSuccess = (data: ServerRequest) => {
  switch (data.type) {
    case 'MSG_SEND':
      renderOneMessage(data);
      break;
    case 'MSG_DELIVER':
      changeDeliveryStatus(data);
      break;
    case 'MSG_FROM_USER':
      if (recipientData.name) {
        renderHistory(data);
      }
      break;
    case 'MSG_READ':
      changeReadStatus(data);
      break;
    case 'MSG_EDIT':
      changeEditableStatus(data);
      break;
    case 'MSG_DELETE':
      changeDeleteStatus(data);
      break;
    default:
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
