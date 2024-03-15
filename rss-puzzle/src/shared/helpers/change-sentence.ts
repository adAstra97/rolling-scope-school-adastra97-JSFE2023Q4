import { roundSentences } from 'src/pages/game/game-page';
import type { Component, CurrentRoundJSON } from '../types/interfaces';
import { chooseSentence } from './choose-sentence';
import { getJSONData } from './get-json-data';

export const changeSentence = async (
  currentRound: CurrentRoundJSON,
  resultBlock: Component,
  sourceBlock: Component,
) => {
  const nextSentence = currentRound.sentence + 1;

  if (nextSentence < 10) {
    currentRound.sentence += 1;

    // block last checked sentence
    const prevRoundSentenceIdx = roundSentences.length - 1;
    const prevSentenceEl = resultBlock.children[prevRoundSentenceIdx].getNode();
    prevSentenceEl.classList.add('no-pointer');

    chooseSentence(currentRound.sentence, sourceBlock);
  } else {
    currentRound.round += 1;
    currentRound.sentence = 0;

    await getJSONData(currentRound).then((data) => chooseSentence(currentRound.sentence, sourceBlock, data));
    roundSentences.length = 0;
    resultBlock.clear();
  }

  return currentRound;
};
