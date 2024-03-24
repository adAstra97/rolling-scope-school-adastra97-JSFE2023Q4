import type { BaseComponent } from 'src/shared/types/interfaces';

export const handleHiddenWinners = (winnersPage: BaseComponent, garagePage: BaseComponent) => {
  winnersPage.removeClass('visible');
  garagePage.removeClass('hidden');
};
