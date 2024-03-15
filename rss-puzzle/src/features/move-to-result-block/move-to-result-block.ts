import { resultSentence } from 'src/pages/game/game-page';
import { checkSentence } from 'src/shared/helpers/check-sentence';
import type { Component } from '../../shared/types/interfaces';
import { isInstanceOf } from '../../shared/helpers/check-types';

export const moveToResultBlock = (
  eventTarget: EventTarget | null,
  resultBlock: Component,
  continueBtn: Component,
  checkBtn: Component,
) => {
  if (isInstanceOf(eventTarget, HTMLElement)) {
    const card = eventTarget.closest('.card');
    if (card) {
      resultBlock.getNode().append(card);
      resultSentence.push(eventTarget.textContent);
      checkSentence(resultSentence, continueBtn, checkBtn);
    }
  }
};
