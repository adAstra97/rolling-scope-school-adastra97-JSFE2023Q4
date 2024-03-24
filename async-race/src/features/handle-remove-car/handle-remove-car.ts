import { getCars, getWinner, removeCar, removeWinner, updatePageTitle } from 'src/shared/api/api';
import { isInstanceOf } from 'src/shared/helpers/check-type';
import { updateGarageBlock } from 'src/shared/helpers/update-garage-block';
import type { BaseComponent, Car, WinnerData } from 'src/shared/types/interfaces';

const disableInputs = (carManagementBlock: BaseComponent) => {
  const [, updateCarBlock] = carManagementBlock.getChildren();
  const [nameInput, colorInput, editButton] = updateCarBlock.getChildren();

  const nameInputNode = nameInput.getNode();
  const colorInputNode = colorInput.getNode();
  const editButtonNode = editButton.getNode();

  if (
    !isInstanceOf(nameInputNode, HTMLInputElement) ||
    !isInstanceOf(colorInputNode, HTMLInputElement) ||
    !isInstanceOf(editButtonNode, HTMLButtonElement)
  )
    throw new Error('Invalid values');

  nameInputNode.value = '';
  nameInputNode.disabled = true;
  colorInputNode.disabled = true;
  editButtonNode.disabled = true;
};

export const handleRemoveCar = (
  event: Event,
  garageBlock: BaseComponent,
  title: BaseComponent,
  carManagementBlock: BaseComponent,
  paginationBlock: BaseComponent,
) => {
  const PAGE = '/garage';
  const selectedCar = localStorage.getItem('selected-car');
  const { target } = event;

  if (isInstanceOf(target, HTMLElement) && target.closest('.remove-car')) {
    const deletingCar = target.closest('.garage__car');

    if (isInstanceOf(deletingCar, HTMLElement)) {
      const carId = deletingCar.dataset.id;

      if (carId) {
        removeCar(carId).then(() => {
          updatePageTitle(title, PAGE);
          getCars(paginationBlock).then((data: Car[]) => updateGarageBlock(data, garageBlock));
          getWinner(carId).then((data: WinnerData[]) => {
            if (data.length !== 0) {
              removeWinner(carId);
            }
          });
        });

        if (carId === selectedCar) {
          disableInputs(carManagementBlock);
        }
      }
    }
  }
};
