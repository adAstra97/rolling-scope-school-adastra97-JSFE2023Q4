import { createDOMElement } from './helpers/create-element';

const app = createDOMElement('main', 'app');
const container = createDOMElement('div', 'settings');
const settings = createDOMElement('div', 'settings__inner');
const picture = createDOMElement('div', 'picture');
const pictureLabel = createDOMElement('label', 'picture__label', {
  textContent: 'Choose a picture:',
});
const pictureSelect = createDOMElement('select', 'picture__select');
const puzzle = createDOMElement('div', 'puzzle');
const nonogram = createDOMElement('table', 'nonogram');
const nonogramTbody = document.createElement('tbody');
const modalWindow = createDOMElement('div', 'modal');
const modalInner = createDOMElement('div', 'modal__inner');
const modalTitle = createDOMElement('h3', 'modal__title', {
  textContent: 'Great! You have solved the nonogram!',
});

export const addElements = () => {
  document.body.append(app);
  app.append(container);
  app.append(puzzle);
  app.append(modalWindow);

  container.append(settings);
  settings.append(picture);
  picture.append(pictureLabel);
  picture.append(pictureSelect);
  puzzle.append(nonogram);
  nonogram.append(nonogramTbody);
  modalWindow.append(modalInner);
  modalInner.append(modalTitle);
};

export { nonogramTbody, modalWindow, pictureSelect };
