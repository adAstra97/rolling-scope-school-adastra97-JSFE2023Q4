import { createCar, getCars, updatePageTitle } from 'src/shared/api/api';
import { isInstanceOf } from 'src/shared/helpers/check-type';
import { updateGarageBlock } from 'src/shared/helpers/update-garage-block';
import type { BaseComponent, Car } from 'src/shared/types/interfaces';

export const handleCreateCar = (
  createCarBlock: BaseComponent,
  title: BaseComponent,
  garageBlock: BaseComponent,
  paginationBlock: BaseComponent,
) => {
  const PAGE = '/garage';
  const [nameInput, colorInput] = createCarBlock.getChildren();
  const nameInputNode = nameInput.getNode();
  const colorInputNode = colorInput.getNode();

  if (isInstanceOf(nameInputNode, HTMLInputElement) && isInstanceOf(colorInputNode, HTMLInputElement)) {
    if (nameInputNode.value) {
      createCar(nameInputNode.value, colorInputNode.value).then(() => {
        nameInputNode.value = '';
        updatePageTitle(title, PAGE);
        getCars(paginationBlock).then((data: Car[]) => updateGarageBlock(data, garageBlock));
      });
    }
  }
};
