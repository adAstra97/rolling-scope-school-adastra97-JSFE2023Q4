import type { ServerRequest } from '../types/interfaces';
import { Message } from '../ui/message';

export const renderSendMessage = (data: ServerRequest) => {
  const dialogContent = document.querySelector('.dialog');
  const dialogUserName = dialogContent?.querySelector('.dialog__header_name');
  const dialogMessages = dialogContent?.querySelector('.dialog__content');
  const infoMessage = dialogMessages?.querySelector('.dialog__info');
  const messageInput = dialogContent?.querySelector('input');
  infoMessage?.remove(); // удаляю информацию

  if (data.payload && data.payload.message) {
    const message = Message(data.payload.message);

    if (dialogUserName?.textContent === data.payload.message.to) {
      dialogMessages?.append(message.getNode());
    }
  }

  if (messageInput) {
    messageInput.value = '';
  }
};
