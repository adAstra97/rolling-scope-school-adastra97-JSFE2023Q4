import { button, div, image } from 'src/shared/components/tags';
import FlagIcon from 'public/flag.svg?url';
import './garage-car-bottom.scss';

export const GarageCarBottom = () => {
  const startMoveBtn = button({ className: 'start-move', type: 'button', text: 'A' });
  const stopMoveBtn = button({ className: 'stop-move', type: 'button', text: 'B', disabled: true });
  const flagImage = image({ src: FlagIcon, alt: 'flag', className: 'finish' });
  const wrapper = div({ className: 'garage__car_bottom' }, startMoveBtn, stopMoveBtn, flagImage);

  return wrapper;
};
