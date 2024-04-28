import { changeDeleteStatus } from 'src/shared/helpers/change-delete-status';
import { changeDeliveryStatus } from 'src/shared/helpers/change-delivery-status';
import { changeEditableStatus } from 'src/shared/helpers/change-editable-status';
import { changeReadStatus } from 'src/shared/helpers/change-read-status';
import { redirectUser } from 'src/shared/helpers/redirect-user';
import { renderHistory } from 'src/shared/helpers/render-history';
import { renderOneMessage } from 'src/shared/helpers/render-send-message';
import { renderUnreadNumMessagesAfterLoad } from 'src/shared/helpers/render-unread-messages-num-after-load';
import { renderUserList } from 'src/shared/helpers/render-user-list';
import { setNoUserState } from 'src/shared/helpers/set-no-user-state';
import { setSessionStorage } from 'src/shared/helpers/set-session-storage';
import { recipientData } from 'src/shared/state';
import type { ServerRequest } from 'src/shared/types/interfaces';

export const handleSuccess = (data: ServerRequest) => {
  const actions: Record<string, () => void> = {
    MSG_SEND: () => renderOneMessage(data),
    MSG_DELIVER: () => changeDeliveryStatus(data),
    MSG_FROM_USER: () => {
      if (recipientData.name) {
        renderHistory(data);
        renderUnreadNumMessagesAfterLoad(data);
      } else {
        renderUnreadNumMessagesAfterLoad(data);
      }
    },
    MSG_READ: () => changeReadStatus(data),
    MSG_EDIT: () => changeEditableStatus(data),
    MSG_DELETE: () => changeDeleteStatus(data),
    default: () => {
      setSessionStorage();
      redirectUser();
      renderUserList(data);
    },
  };

  const action = actions[data.type] || actions.default;
  action();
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
