import { templates } from './templates';
import { generatePuzzle } from './generate-puzzle';
import { clickCells } from './click-cells';

export const startGame = () => {
  generatePuzzle(templates[6]);
  clickCells();
};
