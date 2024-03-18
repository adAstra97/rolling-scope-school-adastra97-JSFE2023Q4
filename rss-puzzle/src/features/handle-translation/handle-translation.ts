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
    translateBlock.removeClass('hidden');
    translateButton.addClass('active');
  } else {
    translateBlock.addClass('hidden');
    translateButton.removeClass('active');
  }
};

export const checkTranslationAfterContinue = (translateHint: Component) => {
  if (!isTranslationVisible) {
    translateHint.addClass('hidden');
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
