import type { Component } from 'src/shared/types/interfaces';
import { renderWords } from 'src/shared/helpers/render-words';
import { resultSentence } from 'src/pages/game/game-page';
import { checkSentence } from 'src/shared/helpers/check-sentence';
import { getSentenceFromLocalStorage } from 'src/shared/helpers/get-sentence-from-ls';

export const handleAutoComplete = (
  sentenceBlock: Component,
  sourceBlock: Component,
  checkBtn: Component,
  continueBtn: Component,
) => {
  const guesedSentence = getSentenceFromLocalStorage();

  checkSentence(guesedSentence, continueBtn, checkBtn);
  renderWords(sentenceBlock, guesedSentence);
  sentenceBlock.children.forEach((card) => {
    card.toggleClass('flip');
  });
  // correct result sentence to correct for pushing in round array
  resultSentence.length = 0;
  guesedSentence.forEach((word) => resultSentence.push(word));
  sentenceBlock.getNode().classList.add('no-pointer');

  sourceBlock.children.forEach((item) => {
    item.node.innerHTML = '';
  });
};
