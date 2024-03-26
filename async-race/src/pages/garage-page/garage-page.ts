import type { Car } from 'src/shared/types/interfaces';
import { state } from 'src/shared/state';
import { div, h2, span } from 'src/shared/components/tags';
import { CarManagement } from 'src/widgets/car-management';
import { getCars, updatePageTitle } from 'src/shared/api/api';
import { CarGarageBlock } from 'src/widgets/car-garage-block';
import { updateGarageBlock } from 'src/shared/helpers/update-garage-block';
import { handleSelectCar } from 'src/features/handle-select-car';
import { handleRemoveCar } from 'src/features/handle-remove-car';
import { Pagination } from 'src/widgets/pagination';
import { handlePrevPage } from 'src/features/handle-prev-page';
import { handleNextPage } from 'src/features/handle-next-page';
import { handleStartEngine } from 'src/features/handle-start-engine';
import { handleStopEngine } from 'src/features/handle-stop-engine';

import './garage-page.scss';

export const GaragePage = async () => {
  const PAGE = '/garage';
  const title = h2({ text: `Garage (4)` });
  const garageBlock = CarGarageBlock();
  const paginationBlock = Pagination();
  const carManagementBlock = CarManagement(title, garageBlock, paginationBlock);
  const [prevButton, nextButton] = paginationBlock.getChildren();
  const wrapper = div({ className: 'garage-page' });
  const pageNumber = span({ className: 'garage-page__page-number', text: `Page #${state.currentGaragePage}` });

  await updatePageTitle(title, PAGE);
  await getCars(paginationBlock).then((data: Car[]) => updateGarageBlock(data, garageBlock));

  wrapper.appendChildren([carManagementBlock, title, pageNumber, garageBlock, paginationBlock]);

  garageBlock.addListener('click', (event) => handleSelectCar(event, carManagementBlock));
  garageBlock.addListener('click', (event) =>
    handleRemoveCar(event, garageBlock, title, carManagementBlock, paginationBlock),
  );
  garageBlock.addListener('click', (event) => handleStartEngine(event, carManagementBlock, paginationBlock));
  garageBlock.addListener('click', (event) => handleStopEngine(event, carManagementBlock, paginationBlock));
  prevButton.addListener('click', () => handlePrevPage(garageBlock, paginationBlock, pageNumber));
  nextButton.addListener('click', () => handleNextPage(garageBlock, paginationBlock, pageNumber));

  return wrapper;
};
