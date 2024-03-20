import type { BaseComponent } from 'src/shared/types/interfaces';

export const handleHiddenWinners = (winnersPage: BaseComponent) => {
  winnersPage.removeClass('visible');
};
