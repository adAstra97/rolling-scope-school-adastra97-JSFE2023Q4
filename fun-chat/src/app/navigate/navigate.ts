import { Info } from 'src/pages/info';
import { Login } from 'src/pages/login';
import { Main } from 'src/pages/main';
import type { BaseComponent } from 'src/shared/types/interfaces';

const routes: Record<string, () => HTMLElement | BaseComponent> = {
  login: () => Login(),
  main: () => Main(),
  info: () => Info(),
};

export const hashChangeHandler = (layout: BaseComponent) => {
  if (!window.location.hash) {
    window.location.hash = '#login';
  }
  const hash = window.location.hash.slice(1);
  if (routes[hash]) {
    const callPage = routes[hash];
    layout.destroyChildren();
    layout.append(callPage());
  } else {
    console.log('Page not found');
  }
};
