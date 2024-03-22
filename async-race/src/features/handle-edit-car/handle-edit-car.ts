import { getCars, updateCar } from 'src/shared/api/api';
import { isInstanceOf } from 'src/shared/helpers/check-type';
import { updateGarageBlock } from 'src/shared/helpers/update-garage-block';
import type { BaseComponent, Car } from 'src/shared/types/interfaces';

export const handleEditCar = (
  updateCarBlock: BaseComponent,
  garageBlock: BaseComponent,
  paginationBlock: BaseComponent,
) => {
  // const PAGE = '/garage';
  const [nameInput, colorInput, editButton] = updateCarBlock.getChildren();
  const nameInputNode = nameInput.getNode();
  const colorInputNode = colorInput.getNode();
  const editButtonNode = editButton.getNode();
  const selectedCarId = localStorage.getItem('selected-car');

  if (
    isInstanceOf(nameInputNode, HTMLInputElement) &&
    isInstanceOf(colorInputNode, HTMLInputElement) &&
    isInstanceOf(editButtonNode, HTMLButtonElement)
  ) {
    if (nameInputNode.value && selectedCarId) {
      nameInputNode.disabled = true;
      colorInputNode.disabled = true;
      editButtonNode.disabled = true;
      updateCar(nameInputNode.value, colorInputNode.value, selectedCarId).then(() => {
        nameInputNode.value = '';
        getCars(paginationBlock).then((data: Car[]) => updateGarageBlock(data, garageBlock));
      });
    }
  }
};
