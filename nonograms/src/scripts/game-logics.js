import { templates } from './templates';
import { generatePuzzle } from './generate-puzzle';
import { addSettings } from './add-settings';

export const startGame = () => {
  const currentArr = [];
  generatePuzzle(currentArr, templates[0]);
  addSettings(currentArr);
};
