import { wordsArray } from './words';
import { debounce } from './debounce';

export const runGame = () => {
  const MAX_VALUE = 6;
  let countClicks = 0;
  let rightLetters = '';
  let usedLetters = new Set();
  let isWin = false;
  let isKeyboard = false;
  let isModalOpen = false;
  let timerId;

  const wordEl = document.querySelector('.game__word');
  const warningLangEl = document.querySelector('.game__lang');
  const hintEl = document.querySelector('.game__hint span');
  const attempts = document.querySelector('.game__attempts span');
  const hangmanImage = document.querySelector('.game__image img');
  const nextHangmanState = document.querySelector('.next-state');
  const keyboardContainer = document.querySelector('.game__keyboard');
  const buttonsArray = keyboardContainer.querySelectorAll('button');

  const modalEl = document.querySelector('.modal');
  const modalAnswerEl = modalEl.querySelector('.modal__answer span');
  const modalTitleEl = modalEl.querySelector('h2');
  const modalImgEl = modalEl.querySelector('img');
  const repeatButtonEl = modalEl.querySelector('button');

  const checkLettersDebounce = debounce((letter) => {
    checkLetters(letter);
  }, 20);

  const restartGame = (event) => {
    event.target.blur();
    wordEl.innerHTML = '';
    countClicks = 0;
    rightLetters = '';
    isWin = false;
    isKeyboard = false;
    isModalOpen = false;
    usedLetters = new Set();
    clearTimeout(timerId);
    hangmanImage.src = './assets/state-0.png';
    nextHangmanState.src = '';
    attempts.textContent = `${countClicks} / ${MAX_VALUE}`;

    buttonsArray.forEach((item) => (item.disabled = false));

    addDataForGame();

    modalEl.addEventListener('animationend', (event) => {
      if (event.animationName === 'fade-out') {
        modalEl.classList.remove('visible', 'invisible');
      }
    });

    setTimeout(() => {
      modalEl.classList.add('invisible');
    }, 20);
  };

  const finishGame = (rightWord) => {
    if (isWin) {
      modalTitleEl.textContent = 'You are alive!';
      modalImgEl.src = './assets/win.png';
      modalImgEl.alt = 'Happy Emoji';
    } else {
      modalTitleEl.textContent = 'You died!';
      modalImgEl.src = './assets/lose.png';
      modalImgEl.alt = 'Dead Emoji';
    }

    isModalOpen = true;
    modalAnswerEl.textContent = rightWord;
    setTimeout(() => {
      modalEl.classList.add('visible');
    }, 0);

    repeatButtonEl.addEventListener('click', restartGame);
  };

  const disableBtn = (symbol, pressedBtn) => {
    if (isKeyboard) {
      const btn = keyboardContainer.querySelector(
        `button[data-key="${symbol.toLowerCase()}"]`,
      );
      btn.disabled = true;
    } else {
      pressedBtn.disabled = true;
    }

    usedLetters.add(symbol.toLowerCase());
  };

  const showLetter = (word, button) => {
    const hiddenLettersEl = wordEl.children;
    const letter = isKeyboard
      ? button.toLowerCase()
      : button.textContent.toLowerCase();

    if (usedLetters.has(letter)) return;

    for (let i = 0; i < word.length; i++) {
      if (word[i] === letter) {
        hiddenLettersEl[i].textContent = letter;
        hiddenLettersEl[i].style.color = 'transparent';

        setTimeout(() => {
          hiddenLettersEl[i].classList.add('visible');
          hiddenLettersEl[i].style.color = '';
        }, 20);

        disableBtn(letter, button);
        rightLetters += letter;
      }
    }

    if (rightLetters.length === word.length) {
      isWin = true;

      finishGame(word);
    }
  };

  const getWrongLetter = (word, button) => {
    const letter = isKeyboard
      ? button.toLowerCase()
      : button.textContent.toLowerCase();

    if (usedLetters.has(letter)) return;

    disableBtn(letter, button);

    countClicks++;
    attempts.textContent = `${countClicks} / ${MAX_VALUE}`;

    nextHangmanState.src = `./assets/state-${countClicks}.png`;
    nextHangmanState.onload = () => {
      timerId = setTimeout(() => {
        hangmanImage.src = `./assets/state-${countClicks}.png`;
        nextHangmanState.style.opacity = '0';
      }, 300);
    };

    nextHangmanState.style.opacity = '1';

    if (countClicks === MAX_VALUE) {
      isWin = false;
      finishGame(word);
    }
  };

  const checkLetters = (event) => {
    if (isModalOpen) return;

    const currentWord = localStorage.getItem('hangman');
    let touchedLetter;

    if (event.type === 'click' && event.target.closest('button')) {
      touchedLetter = event.target;
      isKeyboard = false;
    } else if (
      event.type === 'keyup' &&
      event.key.length === 1 &&
      /[a-zA-Z]/.test(event.key)
    ) {
      if (warningLangEl.classList.contains('visible')) {
        warningLangEl.classList.remove('visible');
      }

      touchedLetter = event.key.toLowerCase();
      console.log(touchedLetter);
      isKeyboard = true;
    } else if (
      event.type === 'keyup' &&
      event.key.length === 1 &&
      !/[a-zA-Z]/.test(event.key)
    ) {
      warningLangEl.classList.add('visible');
      return;
    } else {
      return;
    }

    if (
      touchedLetter &&
      (currentWord.includes(touchedLetter.textContent) ||
        currentWord.includes(touchedLetter))
    ) {
      showLetter(currentWord, touchedLetter);
    } else {
      getWrongLetter(currentWord, touchedLetter);
    }
  };

  const getRandomObjWord = () => {
    return wordsArray[Math.floor(Math.random() * wordsArray.length)];
  };

  const addDataForGame = () => {
    const { word, definition } = getRandomObjWord();

    if (localStorage.getItem('hangman') === word) {
      addDataForGame();
      return;
    } else {
      localStorage.setItem('hangman', word);
    }

    for (let i = 0; i < word.length; i++) {
      const letter = document.createElement('li');
      letter.className = 'game__letter';
      wordEl.append(letter);
    }

    hintEl.textContent = `${definition}`;

    console.log(word);
  };

  keyboardContainer.addEventListener('click', checkLetters);
  document.addEventListener('keyup', (event) => checkLettersDebounce(event));

  addDataForGame();
};
