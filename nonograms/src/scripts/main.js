import '../styles/main.scss';

import { addElements } from './render-layout';
import { runGame } from './game-process';
import { finishGame } from './finish-game';
import { changeTheme } from './change-theme';
import { showLeaderboard } from './show-leaderboard';
import { setMobileSettings } from './set-mobile-settings';
import { toggleSounds } from './toggle-sounds';

window.addEventListener('load', () => {
  changeTheme();
  toggleSounds();
  addElements();
  runGame();
  finishGame();
  showLeaderboard();
  setMobileSettings();
});
