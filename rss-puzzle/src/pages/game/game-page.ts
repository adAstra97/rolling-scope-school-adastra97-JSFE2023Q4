import type { CurrentRoundJSON } from 'src/shared/types/interfaces';
import { wrapTag } from 'src/shared/components/tags';
import { moveToResultBlock } from 'src/features/move-to-result-block';
import { moveCardToSourceBlock } from 'src/features/move-to-source-block';
import { getJSONData } from 'src/shared/helpers/get-json-data';
import { handleContinue } from 'src/features/handle-continue';
import { handleCheck } from 'src/features/handle-check';
import { handleAutoComplete } from 'src/features/handle-auto-complete';
import { chooseSentence } from 'src/shared/helpers/choose-sentence';
import { handleDragDrop } from 'src/features/handle-drag-drop';
import { handleTranslation } from 'src/features/handle-translation';
import { HintTranslate } from 'src/shared/ui/hint-translate';
import { observeSentence } from 'src/shared/helpers/observe-sentence';
import { handlePronounce } from 'src/features/handle-pronounce';
import { handleTogglePronounce } from 'src/features/handle-toggle-pronounce';
import { handleBackground } from 'src/features/hangle-background';
import { initAllHints } from 'src/shared/helpers/init-all-hints';
import { changeTranslationHint } from 'src/features/handle-translation/handle-translation';
import { changeTogglePronounceHint } from 'src/features/handle-toggle-pronounce/handle-toggle-pronounce';
import { changeBackgroundHint } from 'src/features/hangle-background/handle-background';
import { HintsBlock } from 'src/widgets/hints';
import { ButtonsBlock } from 'src/widgets/main-game-buttons';

import './game-page.scss';

export const roundSentences: string[] = [];
export const resultSentence: string[] = [];
export const currentRound: CurrentRoundJSON = {
  level: 1,
  round: 0,
  sentence: 0,
};

export const GamePage = () => {
  const [autoCompleteBtn, checkBtn, continueBtn] = ButtonsBlock.getChildren();
  const [translateBtn, togglePronounceBtn, pronounceBtn, backgroundBtn] = HintsBlock.getChildren();
  const translateHint = HintTranslate();
  const topBlock = wrapTag('div', 'game-page__top', HintsBlock, translateHint);
  const sentenceBlock = wrapTag('div', 'game-page__sentence');
  const resultBlock = wrapTag('div', 'game-page__result', sentenceBlock);
  const sourceBlock = wrapTag('div', 'game-page__source');
  const wrapper = wrapTag('div', 'game-page', topBlock, resultBlock, sourceBlock, ButtonsBlock);

  getJSONData(currentRound)
    .then((data) => chooseSentence(currentRound.sentence, sourceBlock, translateHint, data))
    .then(() => {
      handleDragDrop(resultBlock, sentenceBlock, sourceBlock);
      observeSentence(sentenceBlock, checkBtn, continueBtn, translateHint, pronounceBtn);
      initAllHints();
      changeTranslationHint(translateHint, translateBtn);
      changeTogglePronounceHint(pronounceBtn, togglePronounceBtn);
      changeBackgroundHint(backgroundBtn, sourceBlock);
    });

  sourceBlock.getNode().onclick = (event: Event) => moveToResultBlock(event.target, sentenceBlock);
  sentenceBlock.getNode().onclick = (event: Event) => moveCardToSourceBlock(event.target, sourceBlock);
  continueBtn.getNode().onclick = () => handleContinue(wrapper, pronounceBtn);
  checkBtn.getNode().onclick = () => handleCheck(sentenceBlock);
  autoCompleteBtn.getNode().onclick = () => handleAutoComplete(sentenceBlock, sourceBlock);
  translateBtn.getNode().onclick = () => handleTranslation(translateHint, translateBtn);
  pronounceBtn.getNode().onclick = () => handlePronounce(pronounceBtn);
  togglePronounceBtn.getNode().onclick = () => handleTogglePronounce(pronounceBtn, togglePronounceBtn);
  backgroundBtn.getNode().onclick = () => handleBackground(sourceBlock, backgroundBtn);

  return wrapper;
};
