import type { Component } from 'src/shared/types/interfaces';

let isTranslationVisible = false;

export const checkTranslationAfterContinue = (translateHint: Component) => {
  if (!isTranslationVisible) {
    translateHint.getNode().classList.add('hidden');
  }
};

export const handleTranslation = (translateBlock: Component, translateButton: Component) => {
  isTranslationVisible = !isTranslationVisible;

  if (isTranslationVisible) {
    translateBlock.getNode().classList.remove('hidden');
    translateButton.getNode().classList.add('active');
  } else {
    translateBlock.getNode().classList.add('hidden');
    translateButton.getNode().classList.remove('active');
  }
};
