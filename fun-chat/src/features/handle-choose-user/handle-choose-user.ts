import { isInstanceOf } from 'src/shared/helpers/check-types';
import type { BaseComponent } from 'src/shared/types/interfaces';

export const handleChooseUser = (recipientBlock: BaseComponent, event: Event) => {
  if (!isInstanceOf(event.target, HTMLElement)) return;

  const user = event.target.closest('.users__item');
  const [recipient, status] = recipientBlock.getChildren();

  if (user) {
    const text = user.querySelector('span');

    if (user.classList.contains('active')) {
      status.setTextContent('online');
      status.removeClass('inactive');
      status.addClass('active');
    } else {
      status.setTextContent('offline');
      status.removeClass('active');
      status.addClass('inactive');
    }

    if (text?.textContent) {
      recipient.setTextContent(text.textContent);
    }
  }
};
