import type { Component } from '../types/interfaces';
import type { Sentence } from '../types/types';
import { toggleDisabledBtn } from './toggle-disabled-btn';

export const checkSentence = (sentence: Sentence, continueBtn: Component, checkBtn: Component) => {
  const sentenceFromStorage = localStorage.getItem('sentence');
  let guesedSentence: string[] = [];

  if (sentenceFromStorage) {
    guesedSentence = JSON.parse(sentenceFromStorage);
  }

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
