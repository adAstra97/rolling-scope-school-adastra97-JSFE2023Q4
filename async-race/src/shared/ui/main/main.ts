import { main } from 'src/shared/components/tags';

export const Main = () => {
  const mainEl = main({});
  mainEl.addClass('main');

  return mainEl;
};
