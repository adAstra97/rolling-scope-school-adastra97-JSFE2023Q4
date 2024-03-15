import type { Component } from '../types/interfaces';
import { getSentenceFromLocalStorage } from './get-sentence-from-ls';
import { toggleDisabledBtn } from './toggle-disabled-btn';

export const checkSentence = (sentence: string[], continueBtn: Component, checkBtn: Component) => {
  const guesedSentence = getSentenceFromLocalStorage();

  const guesedSentenceStr = guesedSentence.join(' ');
  const checkingSentenceStr = sentence.join(' ');

  toggleDisabledBtn(checkBtn, guesedSentence.length, sentence.length);

  if (guesedSentenceStr === checkingSentenceStr) {
    continueBtn.getNode().classList.remove('hidden');
    checkBtn.getNode().classList.add('hidden');
  } else {
    checkBtn.getNode().classList.remove('hidden');
    continueBtn.getNode().classList.add('hidden');
  }
};
