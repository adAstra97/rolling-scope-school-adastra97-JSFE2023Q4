import { generatePuzzle } from './generate-puzzle';
import {
  nonogramTbody,
  pictureSelect,
  resetButton,
  savingButton,
  timerTime,
} from './render-layout';
import { saveGame } from './save-game';
import { timerInterval } from './set-timer';
import { templates } from './templates';

export const addSettings = (arr) => {
  const addOptions = () => {
    for (let i = 0; i < templates.length; i++) {
      const { size, name } = templates[i];
      const option = document.createElement('option');
      option.className = 'picture__option';
      option.setAttribute('value', name);
      option.textContent = `${size}x${size} ${name}`;

      pictureSelect.append(option);
    }
  };

  const chooseOption = async () => {
    clearInterval(timerInterval);
    timerTime.textContent = '00:00';
    const title = event.target.value;
    const chosenOption = templates.find((item) => item.name === title);

    savingButton.disabled = true;
    nonogramTbody.innerHTML = '';
    generatePuzzle(arr, chosenOption);
    saveGame(arr);
  };

  const resetGame = async () => {
    clearInterval(timerInterval);
    timerTime.textContent = '00:00';

    const chosenOption = templates.find(
      (item) => item.name === pictureSelect.value,
    );

    savingButton.disabled = true;
    nonogramTbody.innerHTML = '';
    saveGame(arr);
    generatePuzzle(arr, chosenOption);
  };

  addOptions();

  pictureSelect.addEventListener('change', chooseOption);
  resetButton.addEventListener('click', resetGame);
};
