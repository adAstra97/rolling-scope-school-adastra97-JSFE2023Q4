import type { Component } from 'src/shared/types/interfaces';
import { currentSentence, resultSentence, roundSentences } from 'src/pages/game/game-page';
import { wrapTag } from 'src/shared/components/tags';
import { chooseSentence } from 'src/shared/helpers/choose-sentence';
import { renderWords } from 'src/shared/helpers/render-words';
import { changeSentence } from 'src/shared/helpers/change-sentence';
import { moveToResultBlock } from '../move-to-result-block';
import { moveCardToSourceBlock } from '../move-to-source-block';
import { handleCheck } from '../handle-check';

export const handleContinue = (
  sourceBlock: Component,
  resultBlock: Component,
  continueBtn: Component,
  checkBtn: Component,
) => {
  // remove shadow colors
  const checkedSentence = [...resultBlock.getNode().children];
  const lastSentence = [...checkedSentence.at(-1)!.children];
  lastSentence.forEach((word) => {
    word.className = 'card';
  });

  // push prev sentence to round array & clear resultSentence
  roundSentences.push(resultSentence.join(' '));
  resultSentence.length = 0;
  continueBtn.setAttribute('disabled', 'true');
  checkBtn.setAttribute('disabled', 'true');

  // next round sentence
  const nextSentence = changeSentence(currentSentence, resultBlock);
  const sentenceBlock = wrapTag('div', 'game-page__sentence');
  resultBlock.append(sentenceBlock);

  chooseSentence(nextSentence).then((data) => renderWords(sourceBlock, data));

  // change blocks for events
  sourceBlock.getNode().onclick = (event: Event) => moveToResultBlock(event, sentenceBlock, continueBtn, checkBtn);
  sentenceBlock.getNode().onclick = (event: Event) => moveCardToSourceBlock(event, sourceBlock, continueBtn, checkBtn);
  checkBtn.getNode().onclick = () => handleCheck(sentenceBlock);
};
