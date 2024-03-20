import { div, h2 } from 'src/shared/components/tags';
import './winners-page.scss';

export const WinnersPage = () => {
  const title = h2({ text: 'Winners' });
  const wrapper = div({ className: 'winners-page' }, title);
  return wrapper;
};
