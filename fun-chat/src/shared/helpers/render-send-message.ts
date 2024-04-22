import type { ServerRequest } from 'src/shared/types/interfaces';
import { Divider } from 'src/shared/ui/divider';
import { Message } from 'src/shared/ui/message';
import { isInstanceOf } from 'src/shared/helpers/check-types';
import { scrollHistoryWithUnreadMessage } from 'src/shared/helpers/scroll-history-with-unread-message';
import { searchDOMDialog } from 'src/shared/helpers/search-dom-dialog';

const scrollToLastMessage = (messageNode: HTMLDivElement) => {
  messageNode.scrollIntoView({ behavior: 'smooth', block: 'end' });
};

const addUnreadMessageNum = (from: string | undefined) => {
  const contactEl = document.querySelector(`[data-login="${from}"]`);
  const numMessages = contactEl?.querySelector('.num-messages');
  if (numMessages && numMessages.textContent !== null) {
    numMessages.textContent = (+numMessages.textContent + 1).toString();
  }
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

  if (!data.id) {
    addUnreadMessageNum(data.payload?.message?.from);
  }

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
