import type { CurrentUser, ServerRequest, User } from '../types/interfaces';
import { ContactItem } from '../ui/contact-item';
import { getUserData } from './get-user-data';

const createUser = (user: User, contactsList: HTMLUListElement) => {
  const li = ContactItem(user.isLogined, user.login);
  contactsList?.append(li.getNode());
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
};
