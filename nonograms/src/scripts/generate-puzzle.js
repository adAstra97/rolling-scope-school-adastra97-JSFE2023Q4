import { clickCells } from './click-cells';
import { nonogram, nonogramTbody } from './render-layout';
import { templates } from './templates';

export const generatePuzzle = (currentStateArr, picture = templates[0]) => {
  const { size, name, image, hintsY, hintsX } = picture;
  let isFirstClick = true;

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

  for (let i = 0; i <= size; i++) {
    const row = document.createElement('tr');

    for (let j = 0; j <= size; j++) {
      const cell = document.createElement('td');

      if (i === 0 && j === 0) {
        cell.className = 'empty';
        cell.textContent = 'N';
      } else if (i === 0 && j > 0) {
        cell.className = 'hint top';

        const hint = hintsY[j - 1];
        const container = document.createElement('div');

        hint.forEach((num) => {
          const span = document.createElement('span');
          span.textContent = num;
          container.append(span);
        });

        cell.append(container);
      } else if (i > 0 && j === 0) {
        cell.className = 'hint left';

        const hint = hintsX[i - 1];
        const container = document.createElement('div');

        hint.forEach((num) => {
          const span = document.createElement('span');
          span.textContent = num;
          container.append(span);
        });

        cell.append(container);
      } else {
        if (size === 5) {
          cell.className = 'cell cell_big-size';
        } else if (size === 10) {
          cell.className = 'cell cell_medium-size';
        } else if (size === 15) {
          cell.className = 'cell cell_small-size';
        }

        cell.dataset.row = i - 1;
        cell.dataset.col = j - 1;
      }

      row.append(cell);
    }

    nonogramTbody.appendChild(row);
    nonogram.classList.remove('disable');
  }

  clickCells(currentStateArr, image, isFirstClick);
};
