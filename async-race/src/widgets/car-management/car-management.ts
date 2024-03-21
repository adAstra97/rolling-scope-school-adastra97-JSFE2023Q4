import { CreateCarForm } from 'src/shared/ui/create-car-form';
import { handleCreateCar } from 'src/features/handle-create-car';
import './car-management.scss';
import type { BaseComponent } from 'src/shared/types/interfaces';

export const CarManagement = (title: BaseComponent, garageBlock: BaseComponent) => {
  const createCarBlock = CreateCarForm();
  const [, , createButton] = createCarBlock.getChildren();

  createButton.addListener('click', () => handleCreateCar(createCarBlock, title, garageBlock));
  return createCarBlock;
};
