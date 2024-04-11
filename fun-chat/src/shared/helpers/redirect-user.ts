import type { CurrentUser } from '../types/interfaces';
import { getUserData } from './get-user-data';

export const checkAuth = () => {
  const user: CurrentUser = getUserData();
  return user && user.isLogined;
};

export const redirectUser = () => {
  if (window.location.hash === '#info') {
    return;
  }

  if (checkAuth()) {
    if (window.location.hash !== '#main') {
      window.location.replace('#main');
    }
  } else if (window.location.hash !== '#login') {
    window.location.replace('#login');
  }
};
