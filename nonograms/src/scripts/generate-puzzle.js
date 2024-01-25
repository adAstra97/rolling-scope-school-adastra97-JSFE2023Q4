import { nonogramTbody } from './render-layout';

export const generatePuzzle = (picture) => {
  const { size, name, image, hintsY, hintsX } = picture;
  const currentStateArr = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => 0),
  );

  for (let i = 0; i <= size; i++) {
    const row = document.createElement('tr');

    for (let j = 0; j <= size; j++) {
      const cell = document.createElement('td');

      if (i === 0 && j === 0) {
        cell.className = 'empty';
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
  }

  localStorage.setItem('nonogram', JSON.stringify(image));
  localStorage.setItem('hintsY', JSON.stringify(hintsY));
  localStorage.setItem('hintsX', JSON.stringify(hintsX));
  localStorage.setItem('currentState', JSON.stringify(currentStateArr));
};
