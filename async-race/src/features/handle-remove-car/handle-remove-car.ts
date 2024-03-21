import { getCars, removeCar, updatePageTitle } from 'src/shared/api/api';
import { isInstanceOf } from 'src/shared/helpers/check-type';
import { updateGarageBlock } from 'src/shared/helpers/update-garage-block';
import type { BaseComponent, Car } from 'src/shared/types/interfaces';

export const handleRemoveCar = (event: Event, garageBlock: BaseComponent, title: BaseComponent) => {
  const PAGE = '/garage';
  const { target } = event;
  if (isInstanceOf(target, HTMLElement) && target.closest('.remove-car')) {
    const deletingCar = target.closest('.garage__car');

    if (isInstanceOf(deletingCar, HTMLElement)) {
      const carId = deletingCar.dataset.id;

      if (carId) {
        removeCar(carId).then(() => {
          updatePageTitle(title, PAGE);
          getCars().then((data: Car[]) => updateGarageBlock(data, garageBlock));
        });
      }
    }
  }
};
