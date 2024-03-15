import type { Component } from 'src/shared/types/interfaces';
import { currentSentence, resultSentence, roundSentences } from 'src/pages/game/game-page';
import { wrapTag } from 'src/shared/components/tags';
import { chooseSentence } from 'src/shared/helpers/choose-sentence';
import { renderWords } from 'src/shared/helpers/render-words';
import { changeSentence } from 'src/shared/helpers/change-sentence';
import { removeColorHints } from 'src/shared/helpers/remove-color-hints';
import { moveToResultBlock } from '../move-to-result-block';
import { moveCardToSourceBlock } from '../move-to-source-block';
import { handleCheck } from '../handle-check';
import { handleAutoComplete } from '../handle-auto-complete';
import { handleDragDrop } from '../handle-drag-drop';

export const handleContinue = (
  sourceBlock: Component,
  resultBlock: Component,
  continueBtn: Component,
  checkBtn: Component,
  autoCompleteButton: Component,
) => {
  // remove shadow colors
  removeColorHints(resultBlock);

  // push prev sentence to round array & clear resultSentence
  roundSentences.push(resultSentence.join(' '));
  resultSentence.length = 0;
  checkBtn.setAttribute('disabled', 'true');
  checkBtn.toggleClass('hidden');
  continueBtn.toggleClass('hidden');

  // next round sentence
  const nextSentence = changeSentence(currentSentence, resultBlock);
  const sentenceBlock = wrapTag('div', 'game-page__sentence');
  resultBlock.append(sentenceBlock);

  chooseSentence(nextSentence).then((data) => renderWords(sourceBlock, data));

  // change blocks for events
  sourceBlock.getNode().onclick = (event: Event) =>
    moveToResultBlock(event.target, sentenceBlock, continueBtn, checkBtn);
  sentenceBlock.getNode().onclick = (event: Event) =>
    moveCardToSourceBlock(event.target, sourceBlock, continueBtn, checkBtn);
  checkBtn.getNode().onclick = () => handleCheck(sentenceBlock);
  autoCompleteButton.getNode().onclick = () => handleAutoComplete(sentenceBlock, sourceBlock, checkBtn, continueBtn);
  handleDragDrop(resultBlock, sentenceBlock, sourceBlock, continueBtn, checkBtn);
};
