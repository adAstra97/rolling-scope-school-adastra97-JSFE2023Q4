import { setNoUserState } from 'src/shared/helpers/set-no-user-state';
import type { BaseComponent } from 'src/shared/types/interfaces';

export const closeModalError = (modal: BaseComponent) => {
  setNoUserState();
  window.location.hash = '#login';
  modal.addClass('hidden');
};
