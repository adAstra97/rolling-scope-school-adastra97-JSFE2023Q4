import { resultSentence } from 'src/pages/game/game-page';
import { isInstanceOf } from 'src/shared/helpers/check-types';
import type { Component } from 'src/shared/types/interfaces';

export const moveCardToSourceBlock = (eventTarget: EventTarget | null, sourceBlock: Component) => {
  if (isInstanceOf(eventTarget, HTMLElement)) {
    const cardElement = eventTarget.closest('.card');
    if (cardElement) {
      const { parentElement } = cardElement;
      if (parentElement) {
        const childrenArray = [...parentElement.children];
        const idx = childrenArray.indexOf(eventTarget);
        resultSentence.splice(idx, 1);
      }

      sourceBlock.getNode().append(cardElement);
    }
  }
};
