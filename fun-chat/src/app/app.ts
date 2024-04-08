import { Layout } from 'src/shared/ui/layout';
import { hashChangeHandler } from './navigate/navigate';

import 'node_modules/modern-normalize/modern-normalize.css';
import './styles/main.scss';

const initApp = () => {
  const layout = Layout();
  const layoutNode = layout.getNode();
  document.body.append(layoutNode);

  window.addEventListener('hashchange', () => hashChangeHandler(layout));
  hashChangeHandler(layout);
};

export default initApp;
