import type { BaseComponent } from '../types/interfaces';

export const disablePagination = (
  paginationBlock: BaseComponent,
  totalCount: string,
  itemsPerPage: number,
  currentPage: number,
) => {
  const [prevButton, nextButton] = paginationBlock.getChildren();
  const totalPages = Math.ceil(+totalCount / itemsPerPage);
  (prevButton.getNode() as HTMLButtonElement).disabled = currentPage === 1;
  (nextButton.getNode() as HTMLButtonElement).disabled = currentPage >= totalPages;
};
