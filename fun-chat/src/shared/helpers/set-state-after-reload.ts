import { currentUser } from '../state';
import type { CurrentUser } from '../types/interfaces';
import { getUserData } from './get-user-data';

export const setStateAfterReload = () => {
  const user: CurrentUser = getUserData();
  currentUser.login = user.login;
  currentUser.password = user.password;
  currentUser.isLogined = true;

  return currentUser;
};
