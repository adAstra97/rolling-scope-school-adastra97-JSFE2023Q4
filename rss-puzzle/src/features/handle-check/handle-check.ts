import { resultSentence } from 'src/pages/game/game-page';
import { getLocalStorageData } from 'src/shared/helpers/get-ls-data';
import type { Component } from 'src/shared/types/interfaces';

export const handleCheck = (sentenceBlock: Component) => {
  const guesedSentence = getLocalStorageData('sentence');
  if (typeof guesedSentence.textExample !== 'string') throw new Error('Incorrect value');
  const guesedSentenceArray = guesedSentence.textExample.split(' ');

  const checkingWords = [...sentenceBlock.getNode().children];

  guesedSentenceArray.forEach((word: string, index: number) => {
    if (word === resultSentence[index]) {
      checkingWords[index].classList.add('correct');
    } else {
      checkingWords[index].classList.add('incorrect');
    }
  });
};
