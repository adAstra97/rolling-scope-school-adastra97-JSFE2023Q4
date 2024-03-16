import { resultSentence } from 'src/pages/game/game-page';
import type { Component } from '../../shared/types/interfaces';
import { isInstanceOf } from '../../shared/helpers/check-types';

export const moveToResultBlock = (eventTarget: EventTarget | null, resultBlock: Component) => {
  if (isInstanceOf(eventTarget, HTMLElement)) {
    const card = eventTarget.closest('.card');
    if (card && card.textContent) {
      resultBlock.getNode().append(card);
      resultSentence.push(card.textContent);
    }
  }
};
