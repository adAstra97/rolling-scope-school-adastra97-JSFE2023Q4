import { header } from 'src/shared/components/tags';
import { WinnersButton } from '../winners-btn';
import { GarageButton } from '../garage-btn';

import './header.scss';

export const Header = () => {
  const winnersBtn = WinnersButton();
  const garageBtn = GarageButton();

  const headerEl = header({}, garageBtn, winnersBtn);
  headerEl.addClass('header');

  return headerEl;
};
