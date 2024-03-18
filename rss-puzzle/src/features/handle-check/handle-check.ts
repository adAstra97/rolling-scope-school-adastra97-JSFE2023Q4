import { isInstanceOf } from 'src/shared/helpers/check-types';
import type { Component } from 'src/shared/types/interfaces';

export const handleCheck = (sentenceBlock: Component) => {
  const checkingWords = [...sentenceBlock.getNode().children] as HTMLElement[];

  checkingWords.forEach((child, index) => {
    const cardText = child.children[0];
    if (isInstanceOf(cardText, HTMLElement)) {
      if (child.dataset.order === index.toString()) {
        child.classList.add('correct');
      } else {
        child.classList.add('incorrect');
      }
    }
  });
};
