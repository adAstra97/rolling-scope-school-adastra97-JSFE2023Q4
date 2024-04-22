import { currentUser } from 'src/shared/state';
import type { User } from 'src/shared/types/interfaces';
import { getUserData } from 'src/shared/helpers/get-user-data';

export const setStateAfterReload = () => {
  const user: User = getUserData();
  currentUser.login = user.login;
  currentUser.password = user.password;
  currentUser.isLogined = true;

  return currentUser;
};
