import { colorizeImage } from './colorize-image';
import { drawPuzzle } from './draw-puzzle';
import { generatePuzzle } from './generate-puzzle';
import { createHints } from './helpers/create-hints';
import {
  nonogram,
  nonogramTbody,
  pictureSelect,
  randomButton,
  resetButton,
  savingButton,
  solutionButton,
  timerTime,
} from './render-layout';
import { saveGame } from './save-game';
import { timerInterval } from './set-timer';
import { templates } from './templates';

const getRandomIndex = (lastIndex) => {
  const newIndex = Math.floor(Math.random() * templates.length);
  if (newIndex === lastIndex) {
    return getRandomIndex(lastIndex);
  } else {
    return newIndex;
  }
};

export const addSettings = (arr) => {
  const addOptions = () => {
    for (let i = 0; i < templates.length; i++) {
      const { size, name } = templates[i];
      const option = document.createElement('option');
      let level;

      switch (size) {
        case 5:
          level = `Easy (${size}x${size})`;
          break;
        case 10:
          level = `Medium (${size}x${size})`;
          break;
        case 15:
          level = `Hard (${size}x${size})`;
          break;
      }

      option.className = 'picture__option';
      option.setAttribute('value', name);

      option.textContent = `${level} ${name}`;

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

  let lastIndex = -1;

  const showRandomGame = () => {
    clearInterval(timerInterval);
    timerTime.textContent = '00:00';

    let randomIndex = getRandomIndex(lastIndex);
    lastIndex = randomIndex;

    pictureSelect.value = templates[randomIndex].name;

    savingButton.disabled = true;
    nonogramTbody.innerHTML = '';
    generatePuzzle(arr, templates[randomIndex]);
  };

  const showSolution = () => {
    clearInterval(timerInterval);
    timerTime.textContent = '00:00';

    const chosenOption = templates.find(
      (item) => item.name === pictureSelect.value,
    );
    const [hintsX, hintsY] = createHints(chosenOption.image);

    savingButton.disabled = true;
    nonogramTbody.innerHTML = '';
    drawPuzzle(chosenOption.size, hintsY, hintsX);

    nonogram.classList.add('disable');
    colorizeImage(chosenOption.image);
  };

  addOptions();

  solutionButton.addEventListener('click', showSolution);
  pictureSelect.addEventListener('change', chooseOption);
  resetButton.addEventListener('click', resetGame);
  randomButton.addEventListener('click', showRandomGame);
};
