import type { ServerRequest } from '../types/interfaces';
import { searchDOMDialog } from './search-dom-dialog';

export const changeDeleteStatus = (data: ServerRequest) => {
  const { messagesContainer, infoMessage } = searchDOMDialog();
  const messageId = data.payload?.message?.id;
  const messageEl = document.querySelector(`[data-id="${messageId}"]`);
  const messageStatusEl = messageEl?.querySelector('.message__delivered');
  if (messageStatusEl?.textContent !== 'Read') {
    if (!data.id) {
      window.location.reload();
    }
  }

  messageEl?.closest('.message-container')?.remove();

  if (messagesContainer?.children.length === 0) infoMessage?.classList.remove('hidden');
};
