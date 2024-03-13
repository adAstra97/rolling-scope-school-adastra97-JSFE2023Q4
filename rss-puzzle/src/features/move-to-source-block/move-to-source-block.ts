import { resultSentence } from 'src/pages/game/game-page';
import { checkSentence } from 'src/shared/helpers/check-sentence';
import type { Component } from '../../shared/types/interfaces';
import { isInstanceOf } from '../../shared/helpers/check-types';

export const moveCardToSourceBlock = (
  event: Event,
  sourceBlock: Component,
  continueBtn: Component,
  checkBtn: Component,
) => {
  if (isInstanceOf(event.target, HTMLElement) && event.target.classList.contains('card')) {
    const emptyBlock = [...sourceBlock.children].find((child) => !child.getNode().hasChildNodes());
    event.target.className = 'card';

    // remove element from array data
    const { parentElement } = event.target;
    if (parentElement) {
      const childrenArray = [...parentElement.children];
      const idx = childrenArray.indexOf(event.target);
      resultSentence.splice(idx, 1);

      childrenArray.forEach((child) => {
        child.className = 'card';
      });
    }

    if (emptyBlock) {
      emptyBlock.getNode().append(event.target);
    }

    checkSentence(resultSentence, continueBtn, checkBtn);
  }
};
