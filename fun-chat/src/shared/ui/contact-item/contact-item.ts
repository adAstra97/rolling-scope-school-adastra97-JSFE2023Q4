import { div, li, span } from 'src/shared/components/tags';
import './contact-item.scss';

export const ContactItem = (status: boolean, name: string) => {
  const statusUser = div({ className: 'status' });
  const nameUser = span({ className: 'username', text: name });
  const userLeft = div({ className: 'users__item_left' }, statusUser, nameUser);
  const numMessages = div({ className: 'num-messages' });
  const userRight = div({ className: 'users__item_right' }, numMessages);
  return li({ className: `users__item ${status ? 'active' : 'inactive'}` }, userLeft, userRight);
};
