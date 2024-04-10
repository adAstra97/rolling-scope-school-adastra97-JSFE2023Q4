import { currentUser } from '../state';

export const setSessionStorage = () => {
  sessionStorage.setItem('fun-chat', JSON.stringify(currentUser));
};
