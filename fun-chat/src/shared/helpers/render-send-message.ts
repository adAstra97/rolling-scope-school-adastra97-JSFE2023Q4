import type { ServerRequest } from '../types/interfaces';
import { Divider } from '../ui/divider';
import { Message } from '../ui/message';
import { isInstanceOf } from './check-types';
import { scrollHistoryWithUnreadMessage } from './scroll-history-with-unread-message';
import { searchDOMDialog } from './search-dom-dialog';

const scrollToLastMessage = (messageNode: HTMLDivElement) => {
  messageNode.scrollIntoView({ behavior: 'smooth', block: 'end' });
};

const addDivider = (messagesContainer: HTMLDivElement) => {
  const dividerEl = document.querySelector('.divider') as HTMLDivElement;
  if (!dividerEl) {
    const divider = Divider();
    const dividerNode = divider.getNode();
    messagesContainer.append(dividerNode);
  }
};

export const renderOneMessage = (data: ServerRequest) => {
  const { dialogUserName, infoMessage, messagesContainer, messageInput } = searchDOMDialog();
  if (!isInstanceOf(messagesContainer, HTMLDivElement)) throw new Error('Invalid type');

  const message = Message(data);
  const messageNode = message.getNode();

  if (typeof data.id === 'string' && messagesContainer) {
    messagesContainer.append(messageNode);
    scrollToLastMessage(messageNode);
  } else if (dialogUserName?.textContent === data.payload?.message?.from) {
    addDivider(messagesContainer);
    messagesContainer?.append(messageNode);
    scrollHistoryWithUnreadMessage(messagesContainer);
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
