import { generatePuzzle } from './generate-puzzle';
import { nonogramTbody, pictureSelect } from './render-layout';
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

  const chooseOption = () => {
    const title = event.target.value;
    const chosenOption = templates.find((item) => item.name === title);

    nonogramTbody.innerHTML = '';

    generatePuzzle(arr, chosenOption);
  };

  addOptions();

  pictureSelect.addEventListener('change', chooseOption);
};
