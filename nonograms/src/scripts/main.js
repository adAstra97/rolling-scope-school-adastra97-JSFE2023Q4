import '../styles/main.scss';

import { addElements } from './render-layout';
import { runGame } from './game-process';
import { finishGame } from './finish-game';
import { changeTheme } from './change-theme';

window.addEventListener('load', () => {
  changeTheme();
  addElements();
  runGame();
  finishGame();
});