import { currentUser } from 'src/shared/state';
import type { BaseComponent } from 'src/shared/types/interfaces';

export const closeModalError = (modal: BaseComponent) => {
  currentUser.isLogined = false;
  currentUser.login = null;
  currentUser.password = null;
  sessionStorage.setItem('fun-chat', JSON.stringify(currentUser));
  window.location.hash = '#login';
  modal.addClass('hidden');
};
