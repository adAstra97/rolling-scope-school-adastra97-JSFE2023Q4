import { generatePuzzle } from './generate-puzzle';
import { addSettings } from './add-settings';

const currentArr = [];

export const runGame = () => {
  generatePuzzle(currentArr);
  addSettings(currentArr);
};
