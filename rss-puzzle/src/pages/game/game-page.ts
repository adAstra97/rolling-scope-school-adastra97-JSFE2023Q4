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
import { TranslateButton } from 'src/shared/ui/translate-button';
import { handleDragDrop } from 'src/features/handle-drag-drop';
import { handleTranslation } from 'src/features/handle-translation';
import { HintTranslate } from 'src/shared/ui/hint-translate';
import { updateTranslationHint } from 'src/shared/helpers/update-translation';
import { observeSentence } from 'src/shared/helpers/observe-sentence';
import { AudioButton } from 'src/shared/ui/audio-button';
import { handlePronounce } from 'src/features/handle-pronounce';
import { TogglePronounceBtn } from 'src/shared/ui/toggle-pronounce-button';
import { handleTogglePronounce } from 'src/features/handle-toggle-pronounce';
import { BackgroundButton } from 'src/shared/ui/background-button';
import { handleBackground } from 'src/features/hangle-background';
import { initAllHints } from 'src/shared/helpers/init-all-hints';

import './game-page.scss';
import { changeTranslationHint } from 'src/features/handle-translation/handle-translation';
import { changeTogglePronounceHint } from 'src/features/handle-toggle-pronounce/handle-toggle-pronounce';
import { changeBackgroundHint } from 'src/features/hangle-background/handle-background';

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
  const autoCompleteBtn = AutoCompleteButton();
  const translateHint = HintTranslate();
  const translateBtn = TranslateButton();
  const pronounceBtn = AudioButton();
  const togglePronounceBtn = TogglePronounceBtn();
  const backgroundBtn = BackgroundButton();
  const hintsBlock = wrapTag('div', 'game-page__hints', translateBtn, togglePronounceBtn, pronounceBtn, backgroundBtn);
  const topBlock = wrapTag('div', 'game-page__top', hintsBlock, translateHint);
  const sentenceBlock = wrapTag('div', 'game-page__sentence');
  const resultBlock = wrapTag('div', 'game-page__result', sentenceBlock);
  const sourceBlock = wrapTag('div', 'game-page__source');
  const buttonsBlock = wrapTag('div', 'game-page__buttons', autoCompleteBtn, checkBtn, continueBtn);

  // render 1 level 0 round 0 sentence
  getJSONData(currentRound).then((data) => chooseSentence(currentRound.sentence, sourceBlock, data));

  sourceBlock.getNode().onclick = (event: Event) => moveToResultBlock(event.target, sentenceBlock);
  sentenceBlock.getNode().onclick = (event: Event) => moveCardToSourceBlock(event.target, sourceBlock);
  continueBtn.addListener('click', () =>
    handleContinue(translateHint, sourceBlock, resultBlock, continueBtn, checkBtn, autoCompleteBtn, pronounceBtn),
  );
  checkBtn.getNode().onclick = () => handleCheck(sentenceBlock);
  autoCompleteBtn.getNode().onclick = () => handleAutoComplete(sentenceBlock, sourceBlock);
  translateBtn.getNode().onclick = () => handleTranslation(translateHint, translateBtn);
  pronounceBtn.getNode().onclick = () => handlePronounce(pronounceBtn);
  togglePronounceBtn.getNode().onclick = () => handleTogglePronounce(pronounceBtn, togglePronounceBtn);
  backgroundBtn.getNode().onclick = () => handleBackground(sourceBlock, backgroundBtn);

  handleDragDrop(resultBlock, sentenceBlock, sourceBlock);
  observeSentence(sentenceBlock, checkBtn, continueBtn, translateHint, pronounceBtn);
  updateTranslationHint(translateHint);
  initAllHints();
  changeTranslationHint(translateHint, translateBtn);
  changeTogglePronounceHint(pronounceBtn, togglePronounceBtn);
  changeBackgroundHint(backgroundBtn, sourceBlock);

  return wrapTag('div', 'game-page', topBlock, resultBlock, sourceBlock, buttonsBlock);
};
