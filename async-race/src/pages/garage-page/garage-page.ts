import { div, h2, span } from 'src/shared/components/tags';
import { getCars } from 'src/shared/api/api';
import './garage-page.scss';

export const GaragePage = async () => {
  const wrapper = div({ className: 'garage-page' });
  const pageNumber = span({ className: 'garage-page__page-number', text: 'Page #1' });

  await getCars()
    .then((data) => {
      const carsQuantity = data.length;
      const title = h2({ text: `Garage (${carsQuantity})` });
      wrapper.append(title);
    })
    .catch((err) => {
      throw new Error(`Server error: ${err}`);
    });

  wrapper.append(pageNumber);
  return wrapper;
};
