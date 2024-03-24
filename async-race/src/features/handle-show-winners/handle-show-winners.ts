import { getWinners, updatePageTitle } from 'src/shared/api/api';
import { updateWinnersBlock } from 'src/shared/helpers/update-winners-block';
import { state } from 'src/shared/state';
import type { BaseComponent, WinnerData } from 'src/shared/types/interfaces';

export const handleShowWinners = async (winnersPage: BaseComponent, garagePage: BaseComponent) => {
  const PAGE = '/winners';
  const [title, pageNumber, winnersBlock, paginationBlock] = winnersPage.getChildren();

  localStorage.setItem('current-winners-page', JSON.stringify(state.currentWinnersPage));

  await updatePageTitle(title, PAGE);
  await getWinners(paginationBlock).then((data: WinnerData[]) => updateWinnersBlock(data, winnersBlock));

  winnersPage.addClass('visible');
  garagePage.addClass('hidden');
};
