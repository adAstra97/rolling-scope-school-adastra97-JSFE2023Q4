import { clickCells } from './click-cells';
import { drawPuzzle } from './draw-puzzle';
import {
  continueButton,
  nonogramTbody,
  pictureSelect,
  savingButton,
  timerTime,
} from './render-layout';
import { timerInterval } from './set-timer';
import { templates } from './templates';

export const saveGame = (currentStateArr) => {
  if (localStorage.getItem('saved-state')) {
    continueButton.disabled = false;
  }

  const handleSaveState = () => {
    const currentOption = pictureSelect.value;
    const resultObject = templates.find((item) => item.name === currentOption);

    continueButton.disabled = false;
    localStorage.setItem('result-object', JSON.stringify(resultObject));
    localStorage.setItem('saved-state', JSON.stringify(currentStateArr));
    localStorage.setItem('saved-time', JSON.stringify(timerTime.textContent));
  };

  const handleLoadingState = () => {
    const savedState = JSON.parse(localStorage.getItem('saved-state'));
    const resultTemplate = JSON.parse(localStorage.getItem('result-object'));
    const savedTime = JSON.parse(localStorage.getItem('saved-time'));

    clearInterval(timerInterval);
    timerTime.textContent = savedTime;

    currentStateArr = savedState;

    pictureSelect.value = resultTemplate.name;
    nonogramTbody.innerHTML = '';
    drawPuzzle(
      resultTemplate.size,
      resultTemplate.hintsY,
      resultTemplate.hintsX,
    );

    clickCells(savedState, resultTemplate);

    for (let i = 0; i < savedState.length; i++) {
      for (let j = 0; j < savedState.length; j++) {
        if (savedState[i][j] === 1) {
          const selector = `.cell[data-row="${i}"][data-col="${j}"]`;
          const cell = nonogramTbody.querySelector(selector);
          cell.classList.add('clicked');
        } else if (savedState[i][j] === -1) {
          const selector = `.cell[data-row="${i}"][data-col="${j}"]`;
          const cell = nonogramTbody.querySelector(selector);
          cell.textContent = 'X';
        }
      }
    }

    console.log(currentStateArr);
  };

  savingButton.onclick = handleSaveState;
  continueButton.onclick = handleLoadingState;

};
