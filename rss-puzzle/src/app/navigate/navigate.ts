import { GamePage } from 'src/pages/game';
import { LoginPage } from 'src/pages/login';
import { StartScreenPage } from 'src/pages/start';
import { isInstanceOf } from 'src/shared/helpers/check-types';

export const navigate = (path: string) => {
  const paths: Record<string, HTMLElement> = {
    login: LoginPage().getNode(),
    start: StartScreenPage().getNode(),
    game: GamePage().getNode(),
  };

  const container = document.querySelector('.container');
  const logout = document.querySelector('.logout-btn');

  if (isInstanceOf(container, HTMLElement)) {
    container.innerHTML = '';
    container.append(paths[path]);
  }

  if (isInstanceOf(logout, HTMLButtonElement)) {
    if (path === 'login') {
      logout.classList.add('hidden');
    } else {
      logout.classList.remove('hidden');
    }
  }
};
