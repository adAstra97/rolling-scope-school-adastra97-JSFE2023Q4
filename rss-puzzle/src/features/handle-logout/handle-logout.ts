import { navigate } from 'src/app/navigate';

export const handleLogout = () => {
  localStorage.removeItem('user');
  navigate('login');
};
