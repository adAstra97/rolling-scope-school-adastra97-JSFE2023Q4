import { resultSentence } from 'src/pages/game/game-page';
import { checkSentence } from 'src/shared/helpers/check-sentence';
import type { Component } from '../../shared/types/interfaces';
import { isInstanceOf } from '../../shared/helpers/check-types';

export const moveCardToSourceBlock = (
  eventTarget: EventTarget | null,
  sourceBlock: Component,
  continueBtn: Component,
  checkBtn: Component,
) => {
  if (isInstanceOf(eventTarget, HTMLElement) && eventTarget.classList.contains('card')) {
    const emptyBlock = [...sourceBlock.children].find((child) => !child.getNode().hasChildNodes());
    eventTarget.className = 'card';

    // remove element from array data
    const { parentElement } = eventTarget;
    if (parentElement) {
      const childrenArray = [...parentElement.children];
      const idx = childrenArray.indexOf(eventTarget);
      resultSentence.splice(idx, 1);

      childrenArray.forEach((child) => {
        child.className = 'card';
      });
    }

    if (emptyBlock) {
      emptyBlock.getNode().append(eventTarget);
    }

    checkSentence(resultSentence, continueBtn, checkBtn);
  }
};
