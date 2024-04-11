import { currentUser } from '../state';

export const setNoUserState = () => {
  currentUser.isLogined = false;
  currentUser.login = null;
  currentUser.password = null;
  sessionStorage.setItem('fun-chat', JSON.stringify(currentUser));
};
