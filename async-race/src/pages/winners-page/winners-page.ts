import { div, h2, span } from 'src/shared/components/tags';
import './winners-page.scss';
import { WINNERS, getQuantity } from 'src/shared/api/api';

export const WinnersPage = async () => {
  const wrapper = div({ className: 'winners-page' });
  const pageNumber = span({ className: 'garage-page__page-number', text: 'Page #1' });

  await getQuantity(WINNERS)
    .then((data) => {
      const winnersQuantity = data;
      const title = h2({ text: `Winners (${winnersQuantity})` });
      wrapper.append(title);
    })
    .catch((err) => {
      throw new Error(`Server error: ${err}`);
    });

  wrapper.append(pageNumber);
  return wrapper;
};
