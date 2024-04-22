import { isInstanceOf } from 'src/shared/helpers/check-types';
import { chosenMessage, currentUser } from 'src/shared/state';
import type { BaseComponent } from 'src/shared/types/interfaces';

export const showContextMenu = (messages: BaseComponent, contextMenu: BaseComponent, event: MouseEvent) => {
  event.preventDefault();

  const contextMenuNode = contextMenu.getNode();

  if (event.target && isInstanceOf(event.target, HTMLElement)) {
    const message = event.target.closest('.message');
    const sender = message?.querySelector('.message__sender');
    const messageText = message?.querySelector('.message__text');
    if (
      message &&
      sender?.textContent === currentUser.login &&
      messageText?.textContent &&
      isInstanceOf(message, HTMLElement)
    ) {
      chosenMessage.text = messageText.textContent;
      chosenMessage.id = message.dataset.id || '';
      contextMenuNode.style.display = 'flex';
      contextMenuNode.style.left = `${event.pageX}px`;
      contextMenuNode.style.top = `${event.pageY}px`;
    }
  }

  window.addEventListener('click', () => {
    contextMenuNode.style.display = 'none';
  });

  messages.addListener('scroll', () => {
    contextMenuNode.style.display = 'none';
  });
};
