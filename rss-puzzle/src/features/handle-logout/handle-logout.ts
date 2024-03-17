import { navigate } from 'src/app/navigate';
import { resetHints } from 'src/shared/helpers/reset-hints';

export const handleLogout = () => {
  localStorage.removeItem('user');
  resetHints();
  navigate('login');
};
