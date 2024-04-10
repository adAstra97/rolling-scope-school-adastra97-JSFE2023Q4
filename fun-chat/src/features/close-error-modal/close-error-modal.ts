import type { BaseComponent } from 'src/shared/types/interfaces';

export const closeModalError = async (modal: BaseComponent) => {
  sessionStorage.setItem('fun-chat', JSON.stringify({ login: null, password: null, isLogined: false }));
  window.location.hash = '#login';
  modal.addClass('hidden');
};
