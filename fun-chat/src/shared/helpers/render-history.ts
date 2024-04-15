import type { ServerRequest } from '../types/interfaces';
import { Message } from '../ui/message';
import { searchDOMDialog } from './search-dom-dialog';

export const renderHistory = (data: ServerRequest) => {
  const messages = data.payload?.messages;
  const { infoMessage, messagesContainer } = searchDOMDialog();

  if (messagesContainer) messagesContainer.innerHTML = '';

  messages?.forEach((message) => {
    const messageEl = Message(message);
    messagesContainer?.append(messageEl.getNode());
  });

  if (messagesContainer && messagesContainer.children.length > 0) {
    infoMessage?.classList.add('hidden');
  } else {
    infoMessage?.classList.remove('hidden');
  }
};
