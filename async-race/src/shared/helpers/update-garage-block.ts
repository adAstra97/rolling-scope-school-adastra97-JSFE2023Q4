import { div } from '../components/tags';
import type { BaseComponent, Car } from '../types/interfaces';
import { GarageCarBottom } from '../ui/garage-car-bottom';
import { GarageCarTop } from '../ui/garage-car-top';
import { createSVG } from './create-svg';

export const updateGarageBlock = (data: Car[], garageBlock: BaseComponent) => {
  garageBlock.destroyChildren();

  data.forEach(({ name, color, id }) => {
    const carImage = createSVG();
    const gElement = carImage.querySelector('g');
    if (gElement) {
      gElement.setAttribute('fill', color);
    }
    const carBlockTop = GarageCarTop(name);
    const carBlockBottom = GarageCarBottom();
    const carBlock = div({ className: 'garage__car' }, carBlockTop, carBlockBottom);
    carBlock.getNode().dataset.id = id.toString();

    carBlockBottom.getNode().append(carImage);
    garageBlock.append(carBlock);
  });
};
