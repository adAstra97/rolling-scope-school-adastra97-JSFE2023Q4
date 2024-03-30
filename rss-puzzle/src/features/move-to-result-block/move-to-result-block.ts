import { resultSentence } from 'src/pages/game/game-page';
import { isInstanceOf } from 'src/shared/helpers/check-types';
import type { Component } from 'src/shared/types/interfaces';

export const moveToResultBlock = (eventTarget: EventTarget | null, resultBlock: Component) => {
  if (isInstanceOf(eventTarget, HTMLElement)) {
    const card = eventTarget.closest('.card');
    if (card && card.textContent) {
      resultBlock.getNode().append(card);
      resultSentence.push(card.textContent);
    }
  }
};
