import { header } from 'src/shared/components/tags';

import './header.scss';

export const Header = () => {
  const headerEl = header({});
  headerEl.addClass('header');

  return headerEl;
};
