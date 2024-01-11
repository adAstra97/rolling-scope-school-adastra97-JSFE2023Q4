import '../styles/main.scss';

import { renderLayout } from './render-layout';
import { createKeyboard } from './create-keyboard';
import { createModal } from './create-modal';

window.addEventListener('load', () => {
  renderLayout();
  createModal();
  createKeyboard();
});
