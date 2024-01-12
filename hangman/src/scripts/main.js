import '../styles/main.scss';

import { renderLayout } from './render-layout';
import { createKeyboard } from './create-keyboard';
import { createModal } from './create-modal';
import { runGame } from './game-logics';

window.addEventListener('load', () => {
  renderLayout();
  createModal();
  createKeyboard();
  runGame();
});
