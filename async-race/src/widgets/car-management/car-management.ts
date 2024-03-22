import { CreateCarForm } from 'src/shared/ui/create-car-form';
import { handleCreateCar } from 'src/features/handle-create-car';
import type { BaseComponent } from 'src/shared/types/interfaces';
import { EditCarForm } from 'src/shared/ui/edit-car-form';
import { div } from 'src/shared/components/tags';
import { handleEditCar } from 'src/features/handle-edit-car';
import './car-management.scss';

export const CarManagement = (title: BaseComponent, garageBlock: BaseComponent, paginationBlock: BaseComponent) => {
  const createCarBlock = CreateCarForm();
  const updateCarBlock = EditCarForm();
  const wrapperManagement = div({ className: 'garage-page__management' }, createCarBlock, updateCarBlock);

  const [, , createButton] = createCarBlock.getChildren();
  const [nameInput, colorInput, editButton] = updateCarBlock.getChildren();

  createButton.addListener('click', () => handleCreateCar(createCarBlock, title, garageBlock, paginationBlock));
  editButton.addListener('click', () => handleEditCar(updateCarBlock, garageBlock, paginationBlock));
  return wrapperManagement;
};
