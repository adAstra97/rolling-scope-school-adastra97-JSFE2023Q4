import { currentUser } from '../state';
import type { User } from '../types/interfaces';
import { getUserData } from './get-user-data';

export const setStateAfterReload = () => {
  const user: User = getUserData();
  currentUser.login = user.login;
  currentUser.password = user.password;
  currentUser.isLogined = true;

  return currentUser;
};
