import { isInstanceOf } from 'src/shared/helpers/check-types';
import { readMessage } from 'src/shared/helpers/create-request';
import { searchDOMDialog } from 'src/shared/helpers/search-dom-dialog';
import { recipientData } from 'src/shared/state';
import { sendMessage } from 'src/shared/websocket';

const removeUnreadMessageNum = () => {
  const contactEl = document.querySelector(`[data-login="${recipientData.name}"]`);
  const numMessages = contactEl?.querySelector('.num-messages');
  if (numMessages) numMessages.textContent = '';
};

export const removeDivider = (event?: Event) => {
  const { dialogMessages } = searchDOMDialog();
  if (!isInstanceOf(dialogMessages, HTMLDivElement)) throw new Error('Incorrect type');
  const isScroll = dialogMessages.scrollHeight > dialogMessages.offsetHeight;
  if (event && event.type === 'wheel' && !isScroll) return;

  let dividingLine = document.querySelector('.divider');
  const originalDividingLine = dividingLine;

  if (dividingLine) {
    const elementsAfterDivider = [];

    while (dividingLine.nextElementSibling) {
      elementsAfterDivider.push(dividingLine.nextElementSibling.children[0]);
      dividingLine = dividingLine.nextElementSibling;
    }

    elementsAfterDivider.forEach((item) => {
      if (!isInstanceOf(item, HTMLDivElement)) throw new Error('Incorrect type');
      const messageId = item.dataset.id;

      if (typeof messageId === 'string') {
        sendMessage(readMessage(messageId));
      }
    });
  }

  if (originalDividingLine) {
    originalDividingLine.remove();
    removeUnreadMessageNum();
  }
};
