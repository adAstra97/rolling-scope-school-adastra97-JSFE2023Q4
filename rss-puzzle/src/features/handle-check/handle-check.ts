import { resultSentence } from 'src/pages/game/game-page';
import type { Component } from 'src/shared/types/interfaces';

export const handleCheck = (sentenceBlock: Component) => {
  const sentenceFromStorage = localStorage.getItem('sentence');
  let guesedSentence: string[] = [];

  if (sentenceFromStorage) {
    guesedSentence = JSON.parse(sentenceFromStorage);
  }

  const checkingWords = [...sentenceBlock.getNode().children];

  guesedSentence.forEach((word: string, index: number) => {
    if (word === resultSentence[index]) {
      checkingWords[index].classList.add('correct');
    } else {
      checkingWords[index].classList.add('incorrect');
    }
  });
};
