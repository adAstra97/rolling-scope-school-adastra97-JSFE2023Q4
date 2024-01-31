import { clickCells } from './click-cells';
import { colorizeImage } from './colorize-image';
import { drawPuzzle } from './draw-puzzle';
import { createHints } from './helpers/create-hints';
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
  if (localStorage.getItem('saved-state-adAstra97')) {
    continueButton.disabled = false;
  }

  const handleSaveState = () => {
    const currentOption = pictureSelect.value;
    const resultObject = templates.find((item) => item.name === currentOption);

    continueButton.disabled = false;
    localStorage.setItem('result-object-adAstra97', JSON.stringify(resultObject));
    localStorage.setItem('saved-state-adAstra97', JSON.stringify(currentStateArr));
    localStorage.setItem('saved-time-adAstra97', JSON.stringify(timerTime.textContent));
  };

  const handleLoadingState = () => {
    const savedState = JSON.parse(localStorage.getItem('saved-state-adAstra97'));
    const resultTemplate = JSON.parse(localStorage.getItem('result-object-adAstra97'));
    const savedTime = JSON.parse(localStorage.getItem('saved-time-adAstra97'));
    const [hintsX, hintsY] = createHints(resultTemplate.image);

    clearInterval(timerInterval);
    timerTime.textContent = savedTime;

    currentStateArr = savedState;

    pictureSelect.value = resultTemplate.name;
    nonogramTbody.innerHTML = '';

    drawPuzzle(resultTemplate.size, hintsY, hintsX);

    clickCells(savedState, resultTemplate);
    colorizeImage(savedState);
  };

  savingButton.onclick = handleSaveState;
  continueButton.onclick = handleLoadingState;
};
