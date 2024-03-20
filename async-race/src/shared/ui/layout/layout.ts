import { div } from 'src/shared/components/tags';
import './layout.scss';

export const Layout = () => {
  const layout = div({});
  layout.addClass('container');

  return layout;
};
