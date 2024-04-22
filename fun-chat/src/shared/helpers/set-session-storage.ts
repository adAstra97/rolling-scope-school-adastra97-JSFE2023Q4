import { currentUser } from 'src/shared/state';

export const setSessionStorage = () => {
  sessionStorage.setItem('fun-chat', JSON.stringify(currentUser));
};
