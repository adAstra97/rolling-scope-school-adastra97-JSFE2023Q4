import { navigate } from 'src/app/navigate';
import { currentRound } from 'src/pages/game/game-page';
import { resetHints } from 'src/shared/helpers/reset-hints';

const resetSaving = () => {
  localStorage.removeItem('user');

  currentRound.level = 1;
  currentRound.round = 0;
  currentRound.sentence = 0;
};

export const handleLogout = () => {
  resetSaving();
  resetHints();
  navigate('login');
};
