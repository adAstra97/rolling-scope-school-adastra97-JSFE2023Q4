import { button } from 'src/shared/components/tags';

export const WinnersButton = () => {
  const winnersBtn = button({ type: 'button', className: 'header__btn' });
  winnersBtn.setTextContent('To winners');
  return winnersBtn;
};
