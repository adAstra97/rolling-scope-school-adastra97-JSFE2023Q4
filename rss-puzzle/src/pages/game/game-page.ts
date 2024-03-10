import { div, title } from 'src/shared/components/tags';
import './game-page.scss';

export const GamePage = () => {
  const h2 = title('h2', 'game-page__title', 'Game Page');

  return div('div', 'game-page', h2);
};
