import { div, h2, span } from 'src/shared/components/tags';
import { WinnersBlock } from 'src/widgets/winners-block';
import { Pagination } from 'src/widgets/pagination';
// import { updatePageTitle } from 'src/shared/api/api';
import { handleWinnersPage } from 'src/features/handle-winners-page';
import { handleSortWinners } from 'src/features/handle-sort-winners';

import './winners-page.scss';

export const WinnersPage = async () => {
  // const PAGE = '/winners';
  const title = h2({ text: `Winners (1)` });
  const winnersBlock = WinnersBlock();
  const paginationBlock = Pagination();

  const wrapper = div({ className: 'winners-page' });
  const pageNumber = span({ className: 'garage-page__page-number', text: 'Page #1' });

  // await updatePageTitle(title, PAGE);
  wrapper.appendChildren([title, pageNumber, winnersBlock, paginationBlock]);

  winnersBlock.addListener('click', (event) => handleSortWinners(event, winnersBlock));
  paginationBlock.addListener('click', (event) => handleWinnersPage(event, winnersBlock, paginationBlock, pageNumber));

  return wrapper;
};
