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
import { chooseSentence } from 'src/shared/helpers/choose-sentence';

import './game-page.scss';

export const roundSentences: string[] = [];
export const resultSentence: Sentence = [];
export const currentSentence: CurrentSentenceJSON = {
  level: 1,
  round: 0,
  sentence: 0,
};

export const GamePage = () => {
  const checkBtn = CheckButton();
  const continueBtn = ContinueButton();
  const sentenceBlock = wrapTag('div', 'game-page__sentence');
  const resultBlock = wrapTag('div', 'game-page__result', sentenceBlock);
  const sourceBlock = wrapTag('div', 'game-page__source');
  const buttonsBlock = wrapTag('div', 'game-page__buttons', checkBtn, continueBtn);

  // render 1 level 0 round 0 sentence

  chooseSentence(currentSentence).then((data) => renderWords(sourceBlock, data));

  sourceBlock.getNode().onclick = (event: Event) => moveToResultBlock(event, sentenceBlock, continueBtn, checkBtn);
  sentenceBlock.getNode().onclick = (event: Event) => moveCardToSourceBlock(event, sourceBlock, continueBtn, checkBtn);
  continueBtn.addListener('click', () => handleContinue(sourceBlock, resultBlock, continueBtn, checkBtn));
  checkBtn.getNode().onclick = () => handleCheck(sentenceBlock);

  return wrapTag('div', 'game-page', resultBlock, sourceBlock, buttonsBlock);
};
