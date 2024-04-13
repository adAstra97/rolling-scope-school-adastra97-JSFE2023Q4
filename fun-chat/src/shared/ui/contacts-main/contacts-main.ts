import { div, input, ul } from 'src/shared/components/tags';
import './contacts-main.scss';

export const ContactsMain = () => {
  const searchInput = input({ className: 'search-input', placeholder: 'Search...' });
  const usersList = ul({ className: 'users' });
  return div({ className: 'main__contacts' }, searchInput, usersList);
};
