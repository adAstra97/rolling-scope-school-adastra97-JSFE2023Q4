import { Route } from 'src/shared/types/enums';
import { router } from 'src/app/router';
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
    router(Route.Game); // поменять на Start
  } else {
    router(Route.Login);
  }
};

export default initApp;
