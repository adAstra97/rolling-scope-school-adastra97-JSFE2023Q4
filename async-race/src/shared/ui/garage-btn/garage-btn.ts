import { button } from 'src/shared/components/tags';

export const GarageButton = () => {
  const garageBtn = button({ type: 'button', className: 'header__btn' });
  garageBtn.setTextContent('To garage');
  return garageBtn;
};
