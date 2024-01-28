import { clickCells } from './click-cells';
import { drawPuzzle } from './draw-puzzle';
import { templates } from './templates';

export const generatePuzzle = (currentStateArr, picture = templates[0]) => {
  const { size, name, image, hintsY, hintsX } = picture;

  if (currentStateArr.length > 0) {
    currentStateArr.length = 0;
  }

  for (let i = 0; i < size; i++) {
    let subarr = [];

    for (let j = 0; j < size; j++) {
      subarr.push(0);
    }

    currentStateArr.push(subarr);
  }

  drawPuzzle(size, hintsY, hintsX);

  clickCells(currentStateArr, picture);
};
