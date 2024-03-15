import type { Component } from 'src/shared/types/interfaces';
import { renderWords } from 'src/shared/helpers/render-words';
import { resultSentence } from 'src/pages/game/game-page';
import { checkSentence } from 'src/shared/helpers/check-sentence';
import { getLocalStorageData } from 'src/shared/helpers/get-ls-data';

export const handleAutoComplete = (
  sentenceBlock: Component,
  sourceBlock: Component,
  checkBtn: Component,
  continueBtn: Component,
) => {
  const guesedSentence = getLocalStorageData('sentence');
  if (typeof guesedSentence.textExample !== 'string') throw new Error('Incorrect value');
  const guesedSentenceArray = guesedSentence.textExample.split(' ');

  checkSentence(guesedSentenceArray, continueBtn, checkBtn);
  renderWords(sentenceBlock, guesedSentenceArray);
  sentenceBlock.children.forEach((card) => {
    card.toggleClass('flip');
  });
  // correct result sentence to correct for pushing in round array
  resultSentence.length = 0;
  guesedSentenceArray.forEach((word: string) => resultSentence.push(word));
  sentenceBlock.getNode().classList.add('no-pointer');

  sourceBlock.children.forEach((item) => {
    item.node.innerHTML = '';
  });
};
