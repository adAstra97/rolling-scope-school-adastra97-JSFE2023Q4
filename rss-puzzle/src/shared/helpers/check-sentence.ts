import type { Component } from '../types/interfaces';
import { getLocalStorageData } from './get-ls-data';
import { toggleDisabledBtn } from './toggle-disabled-btn';

export const checkSentence = (sentence: string[], continueBtn: Component, checkBtn: Component) => {
  const guesedSentence = getLocalStorageData('sentence');
  if (typeof guesedSentence.textExample !== 'string') throw new Error('Incorrect value');
  const guesedSentenceArray = guesedSentence.textExample.split(' ');

  const guesedSentenceStr = guesedSentence.textExample;
  const checkingSentenceStr = sentence.join(' ');

  toggleDisabledBtn(checkBtn, guesedSentenceArray.length, sentence.length);

  if (guesedSentenceStr === checkingSentenceStr) {
    continueBtn.getNode().classList.remove('hidden');
    checkBtn.getNode().classList.add('hidden');
  } else {
    checkBtn.getNode().classList.remove('hidden');
    continueBtn.getNode().classList.add('hidden');
  }
};
