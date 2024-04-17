import type { ServerRequest } from '../types/interfaces';
import { Divider } from '../ui/divider';
import { Message } from '../ui/message';
import { isInstanceOf } from './check-types';
import { searchDOMDialog } from './search-dom-dialog';

const scrollHistoryWithUnreadMessage = (messagesContainer: HTMLDivElement) => {
  const dividerEl = document.querySelector('.divider') as HTMLDivElement;

  if (messagesContainer && dividerEl) {
    const unreadHeight = messagesContainer.scrollHeight - dividerEl.offsetTop;

    if (unreadHeight >= messagesContainer.offsetHeight) {
      dividerEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      messagesContainer.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  } else {
    messagesContainer.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }
};

const hideInfoMessage = (messagesContainer: HTMLDivElement, infoMessage: Element) => {
  if (messagesContainer && messagesContainer.children.length > 0) {
    infoMessage?.classList.add('hidden');
  } else {
    infoMessage?.classList.remove('hidden');
  }
};

export const renderHistory = (data: ServerRequest) => {
  const messages = data.payload?.messages;
  const firstUnreadingMessage = messages?.find((item) => !item.status?.isReaded);
  const { dialogUserName, infoMessage, messagesContainer } = searchDOMDialog();
  const divider = Divider();
  let messageNode: HTMLDivElement | undefined;
  const dividerNode = divider.getNode();

  if (!isInstanceOf(messagesContainer, HTMLDivElement)) throw new Error('Invalid type');
  if (messagesContainer) messagesContainer.innerHTML = '';

  messages?.forEach((message) => {
    messageNode = Message(message).getNode();

    if (firstUnreadingMessage?.id === message.id && dialogUserName?.textContent === message.from) {
      messagesContainer.append(dividerNode);
    }

    messagesContainer.append(messageNode);
  });

  hideInfoMessage(messagesContainer, infoMessage!);
  scrollHistoryWithUnreadMessage(messagesContainer);
};
