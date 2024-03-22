import { getCars } from 'src/shared/api/api';
import { updateGarageBlock } from 'src/shared/helpers/update-garage-block';
import { state } from 'src/shared/state';
import type { BaseComponent, Car } from 'src/shared/types/interfaces';

export const handlePrevPage = async (
  garageBlock: BaseComponent,
  paginationBlock: BaseComponent,
  pageNumber: BaseComponent,
) => {
  if (state.currentGaragePage > 1) {
    state.currentGaragePage -= 1;
    await getCars(paginationBlock).then((data: Car[]) => updateGarageBlock(data, garageBlock));
    pageNumber.setTextContent(`Page #${state.currentGaragePage}`);
  }
};
