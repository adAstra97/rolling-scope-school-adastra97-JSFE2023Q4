import { getWinners } from 'src/shared/api/api';
import { isInstanceOf } from 'src/shared/helpers/check-type';
import { updateWinnersBlock } from 'src/shared/helpers/update-winners-block';
import { state } from 'src/shared/state';
import type { BaseComponent, WinnerData } from 'src/shared/types/interfaces';

export const handleWinnersPage = async (
  event: Event,
  winnersBlock: BaseComponent,
  paginationBlock: BaseComponent,
  pageNumber: BaseComponent,
) => {
  if (!isInstanceOf(event.target, HTMLElement)) throw new Error('Invalid event target');

  if (event.target.closest('.prev-button')) {
    if (state.currentWinnersPage > 1) {
      state.currentWinnersPage -= 1;
    }
  } else if (event.target.closest('.next-button')) {
    state.currentWinnersPage += 1;
  }

  localStorage.setItem('current-winners-page', JSON.stringify(state.currentWinnersPage));

  await getWinners(paginationBlock).then((data: WinnerData[]) => updateWinnersBlock(data, winnersBlock));
  pageNumber.setTextContent(`Page #${state.currentWinnersPage}`);
};
