import { Route } from 'src/shared/types/enums';
import { navigate } from 'src/app/navigate';
import { isKeyInLocalStorage } from 'src/shared/helpers/check-login';
import { Layout } from 'src/shared/ui/layout';
import { LogoutButton } from 'src/shared/ui/logout-button';
import { handleLogout } from 'src/features/handle-logout';

import 'node_modules/modern-normalize/modern-normalize.css';
import './styles/main.scss';

const initApp = () => {
  const layout = Layout().getNode();
  const logoutBtn = LogoutButton();
  document.body.append(logoutBtn.getNode());
  document.body.append(layout);

  logoutBtn.addListener('click', handleLogout);

  if (isKeyInLocalStorage('user')) {
    navigate(Route.Start); // поменять на Start
  } else {
    navigate(Route.Login);
  }
};

export default initApp;
