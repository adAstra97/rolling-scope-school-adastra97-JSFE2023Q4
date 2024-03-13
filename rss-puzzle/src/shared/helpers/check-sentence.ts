import type { Component } from '../types/interfaces';
import type { Sentence } from '../types/types';

export const checkSentence = (sentence: Sentence, continueBtn: Component) => {
  const sentenceFromStorage = localStorage.getItem('sentence');
  let guesedSentence = '';
  const resultStr = sentence.join(' ');

  if (sentenceFromStorage) {
    guesedSentence = JSON.parse(sentenceFromStorage).join(' ');
  }

  const toggleContinueButton = () => {
    if (continueBtn) {
      if (guesedSentence === resultStr) {
        continueBtn.removeAttribute('disabled');
      } else {
        continueBtn.setAttribute('disabled', 'true');
      }
    }
  };

  toggleContinueButton();

  return guesedSentence === resultStr;
};
