import { roundSentences } from 'src/pages/game/game-page';
import type { Component, CurrentSentenceJSON } from '../types/interfaces';

export const changeSentence = (sentenceObject: CurrentSentenceJSON, resultBlock: Component) => {
  const nextSentence = sentenceObject.sentence + 1;

  if (nextSentence < 10) {
    sentenceObject.sentence += 1;

    // block last checked sentence
    const prevRoundSentenceIdx = roundSentences.length - 1;
    const prevSentenceEl = resultBlock.children[prevRoundSentenceIdx].getNode();
    prevSentenceEl.classList.add('no-pointer');
  } else {
    sentenceObject.round += 1;
    sentenceObject.sentence = 0;
    roundSentences.length = 0;
    resultBlock.clear();
  }

  return sentenceObject;
};
