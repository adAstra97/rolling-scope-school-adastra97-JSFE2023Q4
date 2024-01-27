import { createDOMElement } from './helpers/create-element';

const audioBlack = createDOMElement('audio', '', {
  src: './audio/black.wav',
});
const audioCross = createDOMElement('audio', '', {
  src: './audio/cross.wav',
});
const audioEmpty = createDOMElement('audio', '', {
  src: './audio/empty.wav',
});
const audioWin = createDOMElement('audio', '', {
  src: './audio/win.wav',
});
const app = createDOMElement('main', 'app');
const container = createDOMElement('div', 'settings');
const settings = createDOMElement('div', 'settings__inner');
const timer = createDOMElement('div', 'timer');
const timerSpan = createDOMElement('span', 'timer__span', {
  textContent: 'Timer: ',
});
const timerTime = createDOMElement('span', 'timer__time', {
  textContent: '00:00',
});
const picture = createDOMElement('div', 'picture');
const pictureLabel = createDOMElement('label', 'picture__label', {
  textContent: 'Choose a picture:',
});
const pictureSelect = createDOMElement('select', 'picture__select');
const resetButton = createDOMElement('button', 'reset btn-black', {
  textContent: 'Reset game',
});
const puzzle = createDOMElement('div', 'puzzle');
const nonogram = createDOMElement('table', 'nonogram');
const nonogramTbody = document.createElement('tbody');
const modalWindow = createDOMElement('div', 'modal');
const modalInner = createDOMElement('div', 'modal__inner');
const modalTitle = createDOMElement('h3', 'modal__title');
const modalButton = createDOMElement('button', 'modal__btn btn-black', {
  textContent: 'Okey',
});

export const addElements = () => {
  document.body.append(audioBlack);
  document.body.append(audioCross);
  document.body.append(audioEmpty);
  document.body.append(audioWin);
  document.body.append(app);
  app.append(container);
  app.append(puzzle);
  app.append(modalWindow);

  container.append(settings);
  settings.append(timer);
  timer.append(timerSpan);
  timer.append(timerTime);
  settings.append(picture);
  picture.append(pictureLabel);
  picture.append(pictureSelect);
  settings.append(resetButton);
  puzzle.append(nonogram);
  nonogram.append(nonogramTbody);
  modalWindow.append(modalInner);
  modalInner.append(modalTitle);
  modalInner.append(modalButton);
};

export {
  audioBlack,
  audioCross,
  audioEmpty,
  audioWin,
  nonogram,
  nonogramTbody,
  modalWindow,
  timerTime,
  pictureSelect,
  modalTitle,
  modalButton,
  resetButton,
};
