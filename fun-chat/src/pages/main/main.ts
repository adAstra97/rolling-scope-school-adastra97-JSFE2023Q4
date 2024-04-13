import { div } from 'src/shared/components/tags';
import { HeaderMain } from 'src/shared/ui/header-main';
import { handleExit } from 'src/features/handle-exit';
import { ContactsMain } from 'src/shared/ui/contacts-main';
import { FooterMain } from 'src/shared/ui/footer-main';
import { handleSearchUsers } from 'src/features/handle-search-users';
import { DialogMain } from 'src/shared/ui/dialog-main';

import './main.scss';

export const Main = () => {
  const headerMain = HeaderMain();
  const footerMain = FooterMain();
  const contactsMain = ContactsMain();
  const dialogMain = DialogMain();
  const [searchInput, usersList] = contactsMain.getChildren();
  const contentMain = div({ className: 'main__content' }, contactsMain, dialogMain);
  const [, , buttons] = headerMain.getChildren();
  const [infoButton, exitButton] = buttons.getChildren();

  exitButton.addListener('click', handleExit);
  searchInput.addListener('input', (event) => handleSearchUsers(usersList, event));

  return div({ className: 'main' }, headerMain, contentMain, footerMain);
};
