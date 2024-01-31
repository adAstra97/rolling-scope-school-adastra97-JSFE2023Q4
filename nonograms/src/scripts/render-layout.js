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
const app = createDOMElement('div', 'app');
const header = createDOMElement('header', 'app__header');
const headerContainer = createDOMElement('div', 'app__header-container');
const logo = createDOMElement('span', 'app__logo', {
  textContent: 'Nonograms',
});
const menu = createDOMElement('nav', 'app__menu');
const theme = createDOMElement('button', 'app__theme', {
  textContent: 'Theme',
});
const leaderboard = createDOMElement('button', 'app__leaderboard', {
  textContent: 'Scores',
});
const settingsMenu = createDOMElement('button', 'app__settings', {
  textContent: 'Settings',
});
const main = createDOMElement('div', 'app__main');
const container = createDOMElement('div', 'settings');
const settings = createDOMElement('div', 'settings__inner');
const settingsTop = createDOMElement('div', 'settings__top');
const timer = createDOMElement('div', 'timer');
const timerSpan = createDOMElement('span', 'timer__span', {
  textContent: 'Timer: ',
});
const timerTime = createDOMElement('span', 'timer__time', {
  textContent: '00:00',
});
const soundsBtn = createDOMElement('span', 'sounds', {
  textContent: 'Sound: ON',
});
const crossBtn = createDOMElement('div', 'cross', {
  textContent: 'x',
});
const picture = createDOMElement('div', 'picture');
const pictureLabel = createDOMElement('label', 'picture__label', {
  textContent: 'Choose a picture:',
});
const pictureSelect = createDOMElement('select', 'picture__select');
const randomButton = createDOMElement('button', 'btn btn_black', {
  textContent: 'Random game',
});
const savingContainer = createDOMElement('div', 'saving');
const savingButton = createDOMElement('button', 'btn btn_save', {
  textContent: 'Save game',
  disabled: true,
});
const continueButton = createDOMElement('button', 'btn btn_save', {
  textContent: 'Continue last game',
  disabled: true,
});
const resetButton = createDOMElement('button', 'btn btn_black', {
  textContent: 'Reset game',
});
const puzzle = createDOMElement('div', 'puzzle');
const nonogram = createDOMElement('table', 'nonogram');
const nonogramTbody = document.createElement('tbody');
const solutionButton = createDOMElement('button', 'btn btn_black', {
  textContent: 'Solution',
});
const modalWindow = createDOMElement('div', 'modal');
const modalInner = createDOMElement('div', 'modal__inner');
const modalTitle = createDOMElement('h3', 'modal__title');
const modalButton = createDOMElement('button', 'btn btn_black', {
  textContent: 'Okey',
});
const leaderboardContainer = createDOMElement('div', 'leaderboard');
const leaderboardInner = createDOMElement('div', 'leaderboard__inner');
const leaderboardTitle = createDOMElement('h2', 'leaderboard__title', {
  textContent: 'Scores',
});
const leaderboardEmpty = createDOMElement('div', 'leaderboard__empty', {
  textContent: 'Leaderboard is empty..',
});
const leadersTable = createDOMElement('table', 'leaderboard__table');
const thead = document.createElement('thead');
const headerRow = document.createElement('tr');
const headers = ['№', 'Puzzle', 'Difficulty', 'Time'];

headers.forEach((item) => {
  const th = document.createElement('th');
  th.textContent = item;
  headerRow.append(th);
});

const tbody = document.createElement('tbody');

const leaderboardButton = createDOMElement('button', 'btn btn_black', {
  textContent: 'Close',
});

export const addElements = () => {
  document.body.append(audioBlack);
  document.body.append(audioCross);
  document.body.append(audioEmpty);
  document.body.append(audioWin);
  document.body.append(app);
  main.append(container);
  main.append(puzzle);
  app.append(header);
  app.append(main);
  app.append(modalWindow);
  app.append(leaderboardContainer);

  header.append(headerContainer);
  headerContainer.append(logo);
  headerContainer.append(menu);
  menu.append(theme);
  menu.append(leaderboard);
  menu.append(settingsMenu);

  container.append(settings);
  settings.append(settingsTop);
  settingsTop.append(timer);
  settingsTop.append(soundsBtn);
  settingsTop.append(crossBtn);
  timer.append(timerSpan);
  timer.append(timerTime);
  settings.append(picture);
  picture.append(pictureLabel);
  picture.append(pictureSelect);
  settings.append(randomButton);
  settings.append(savingContainer);
  savingContainer.append(savingButton);
  savingContainer.append(continueButton);
  settings.append(resetButton);
  puzzle.append(nonogram);
  puzzle.append(solutionButton);
  nonogram.append(nonogramTbody);
  modalWindow.append(modalInner);
  modalInner.append(modalTitle);
  modalInner.append(modalButton);
  leaderboardContainer.append(leaderboardInner);
  leaderboardInner.append(leaderboardTitle);
  leaderboardInner.append(leaderboardEmpty);
  thead.append(headerRow);
  leadersTable.append(thead);
  leaderboardInner.append(leadersTable);
  leadersTable.append(tbody);
  leaderboardInner.append(leaderboardButton);
};

export {
  audioBlack,
  audioCross,
  audioEmpty,
  audioWin,
  theme,
  nonogram,
  solutionButton,
  nonogramTbody,
  modalWindow,
  soundsBtn,
  crossBtn,
  timerTime,
  pictureSelect,
  modalTitle,
  modalButton,
  randomButton,
  resetButton,
  savingButton,
  continueButton,
  leaderboard,
  leaderboardEmpty,
  leaderboardContainer,
  leadersTable,
  tbody,
  leaderboardButton,
  settingsMenu,
  settings,
  container,
};
