import { getWinners, updatePageTitle } from 'src/shared/api/api';
import { updateWinnersBlock } from 'src/shared/helpers/update-winners-block';
import type { BaseComponent, WinnerData } from 'src/shared/types/interfaces';

export const handleShowWinners = async (
  winnersPage: BaseComponent,
  garagePage: BaseComponent,
  header: BaseComponent,
) => {
  const PAGE = '/winners';
  const [title, , winnersBlock, paginationBlock] = winnersPage.getChildren();
  const [garageBtn, winnersBtn] = header.getChildren();
  winnersBtn.addClass('disabled');

  await updatePageTitle(title, PAGE);
  await getWinners(paginationBlock).then((data: WinnerData[]) => updateWinnersBlock(data, winnersBlock));
  garageBtn.removeClass('disabled');

  winnersPage.addClass('visible');
  garagePage.addClass('hidden');
};
