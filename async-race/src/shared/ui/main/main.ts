import { main } from 'src/shared/components/tags';
import './main.scss';

export const Main = () => {
  const mainEl = main({});
  mainEl.addClass('main');

  return mainEl;
};
