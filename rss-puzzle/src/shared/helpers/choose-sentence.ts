import { renderWords } from './render-words';
import type { Component, SentenceData } from '../types/interfaces';
import { mixWords } from './mix-words';

export const chooseSentence = (index: number, sourceBlock: Component, sentences?: SentenceData[]) => {
  let currentSentence;

  if (sentences) {
    currentSentence = sentences[index];
  } else {
    const dataRound = localStorage.getItem('sentences');
    let parsedDataRound;

    if (dataRound) {
      parsedDataRound = JSON.parse(dataRound);
    }
    currentSentence = parsedDataRound[index];
  }

  const words = currentSentence.textExample.split(' ');
  localStorage.setItem('sentence', JSON.stringify(currentSentence)); // save for access

  renderWords(sourceBlock, words);
  mixWords(sourceBlock);
};
