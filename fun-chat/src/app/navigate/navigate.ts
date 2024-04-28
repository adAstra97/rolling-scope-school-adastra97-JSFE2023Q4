import { Info } from 'src/pages/info';
import { Login } from 'src/pages/login';
import { Main } from 'src/pages/main';
import { checkAuth } from 'src/shared/helpers/redirect-user';
import type { BaseComponent } from 'src/shared/types/interfaces';
import { closeConnection, openConnection } from 'src/shared/websocket';

const routes: Record<string, () => HTMLElement | BaseComponent> = {
  login: () => Login(),
  main: () => Main(),
  info: () => Info(),
};

const isAuth = (hash: string) => hash !== 'info' && (!window.location.hash || !checkAuth());

export const hashChangeHandler = (layout: BaseComponent) => {
  const hash = window.location.hash.slice(1);

  if (isAuth(hash)) {
    window.location.hash = '#login';
  }

  if (routes[hash]) {
    const callPage = routes[hash];
    layout.destroyChildren();
    layout.append(callPage());
  }

  if (hash === 'main' && checkAuth()) {
    closeConnection();
    openConnection();
  }
};
