import type { ServerRequest } from 'src/shared/types/interfaces';

export const changeDeliveryStatus = (data: ServerRequest) => {
  const messageId = data.payload?.message?.id;
  const messageEl = document.querySelector(`[data-id="${messageId}"]`);
  const deliveredStatus = messageEl?.querySelector('.message__delivered');

  if (deliveredStatus) {
    deliveredStatus.textContent = 'Delivered';
  }
};
