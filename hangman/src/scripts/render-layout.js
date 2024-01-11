export const renderLayout = () => {
  const mainContainer = document.createElement('div');

  //image & title
  const gameColumnLeft = document.createElement('div');
  const imageContainer = document.createElement('div');
  const imageGallows = document.createElement('img');
  const title = document.createElement('h1');

  //word & keyboard
  const gameColumnRight = document.createElement('div');
  const word = document.createElement('ul');
  const hint = document.createElement('p');
  const attempts = document.createElement('span');
  const keyboard = document.createElement('div');

  mainContainer.className = 'game';
  gameColumnLeft.className = 'game__column-left';
  gameColumnRight.className = 'game__column-right';
  imageContainer.className = 'game__image';
  word.className = 'game__word';
  hint.className = 'game__hint';
  attempts.className = 'game__attempts';
  keyboard.className = 'game__keyboard';

  imageGallows.src = './assets/gallows.png';
  imageGallows.alt = 'gallows';

  title.textContent = 'Hangman Game';
  hint.innerHTML =
    'Hint: &nbsp;<span>Lorem ipsum Lorem ipsum Lorem ipsum Lorem ipsum Lorem ipsum </span>';
  attempts.innerHTML = 'Incorrect guesses: &nbsp;<span>0 / 6</span>';

  for (let i = 0; i < 7; i++) {
    const letter = document.createElement('li');
    letter.className = 'game__letter';
    word.append(letter);
  }

  document.body.append(mainContainer);
  mainContainer.append(gameColumnLeft);
  mainContainer.append(gameColumnRight);
  gameColumnLeft.append(imageContainer);
  gameColumnLeft.append(title);
  imageContainer.append(imageGallows);

  gameColumnRight.append(word);
  gameColumnRight.append(hint);
  gameColumnRight.append(attempts);
  gameColumnRight.append(keyboard);
};
