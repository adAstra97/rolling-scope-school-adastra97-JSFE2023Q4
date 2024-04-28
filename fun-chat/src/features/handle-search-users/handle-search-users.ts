import { isInstanceOf } from 'src/shared/helpers/check-types';
import type { BaseComponent } from 'src/shared/types/interfaces';

const originalUsers: HTMLElement[] = [];

export const handleSearchUsers = (usersList: BaseComponent, event: Event) => {
  const target = event?.target;

  if (!isInstanceOf(target, HTMLInputElement)) return;

  const searchValue = target.value.toLowerCase();

  if (!originalUsers.length) {
    const { children } = usersList.getNode();
    for (const child of children) {
      if (isInstanceOf(child, HTMLElement)) {
        originalUsers.push(child);
      }
    }
  }

  const filteredUsers = originalUsers.filter((user) => user.textContent?.toLowerCase().startsWith(searchValue));

  usersList.getNode().innerHTML = '';
  filteredUsers.forEach((user) => {
    usersList.append(user);
  });
};
