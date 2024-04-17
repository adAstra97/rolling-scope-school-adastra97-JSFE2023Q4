import { isInstanceOf } from 'src/shared/helpers/check-types';
import { readMessage } from 'src/shared/helpers/create-request';
import { sendMessage } from 'src/shared/websocket';

export const removeDivider = () => {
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

  if (originalDividingLine) originalDividingLine.remove();
};
