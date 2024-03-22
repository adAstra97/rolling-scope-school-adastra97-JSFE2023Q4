import { state } from '../state';
import type { BaseComponent } from '../types/interfaces';

export const disablePagination = (paginationBlock: BaseComponent, totalCount: string) => {
  const [prevButton, nextButton] = paginationBlock.getChildren();
  const totalPages = Math.ceil(+totalCount / 7);
  (prevButton.getNode() as HTMLButtonElement).disabled = state.currentGaragePage === 1;
  (nextButton.getNode() as HTMLButtonElement).disabled = state.currentGaragePage >= totalPages;
};
