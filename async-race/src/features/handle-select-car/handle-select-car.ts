import { getCar } from 'src/shared/api/api';
import { isInstanceOf } from 'src/shared/helpers/check-type';
import type { BaseComponent, Car } from 'src/shared/types/interfaces';

export const handleSelectCar = (event: Event, carManagementBlock: BaseComponent) => {
  const { target } = event;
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

  if (isInstanceOf(target, HTMLElement) && target.closest('.select-car')) {
    const selectCar = target.closest('.garage__car');

    if (isInstanceOf(selectCar, HTMLElement)) {
      const carId = selectCar.dataset.id;
      if (carId)
        getCar(carId).then((car: Car[]) => {
          const { name, color, id } = car[0];
          nameInputNode.value = name;
          colorInputNode.value = color;
          nameInputNode.disabled = false;
          colorInputNode.disabled = false;
          editButtonNode.disabled = false;
          localStorage.setItem('selected-car', JSON.stringify(id));
        });
    }
  }
};
