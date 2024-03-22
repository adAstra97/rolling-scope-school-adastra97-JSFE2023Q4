import { button, div } from 'src/shared/components/tags';
import './pagination.scss';

export const Pagination = () => {
  const prevButton = button({ className: 'prev-button', type: 'button', text: 'Prev page' });
  const nextButton = button({ className: 'next-button', type: 'button', text: 'Next page' });
  const paginationBlock = div({ className: 'pagination' }, prevButton, nextButton);

  return paginationBlock;
};
