import type { BaseComponent } from 'src/shared/types/interfaces';

export const handleShowWinners = (winnersPage: BaseComponent) => {
  winnersPage.addClass('visible');
};
