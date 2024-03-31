import type { BaseComponent } from 'src/shared/types/interfaces';

export const handleHiddenWinners = (winnersPage: BaseComponent, garagePage: BaseComponent, header: BaseComponent) => {
  const [garageBtn, winnersBtn] = header.getChildren();
  winnersPage.removeClass('visible');
  garagePage.removeClass('hidden');
  winnersBtn.removeClass('disabled');
  garageBtn.addClass('disabled');
};
