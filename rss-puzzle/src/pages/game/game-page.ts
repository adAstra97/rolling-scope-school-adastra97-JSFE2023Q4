import type { Sentence } from 'src/shared/types/types';
import type { CurrentSentenceJSON } from 'src/shared/types/interfaces';
import { wrapTag } from 'src/shared/components/tags';
import { ContinueButton } from 'src/shared/ui/continue-button';
import { CheckButton } from 'src/shared/ui/check-button';
import { moveToResultBlock } from 'src/features/move-to-result-block';
import { moveCardToSourceBlock } from 'src/features/move-to-source-block';
import { renderWords } from 'src/shared/helpers/render-words';
import { handleContinue } from 'src/features/handle-continue';
import { handleCheck } from 'src/features/handle-check';
import { handleAutoComplete } from 'src/features/handle-auto-complete';
import { chooseSentence } from 'src/shared/helpers/choose-sentence';
import { AutoCompleteButton } from 'src/shared/ui/auto-button';

import './game-page.scss';
import { handleDragDrop } from 'src/features/handle-drag-drop';

export const roundSentences: string[] = [];
export const resultSentence: Sentence = [];
export const currentSentence: CurrentSentenceJSON = {
  level: 1,
  round: 0,
  sentence: 9,
};

export const GamePage = () => {
  const checkBtn = CheckButton();
  const continueBtn = ContinueButton();
  const autoCompleteButton = AutoCompleteButton();
  const sentenceBlock = wrapTag('div', 'game-page__sentence');
  const resultBlock = wrapTag('div', 'game-page__result', sentenceBlock);
  const sourceBlock = wrapTag('div', 'game-page__source');
  const buttonsBlock = wrapTag('div', 'game-page__buttons', autoCompleteButton, checkBtn, continueBtn);
  const wrapper = wrapTag('div', 'game-page', resultBlock, sourceBlock, buttonsBlock);

  // render 1 level 0 round 0 sentence

  chooseSentence(currentSentence).then((data) => renderWords(sourceBlock, data));

  sourceBlock.getNode().onclick = (event: Event) =>
    moveToResultBlock(event.target, sentenceBlock, continueBtn, checkBtn);
  sentenceBlock.getNode().onclick = (event: Event) =>
    moveCardToSourceBlock(event.target, sourceBlock, continueBtn, checkBtn);
  continueBtn.addListener('click', () =>
    handleContinue(sourceBlock, resultBlock, continueBtn, checkBtn, autoCompleteButton),
  );
  checkBtn.getNode().onclick = () => handleCheck(sentenceBlock);
  autoCompleteButton.getNode().onclick = () => handleAutoComplete(sentenceBlock, sourceBlock, checkBtn, continueBtn);

  handleDragDrop(resultBlock, sentenceBlock, sourceBlock, continueBtn, checkBtn);

  return wrapper;
};
