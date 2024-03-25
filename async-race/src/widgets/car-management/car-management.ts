import { CreateCarForm } from 'src/shared/ui/create-car-form';
import { handleCreateCar } from 'src/features/handle-create-car';
import type { BaseComponent } from 'src/shared/types/interfaces';
import { EditCarForm } from 'src/shared/ui/edit-car-form';
import { div } from 'src/shared/components/tags';
import { handleEditCar } from 'src/features/handle-edit-car';
import { ControlsBlock } from 'src/shared/ui/controls-block';
import { handleGenerateCars } from 'src/features/handle-generate-cars';
import { handleRaceStart } from 'src/features/handle-race-start';
import { handleRaceReset } from 'src/features/handle-race-reset';

import './car-management.scss';

export const CarManagement = (title: BaseComponent, garageBlock: BaseComponent, paginationBlock: BaseComponent) => {
  const createCarBlock = CreateCarForm();
  const updateCarBlock = EditCarForm();
  const controlsBlock = ControlsBlock();

  const wrapperManagement = div(
    { className: 'garage-page__management' },
    createCarBlock,
    updateCarBlock,
    controlsBlock,
  );

  const [, , createButton] = createCarBlock.getChildren();
  const [, , editButton] = updateCarBlock.getChildren();
  const [raceButton, resetButton, generateCarsButton] = controlsBlock.getChildren();

  createButton.addListener('click', () => handleCreateCar(createCarBlock, title, garageBlock, paginationBlock));
  editButton.addListener('click', () => handleEditCar(updateCarBlock, garageBlock, paginationBlock));
  generateCarsButton.addListener('click', () => handleGenerateCars(title, garageBlock, paginationBlock));
  raceButton.addListener('click', () => handleRaceStart(garageBlock, wrapperManagement, paginationBlock));
  resetButton.addListener('click', () => handleRaceReset(garageBlock, wrapperManagement, paginationBlock));

  return wrapperManagement;
};
