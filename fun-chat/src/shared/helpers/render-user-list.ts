import { sendMessage } from 'src/shared/websocket';
import type { ServerRequest, User } from 'src/shared/types/interfaces';
import { ContactItem } from 'src/shared/ui/contact-item';
import { fetchMessageHistory } from 'src/shared/helpers/create-request';
import { currentUser } from 'src/shared/state';

const createUser = (user: User, contactsList: HTMLUListElement) => {
  const userElement = contactsList.querySelector(`[data-login="${user?.login}"]`);
  if (userElement) return;
  const li = ContactItem(user.isLogined ?? false, user.login);
  const liNode = li.getNode();
  liNode.dataset.login = user.login;
  contactsList?.append(liNode);

  sendMessage(fetchMessageHistory(user.login));
};

const handleUserActive = (users: User[], contactsList: HTMLUListElement) => {
  const filteredUsers = users.filter((user) => user.login !== currentUser.login);
  filteredUsers.forEach((user) => createUser(user, contactsList));
};

const handleUserInactive = (users: User[], contactsList: HTMLUListElement) => {
  users.forEach((user) => createUser(user, contactsList));
};

const handleUserExternalStatus = (
  data: ServerRequest,
  contactsList: HTMLUListElement,
  dialogUser: HTMLSpanElement,
  dialogStatus: HTMLSpanElement,
) => {
  const user = data.payload?.user;
  const userElement = contactsList.querySelector(`[data-login="${user?.login}"]`);

  if (userElement && data.type === 'USER_EXTERNAL_LOGOUT') {
    contactsList.append(userElement);
    userElement.className = 'users__item inactive';
  } else if (userElement && data.type === 'USER_EXTERNAL_LOGIN') {
    contactsList.prepend(userElement);
    userElement.className = 'users__item active';
  } else {
    const li = ContactItem(user?.isLogined ?? false, user!.login);
    const liNode = li.getNode();
    liNode.dataset.login = user?.login;
    contactsList?.append(liNode);
  }

  if (user?.login === dialogUser?.textContent) {
    if (dialogStatus) {
      if (data.type === 'USER_EXTERNAL_LOGOUT') {
        dialogStatus.textContent = 'offline';
        dialogStatus.className = 'dialog__header_status inactive';
      } else if (data.type === 'USER_EXTERNAL_LOGIN') {
        dialogStatus.textContent = 'online';
        dialogStatus.className = 'dialog__header_status active';
      }
    }
  }
};

export const renderUserList = async (data: ServerRequest) => {
  if (!currentUser.login) return;

  const contactsEl = document.querySelector('.main__contacts');
  if (!contactsEl) return;
  const contactsList = contactsEl?.querySelector('.users') as HTMLUListElement;
  const dialogHeaderEl = document.querySelector('.dialog__header');
  const dialogUser = dialogHeaderEl?.querySelector('.dialog__header_name') as HTMLSpanElement;
  const dialogStatus = dialogHeaderEl?.querySelector('.dialog__header_status') as HTMLSpanElement;

  const users = data.payload?.users;

  if (data.type === 'USER_ACTIVE' && users) {
    handleUserActive(users, contactsList);
  }

  if (data.type === 'USER_INACTIVE' && users) {
    handleUserInactive(users, contactsList);
  }

  if (data.type === 'USER_EXTERNAL_LOGOUT' || data.type === 'USER_EXTERNAL_LOGIN') {
    handleUserExternalStatus(data, contactsList, dialogUser, dialogStatus);
  }
};
