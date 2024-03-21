import { button, div, span } from 'src/shared/components/tags';

import './garage-car-top.scss';

export const GarageCarTop = (model: string) => {
  const selectCarBtn = button({ className: 'select-car', type: 'button', text: 'Select' });
  const removeCarBtn = button({ className: 'remove-car', type: 'button', text: 'Remove' });
  const modelCar = span({ className: 'model-car', text: model });
  const wrapper = div({ className: 'garage__car_top' }, selectCarBtn, removeCarBtn, modelCar);

  return wrapper;
};
