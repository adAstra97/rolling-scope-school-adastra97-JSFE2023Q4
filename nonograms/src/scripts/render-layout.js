import { createDOMElement } from './helpers/create-element';

const app = createDOMElement('main', 'app');
const container = createDOMElement('div', 'container');
const puzzle = createDOMElement('div', 'puzzle');
const nonogram = createDOMElement('div', 'nonogram');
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

  puzzle.append(nonogram);
  nonogram.append(nonogramTbody);
  modalWindow.append(modalInner);
  modalInner.append(modalTitle)
};

export { nonogramTbody, modalWindow };
