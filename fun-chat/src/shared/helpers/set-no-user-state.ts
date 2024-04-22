import { currentUser } from 'src/shared/state';

export const setNoUserState = () => {
  currentUser.isLogined = false;
  currentUser.login = '';
  currentUser.password = null;
  sessionStorage.setItem('fun-chat', JSON.stringify(currentUser));
};
