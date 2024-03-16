import type { Component } from 'src/shared/types/interfaces';

let isTranslationVisible = false;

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
