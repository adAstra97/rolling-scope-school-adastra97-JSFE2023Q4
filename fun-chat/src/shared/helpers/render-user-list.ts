import type { CurrentUser, ServerRequest, User } from '../types/interfaces';
import { ContactItem } from '../ui/contact-item';
import { getUserData } from './get-user-data';

const createUser = (user: User, contactsList: HTMLUListElement) => {
  const li = ContactItem(user.isLogined, user.login);
  const liNode = li.getNode();
  liNode.dataset.login = user.login;

  contactsList?.append(liNode);
};

export const renderUserList = async (data: ServerRequest) => {
  const contactsEl = document.querySelector('.main__contacts');
  const contactsList = contactsEl?.querySelector('.users') as HTMLUListElement;

  if (data.type === 'USER_ACTIVE') {
    const user: CurrentUser = await getUserData();
    const filteredUsers = data.payload?.users?.filter((item) => item.login !== user.login);
    filteredUsers?.forEach((item) => createUser(item, contactsList));
  }

  if (data.type === 'USER_INACTIVE') {
    data.payload?.users?.forEach((item) => createUser(item, contactsList));
  }

  if (data.type === 'USER_EXTERNAL_LOGOUT' || data.type === 'USER_EXTERNAL_LOGIN') {
    const user = data.payload?.user;
    const userElement = contactsList.querySelector(`[data-login="${user?.login}"]`);

    if (userElement && data.type === 'USER_EXTERNAL_LOGOUT') {
      contactsList.append(userElement);
      userElement.className = 'users__item inactive';
    } else if (userElement && data.type === 'USER_EXTERNAL_LOGIN') {
      contactsList.prepend(userElement);
      userElement.className = 'users__item active';
    }
  }
};
