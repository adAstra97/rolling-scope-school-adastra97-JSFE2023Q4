import type { CurrentRoundJSON } from 'src/shared/types/interfaces';
import { wrapTag } from 'src/shared/components/tags';
import { ContinueButton } from 'src/shared/ui/continue-button';
import { CheckButton } from 'src/shared/ui/check-button';
import { moveToResultBlock } from 'src/features/move-to-result-block';
import { moveCardToSourceBlock } from 'src/features/move-to-source-block';
import { getJSONData } from 'src/shared/helpers/get-json-data';
import { handleContinue } from 'src/features/handle-continue';
import { handleCheck } from 'src/features/handle-check';
import { handleAutoComplete } from 'src/features/handle-auto-complete';
import { chooseSentence } from 'src/shared/helpers/choose-sentence';
import { AutoCompleteButton } from 'src/shared/ui/auto-button';
import { handleDragDrop } from 'src/features/handle-drag-drop';
import { handleTranslation } from 'src/features/handle-translation';
import { HintTranslate } from 'src/shared/ui/hint-translate';
import { setZIndex } from 'src/shared/helpers/set-z-index';

import './game-page.scss';

export const roundSentences: string[] = [];
// export const roundSentences: RoundSentence[] = [];
export const resultSentence: string[] = [];
export const currentRound: CurrentRoundJSON = {
  level: 1,
  round: 0,
  sentence: 0,
};

export const GamePage = () => {
  const checkBtn = CheckButton();
  const continueBtn = ContinueButton();
  const autoCompleteButton = AutoCompleteButton();
  const translateHint = HintTranslate();
  const topBlock = wrapTag('div', 'game-page__top', translateHint);
  const sentenceBlock = wrapTag('div', 'game-page__sentence');
  const resultBlock = wrapTag('div', 'game-page__result', sentenceBlock);
  const sourceBlock = wrapTag('div', 'game-page__source');
  const buttonsBlock = wrapTag('div', 'game-page__buttons', autoCompleteButton, checkBtn, continueBtn);

  // render 1 level 0 round 0 sentence
  getJSONData(currentRound).then((data) => chooseSentence(currentRound.sentence, sourceBlock, data));

  sourceBlock.getNode().onclick = (event: Event) =>
    moveToResultBlock(event.target, sentenceBlock, continueBtn, checkBtn);
  sentenceBlock.getNode().onclick = (event: Event) =>
    moveCardToSourceBlock(event.target, sourceBlock, continueBtn, checkBtn);
  continueBtn.addListener('click', () =>
    handleContinue(translateHint, sourceBlock, resultBlock, continueBtn, checkBtn, autoCompleteButton),
  );
  checkBtn.getNode().onclick = () => handleCheck(sentenceBlock);
  autoCompleteButton.getNode().onclick = () => handleAutoComplete(sentenceBlock, sourceBlock, checkBtn, continueBtn);

  handleDragDrop(resultBlock, sentenceBlock, sourceBlock, continueBtn, checkBtn);
  setZIndex(sentenceBlock);
  setZIndex(sourceBlock);

  handleTranslation(translateHint);

  return wrapTag('div', 'game-page', topBlock, resultBlock, sourceBlock, buttonsBlock);
};
