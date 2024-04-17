import type { ServerRequest } from '../types/interfaces';
import { Message } from '../ui/message';
import { searchDOMDialog } from './search-dom-dialog';

const scrollToLastMessage = (messageNode: HTMLDivElement) => {
  messageNode.scrollIntoView({ behavior: 'smooth', block: 'end' });
};

export const renderOneMessage = (data: ServerRequest) => {
  const { dialogUserName, infoMessage, messagesContainer, messageInput } = searchDOMDialog();

  const message = Message(data);
  const messageNode = message.getNode();

  if (typeof data.id === 'string' && messagesContainer) {
    messagesContainer.append(messageNode);
    scrollToLastMessage(messageNode);
  } else if (dialogUserName?.textContent === data.payload?.message?.from) {
    messagesContainer?.append(messageNode);
    scrollToLastMessage(messageNode);
  } else if (dialogUserName?.textContent !== data.payload?.message?.from) {
    infoMessage?.classList.remove('hidden');
  }

  if (messagesContainer && messagesContainer.children.length > 0) {
    infoMessage?.classList.add('hidden');
  }

  if (messageInput) {
    messageInput.value = '';
  }
};
