import { initialHint } from 'src/shared/helpers/initial-hint';
import type { Component } from 'src/shared/types/interfaces';

let isBackgroundVisible = initialHint('isBackgroundVisible');
if (isBackgroundVisible === undefined) {
  isBackgroundVisible = true;
}

const setStateInLocalStorage = () => {
  localStorage.setItem('isBackgroundVisible', JSON.stringify(isBackgroundVisible));
};

export const changeBackgroundHint = (backgroundBtn: Component, sourceBlock: Component) => {
  const cardInSourceBlock = [...sourceBlock.getNode().children];

  if (isBackgroundVisible) {
    backgroundBtn.getNode().classList.add('active');
    cardInSourceBlock.map((item) => item.classList.remove('invisible'));
  } else {
    backgroundBtn.getNode().classList.remove('active');
    cardInSourceBlock.map((item) => item.classList.add('invisible'));
  }
};

export const checkBackgroundAfterContinue = (sourceBlock: Component) => {
  if (!isBackgroundVisible) {
    const cardInSourceBlock = [...sourceBlock.getNode().children];
    cardInSourceBlock.map((item) => item.classList.add('invisible'));
  }
};

export const handleBackground = (sourceBlock: Component, backgroundBtn: Component) => {
  isBackgroundVisible = !isBackgroundVisible;

  setStateInLocalStorage();
  changeBackgroundHint(backgroundBtn, sourceBlock);
};

export const resetBackgroundHint = () => {
  isBackgroundVisible = true;
  setStateInLocalStorage();
};
