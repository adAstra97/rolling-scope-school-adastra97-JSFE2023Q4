import type { Component } from 'src/shared/types/interfaces';
import { currentRound, resultSentence, roundSentences } from 'src/pages/game/game-page';
import { wrapTag } from 'src/shared/components/tags';
import { changeSentence } from 'src/shared/helpers/change-sentence';
import { removeColorHints } from 'src/shared/helpers/remove-color-hints';
import { setZIndex } from 'src/shared/helpers/set-z-index';
import { moveToResultBlock } from '../move-to-result-block';
import { moveCardToSourceBlock } from '../move-to-source-block';
import { handleCheck } from '../handle-check';
import { handleAutoComplete } from '../handle-auto-complete';
import { handleDragDrop } from '../handle-drag-drop';
import { handleTranslation } from '../handle-translation';

export const handleContinue = async (
  translateHint: Component,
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
  await changeSentence(currentRound, resultBlock, sourceBlock);
  const sentenceBlock = wrapTag('div', 'game-page__sentence');
  resultBlock.append(sentenceBlock);
  setZIndex(sentenceBlock);

  // hints
  handleTranslation(translateHint);

  // change blocks for events
  sourceBlock.getNode().onclick = (event: Event) =>
    moveToResultBlock(event.target, sentenceBlock, continueBtn, checkBtn);
  sentenceBlock.getNode().onclick = (event: Event) =>
    moveCardToSourceBlock(event.target, sourceBlock, continueBtn, checkBtn);
  checkBtn.getNode().onclick = () => handleCheck(sentenceBlock);
  autoCompleteButton.getNode().onclick = () => handleAutoComplete(sentenceBlock, sourceBlock, checkBtn, continueBtn);
  handleDragDrop(resultBlock, sentenceBlock, sourceBlock, continueBtn, checkBtn);
};
