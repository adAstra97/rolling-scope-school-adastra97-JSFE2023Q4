import type { BaseComponent } from 'src/shared/types/interfaces';

export const closeModalError = (modal: BaseComponent) => {
  modal.addClass('hidden');
};
