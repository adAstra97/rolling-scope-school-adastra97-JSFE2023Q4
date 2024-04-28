import type { ServerRequest } from 'src/shared/types/interfaces';
import { isInstanceOf } from './check-types';

export const changeEditableStatus = (data: ServerRequest) => {
  const messageId = data.payload?.message?.id;
  const messageNewText = data.payload?.message?.text || '';
  const inputMessage = document.querySelector('input[name="message"]');

  if (!isInstanceOf(inputMessage, HTMLInputElement)) throw new Error('Invalid input message');

  const messageEl = document.querySelector(`[data-id="${messageId}"]`);
  const changedStatus = messageEl?.querySelector('.message__changed');
  const changedText = messageEl?.querySelector('.message__text');

  if (changedStatus && changedText) {
    changedStatus.textContent = 'Changed';
    changedText.textContent = messageNewText;
    inputMessage.value = '';
  }
};
