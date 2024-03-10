import { main, title } from 'src/shared/components/tags';
import './start-screen-page.scss';

export const StartScreenPage = () => {
  const h1 = title('h1', 'start-page__title', 'English Puzzle');
  return main('main', 'start-page', h1);
};
