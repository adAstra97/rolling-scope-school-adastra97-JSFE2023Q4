import type { Sentence } from 'src/shared/types/types';
import type { CurrentSentenceJSON } from 'src/shared/types/interfaces';
import { wrapTag } from 'src/shared/components/tags';
import { ContinueButton } from 'src/shared/ui/continue-button';
import { moveToResultBlock } from 'src/features/move-to-result-block';
import { moveCardToSourceBlock } from 'src/features/move-to-source-block';
import { renderWords } from 'src/shared/helpers/render-words';
import { handleContinue } from 'src/features/handle-continue';
import { chooseSentence } from 'src/shared/helpers/choose-sentence';

import './game-page.scss';

export const roundSentences: string[] = [];
export const resultSentence: Sentence = [];
export const currentSentence: CurrentSentenceJSON = {
  level: 1,
  round: 0,
  sentence: 9,
};

export const GamePage = () => {
  const resultBlock = wrapTag('div', 'game-page__result');
  const sentenceBlock = wrapTag('div', 'game-page__sentence');
  const sourceBlock = wrapTag('div', 'game-page__source');
  const buttonsBlock = wrapTag('div', 'game-page__buttons');
  const continueBtn = ContinueButton();

  resultBlock.append(sentenceBlock);
  buttonsBlock.append(continueBtn);

  // render 1 level 0 round 0 sentence

  chooseSentence(currentSentence).then((data) => renderWords(sourceBlock, data));

  sourceBlock.getNode().onclick = (event: Event) => moveToResultBlock(event, sentenceBlock, continueBtn);
  sentenceBlock.getNode().onclick = (event: Event) => moveCardToSourceBlock(event, sourceBlock, continueBtn);
  continueBtn.addListener('click', () => handleContinue(sourceBlock, resultBlock, continueBtn));

  return wrapTag('div', 'game-page', resultBlock, sourceBlock, buttonsBlock);
};
