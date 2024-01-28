import { generatePuzzle } from './generate-puzzle';
import { addSettings } from './add-settings';
import { saveGame } from './save-game';

const currentArr = [];

export const runGame = () => {
  generatePuzzle(currentArr);
  addSettings(currentArr);
  saveGame(currentArr);
};
