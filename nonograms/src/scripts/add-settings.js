import { generatePuzzle } from './generate-puzzle';
import { modalTitle, nonogramTbody, pictureSelect, resetButton, timerTime } from './render-layout';
import { timerInterval } from './set-timer';
import { templates } from './templates';

export const addSettings = (arr) => {
  let chosenOption;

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

  const chooseOption = () => {
    const title = event.target.value;
    chosenOption = templates.find((item) => item.name === title);

    nonogramTbody.innerHTML = '';
    generatePuzzle(arr, chosenOption);
    clearInterval(timerInterval);
    timerTime.textContent = '00:00';
  };

  const resetGame = () => {
    nonogramTbody.innerHTML = '';
    generatePuzzle(arr, chosenOption);
    clearInterval(timerInterval);
    timerTime.textContent = '00:00';
  };

  addOptions();

  pictureSelect.addEventListener('change', chooseOption);
  resetButton.addEventListener('click', resetGame);
};
