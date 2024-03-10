import { router } from 'src/app/router';

export const handleLogout = () => {
  localStorage.removeItem('user');
  router('login');
};
