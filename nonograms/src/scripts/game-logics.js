import { templates } from './templates';
import { generatePuzzle } from './generate-puzzle';
import { addSettings } from './add-settings';

export const startGame = () => {
  const resultArr = [];
  generatePuzzle(resultArr, templates[0]);
  addSettings(resultArr);
};
