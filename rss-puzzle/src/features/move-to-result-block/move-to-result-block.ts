import { resultSentence } from 'src/pages/game/game-page';
import { checkSentence } from 'src/shared/helpers/check-sentence';
import type { Component } from '../../shared/types/interfaces';
import { isInstanceOf } from '../../shared/helpers/check-types';

export const moveToResultBlock = (
  event: Event,
  resultBlock: Component,
  continueBtn: Component,
  checkBtn: Component,
) => {
  if (isInstanceOf(event.target, HTMLElement) && event.target.classList.contains('card')) {
    resultBlock.getNode().append(event.target);

    resultSentence.push(event.target.textContent);

    checkSentence(resultSentence, continueBtn, checkBtn);
  }
};
