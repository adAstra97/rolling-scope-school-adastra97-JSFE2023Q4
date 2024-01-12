export const renderLayout = () => {
  const mainContainer = document.createElement('div');

  //image & title
  const gameColumnLeft = document.createElement('div');
  const imageContainer = document.createElement('div');
  const imageGallows = document.createElement('img');
  const nextHangman = document.createElement('img');
  const title = document.createElement('h1');
  const blood = document.createElement('img');

  //word & keyboard
  const gameColumnRight = document.createElement('div');
  const wordWrapper = document.createElement('div');
  const word = document.createElement('ul');
  const lang = document.createElement('span');
  const hint = document.createElement('p');
  const attempts = document.createElement('span');
  const keyboard = document.createElement('div');

  mainContainer.className = 'game';
  gameColumnLeft.className = 'game__column-left';
  gameColumnRight.className = 'game__column-right';
  imageContainer.className = 'game__image';
  wordWrapper.className = 'game__word-wrapper';
  word.className = 'game__word';
  lang.className = 'game__lang';
  hint.className = 'game__hint';
  attempts.className = 'game__attempts';
  keyboard.className = 'game__keyboard';
  nextHangman.className = 'next-state';
  blood.className = 'blood';

  imageGallows.src = './assets/state-0.png';
  imageGallows.alt = 'Hangman Game';
  nextHangman.src = '';
  nextHangman.alt = 'Next Hangman State';
  blood.src = './assets/blood.png';
  blood.alt = 'Blood Spot';

  title.textContent = 'Hangman Game';
  lang.textContent = 'Only english letters!';
  hint.innerHTML = 'Hint: &nbsp;<span></span>';
  attempts.innerHTML = 'Incorrect guesses: &nbsp;<span>0 / 6</span>';

  document.body.append(mainContainer);
  mainContainer.append(gameColumnLeft);
  mainContainer.append(gameColumnRight);
  gameColumnLeft.append(imageContainer);
  gameColumnLeft.append(title);
  imageContainer.append(imageGallows);
  imageContainer.append(nextHangman);

  gameColumnRight.append(wordWrapper);
  wordWrapper.append(word);
  wordWrapper.append(lang);
  gameColumnRight.append(hint);
  gameColumnRight.append(attempts);
  gameColumnRight.append(keyboard);
  gameColumnRight.append(blood);
};
