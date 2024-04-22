import type { ServerRequest } from 'src/shared/types/interfaces';
import { currentUser } from 'src/shared/state';

export const renderUnreadNumMessagesAfterLoad = (data: ServerRequest) => {
  const messages = data.payload?.messages;
  const user = currentUser.login;
  if (messages && messages.length > 0) {
    const recievedMessages = messages.filter((item) => item.to === user && !item.status?.isReaded);
    const recievedMessagesLength = recievedMessages.length;

    if (recievedMessagesLength === 0) return;
    const senderMessage = recievedMessages[0].from;
    const contactEl = document.querySelector(`[data-login="${senderMessage}"]`);
    const numMessages = contactEl?.querySelector('.num-messages');
    if (numMessages) numMessages.textContent = recievedMessagesLength.toString();
  }
};
