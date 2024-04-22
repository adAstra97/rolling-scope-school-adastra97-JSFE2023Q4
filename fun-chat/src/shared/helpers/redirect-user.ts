import type { User } from 'src/shared/types/interfaces';
import { getUserData } from 'src/shared/helpers/get-user-data';

export const checkAuth = () => {
  const user: User = getUserData();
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
