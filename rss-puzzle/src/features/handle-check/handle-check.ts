import { resultSentence } from 'src/pages/game/game-page';
import { getSentenceFromLocalStorage } from 'src/shared/helpers/get-sentence-from-ls';
import type { Component } from 'src/shared/types/interfaces';

export const handleCheck = (sentenceBlock: Component) => {
  const guesedSentence = getSentenceFromLocalStorage();

  const checkingWords = [...sentenceBlock.getNode().children];

  guesedSentence.forEach((word: string, index: number) => {
    if (word === resultSentence[index]) {
      checkingWords[index].classList.add('correct');
    } else {
      checkingWords[index].classList.add('incorrect');
    }
  });
};
