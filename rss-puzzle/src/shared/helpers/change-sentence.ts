import { roundSentences } from 'src/pages/game/game-page';
import type { Component, CurrentRoundJSON } from 'src/shared/types/interfaces';
import { chooseSentence } from 'src/shared/helpers/choose-sentence';
import { getJSONData } from 'src/shared/helpers/get-json-data';

export const changeSentence = async (
  currentRound: CurrentRoundJSON,
  resultBlock: Component,
  sourceBlock: Component,
  translateHint: Component,
) => {
  const nextSentence = currentRound.sentence + 1;

  if (nextSentence < 10) {
    currentRound.sentence += 1;

    // block last checked sentence
    const prevRoundSentenceIdx = roundSentences.length - 1;
    const prevSentenceEl = resultBlock.children[prevRoundSentenceIdx];
    prevSentenceEl.addClass('no-pointer');

    chooseSentence(currentRound.sentence, sourceBlock, translateHint);
  } else {
    currentRound.round += 1;
    currentRound.sentence = 0;

    await getJSONData(currentRound).then((data) =>
      chooseSentence(currentRound.sentence, sourceBlock, translateHint, data),
    );
    roundSentences.length = 0;
    resultBlock.clear();
  }

  return currentRound;
};
