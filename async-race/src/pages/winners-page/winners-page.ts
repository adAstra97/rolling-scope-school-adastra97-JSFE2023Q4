import { div, h2, span } from 'src/shared/components/tags';
import './winners-page.scss';
import { WinnersBlock } from 'src/widgets/winners-block';
// import { updatePageTitle } from 'src/shared/api/api';

export const WinnersPage = async () => {
  // const PAGE = '/winners';
  const title = h2({ text: `Winners (1)` });
  const winnersBlock = WinnersBlock();

  const wrapper = div({ className: 'winners-page' });
  const pageNumber = span({ className: 'garage-page__page-number', text: 'Page #1' });

  // await updatePageTitle(title, PAGE);
  wrapper.appendChildren([title, pageNumber, winnersBlock]);
  return wrapper;
};
