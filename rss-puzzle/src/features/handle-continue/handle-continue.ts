import type { Component } from 'src/shared/types/interfaces';
import { currentRound, resultSentence, roundSentences } from 'src/pages/game/game-page';
import { wrapTag } from 'src/shared/components/tags';
import { changeSentence } from 'src/shared/helpers/change-sentence';
import { removeColorHints } from 'src/shared/helpers/remove-color-hints';
import { observeSentence } from 'src/shared/helpers/observe-sentence';
import { resetTotalWidth } from 'src/shared/helpers/render-words';
import { mixWords } from 'src/shared/helpers/mix-words';
import { moveToResultBlock } from '../move-to-result-block';
import { moveCardToSourceBlock } from '../move-to-source-block';
import { handleCheck } from '../handle-check';
import { handleAutoComplete } from '../handle-auto-complete';
import { handleDragDrop } from '../handle-drag-drop';
import { checkTranslationAfterContinue } from '../handle-translation/handle-translation';
import { checkAudioBtnAfterContinue } from '../handle-toggle-pronounce/handle-toggle-pronounce';
import { checkBackgroundAfterContinue } from '../hangle-background/handle-background';

export const handleContinue = async (wrapper: Component, pronounceBtn: Component) => {
  const [topBlock, resultBlock, sourceBlock, buttonsBlock] = wrapper.getChildren();
  const [, translateHint] = topBlock.getChildren();
  const [autoCompleteBtn, checkBtn, continueBtn] = buttonsBlock.getChildren();
  // remove shadow colors
  removeColorHints(resultBlock);
  resetTotalWidth();

  // push prev sentence to round array & clear resultSentence
  roundSentences.push(resultSentence.join(' '));
  resultSentence.length = 0;

  checkBtn.setAttribute('disabled', 'true');
  checkBtn.toggleClass('hidden');
  continueBtn.toggleClass('hidden');

  // next round sentence
  await changeSentence(currentRound, resultBlock, sourceBlock, translateHint);
  mixWords(sourceBlock);

  const sentenceBlock = wrapTag('div', 'game-page__sentence');
  resultBlock.append(sentenceBlock);
  observeSentence(sourceBlock, checkBtn, continueBtn, translateHint, pronounceBtn);
  observeSentence(sentenceBlock, checkBtn, continueBtn, translateHint, pronounceBtn);

  // hints
  checkTranslationAfterContinue(translateHint);
  checkAudioBtnAfterContinue(pronounceBtn);
  checkBackgroundAfterContinue(sourceBlock);

  // change blocks for events
  sourceBlock.getNode().onclick = (event: Event) => moveToResultBlock(event.target, sentenceBlock);
  sentenceBlock.getNode().onclick = (event: Event) => moveCardToSourceBlock(event.target, sourceBlock);
  checkBtn.getNode().onclick = () => handleCheck(sentenceBlock);
  autoCompleteBtn.getNode().onclick = () => handleAutoComplete(sentenceBlock, sourceBlock);
  handleDragDrop(resultBlock, sentenceBlock, sourceBlock);
};
