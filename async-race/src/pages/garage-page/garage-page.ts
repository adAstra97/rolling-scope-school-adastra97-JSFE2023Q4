import type { Car } from 'src/shared/types/interfaces';
import { div, h2, span } from 'src/shared/components/tags';
import { CarManagement } from 'src/widgets/car-management';
import { getCars, updatePageTitle } from 'src/shared/api/api';
import { CarGarageBlock } from 'src/widgets/car-garage-block';
import { updateGarageBlock } from 'src/shared/helpers/update-garage-block';
import { handleSelectCar } from 'src/features/handle-select-car';
import './garage-page.scss';
import { handleRemoveCar } from 'src/features/handle-remove-car';

export const GaragePage = async () => {
  const PAGE = '/garage';
  const title = h2({ text: `Garage (4)` });
  const garageBlock = CarGarageBlock();
  const carManagementBlock = CarManagement(title, garageBlock);
  const wrapper = div({ className: 'garage-page' }, carManagementBlock);
  const pageNumber = span({ className: 'garage-page__page-number', text: 'Page #1' });

  await updatePageTitle(title, PAGE);
  await getCars().then((data: Car[]) => updateGarageBlock(data, garageBlock));

  wrapper.appendChildren([title, pageNumber, garageBlock]);

  garageBlock.addListener('click', (event) => handleSelectCar(event, carManagementBlock));
  garageBlock.addListener('click', (event) => handleRemoveCar(event, garageBlock, title, carManagementBlock));

  return wrapper;
};
