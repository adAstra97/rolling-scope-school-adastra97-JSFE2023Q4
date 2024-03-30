import { renderWords } from 'src/shared/helpers/render-words';
import { mixWords } from 'src/shared/helpers/mix-words';
import type { Component, SentenceData } from 'src/shared/types/interfaces';
import { updateTranslationHint } from 'src/shared/helpers/update-translation';

export const chooseSentence = (
  index: number,
  sourceBlock: Component,
  translateHint: Component,
  sentences?: SentenceData[],
) => {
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
  localStorage.setItem('sentence', JSON.stringify(currentSentence));

  renderWords(sourceBlock, words);
  mixWords(sourceBlock);
  updateTranslationHint(translateHint);
};
