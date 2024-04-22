import type { ServerRequest } from 'src/shared/types/interfaces';

export const changeReadStatus = (data: ServerRequest) => {
  if (!data.id) {
    const messageId = data.payload?.message?.id;
    const messageEl = document.querySelector(`[data-id="${messageId}"]`);
    const deliveredStatus = messageEl?.querySelector('.message__delivered');

    if (deliveredStatus) {
      deliveredStatus.textContent = 'Read';
    }
  }
};
