import { div } from 'src/shared/components/tags';
import { HeaderMain } from 'src/shared/ui/header-main';
import { handleExit } from 'src/features/handle-exit';
import { ContactsMain } from 'src/shared/ui/contacts-main';
import { FooterMain } from 'src/shared/ui/footer-main';
import { handleSearchUsers } from 'src/features/handle-search-users';
import { DialogMain } from 'src/shared/ui/dialog-main';
import { handleChooseUser } from 'src/features/handle-choose-user';
import { handleSendMessage } from 'src/features/handle-send-message';
import { removeDivider } from 'src/features/remove-dividing-line/remove-dividing-line';
import { ContextMenu } from 'src/shared/ui/context-menu';
import { showContextMenu } from 'src/features/show-context-menu';
import { handleChangeMessage } from 'src/features/handle-change-message';
import { handleRemoveMessage } from 'src/features/handle-remove-message';
import { handleToInfoPage } from 'src/features/handle-to-info-page';

import './main.scss';

export const Main = () => {
  const headerMain = HeaderMain();
  const footerMain = FooterMain();
  const contactsMain = ContactsMain();
  const dialogMain = DialogMain();
  const contextMenu = ContextMenu();
  const [searchInput, usersList] = contactsMain.getChildren();
  const contentMain = div({ className: 'main__content' }, contactsMain, dialogMain);
  const [, , buttons] = headerMain.getChildren();
  const [infoButton, exitButton] = buttons.getChildren();
  const [changeBtn, removeBtn] = contextMenu.getChildren();
  const [recipientBlock, messages, sendForm] = dialogMain.getChildren();

  exitButton.addListener('click', handleExit);
  infoButton.addListener('click', handleToInfoPage);
  searchInput.addListener('input', (event) => handleSearchUsers(usersList, event));
  usersList.addListener('click', (event) => handleChooseUser(dialogMain, event));
  sendForm.addListener('submit', handleSendMessage);
  messages.addListener('click', (event) => removeDivider(event));
  messages.addListener('wheel', (event) => removeDivider(event));
  messages.addListener('touchmove', (event) => removeDivider(event));
  messages.addListener('contextmenu', (event) => showContextMenu(messages, contextMenu, event as MouseEvent));
  changeBtn.addListener('click', handleChangeMessage);
  removeBtn.addListener('click', handleRemoveMessage);

  return div({ className: 'main' }, headerMain, contentMain, contextMenu, footerMain);
};
