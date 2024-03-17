import { initialHint } from 'src/shared/helpers/initial-hint';
import type { Component } from 'src/shared/types/interfaces';

let isTranslationVisible = initialHint('isTranslationVisible');
if (isTranslationVisible === undefined) {
  isTranslationVisible = true;
}

const setStateInLocalStorage = () => {
  localStorage.setItem('isTranslationVisible', JSON.stringify(isTranslationVisible));
};

export const changeTranslationHint = (translateBlock: Component, translateButton: Component) => {
  if (isTranslationVisible) {
    translateBlock.getNode().classList.remove('hidden');
    translateButton.getNode().classList.add('active');
  } else {
    translateBlock.getNode().classList.add('hidden');
    translateButton.getNode().classList.remove('active');
  }
};

export const checkTranslationAfterContinue = (translateHint: Component) => {
  if (!isTranslationVisible) {
    translateHint.getNode().classList.add('hidden');
  }
};

export const handleTranslation = (translateBlock: Component, translateButton: Component) => {
  isTranslationVisible = !isTranslationVisible;

  setStateInLocalStorage();
  changeTranslationHint(translateBlock, translateButton);
};

export const resetTranslationHint = () => {
  isTranslationVisible = true;
  setStateInLocalStorage();
};
