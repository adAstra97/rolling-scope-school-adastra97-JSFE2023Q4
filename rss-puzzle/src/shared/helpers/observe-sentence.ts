import { resultSentence } from 'src/pages/game/game-page';
import type { Component } from '../types/interfaces';
import { getLocalStorageData } from './get-ls-data';
import { toggleDisabledBtn } from './toggle-disabled-btn';

const checkSentence = (
  checkBtn: Component,
  continueBtn: Component,
  translateHint: Component,
  pronounceBtn: Component,
  children: Element[],
) => {
  const guesedSentence = getLocalStorageData('sentence');
  if (typeof guesedSentence.textExample !== 'string') throw new Error('Incorrect value');
  const guesedSentenceArray = guesedSentence.textExample.split(' ');

  const guesedSentenceStr = guesedSentence.textExample;
  const checkingSentenceStr = resultSentence.join(' ');

  toggleDisabledBtn(checkBtn, guesedSentenceArray.length, resultSentence.length);

  if (guesedSentenceStr === checkingSentenceStr) {
    children.map((item) => item.classList.remove('invisible'));
    continueBtn.getNode().classList.remove('hidden');
    checkBtn.getNode().classList.add('hidden');
    translateHint.getNode().classList.remove('hidden');
    pronounceBtn.getNode().removeAttribute('disabled');
  } else {
    checkBtn.getNode().classList.remove('hidden');
    continueBtn.getNode().classList.add('hidden');
  }
};

export const observeSentence = (
  block: Component,
  checkBtn: Component,
  continueBtn: Component,
  translateHint: Component,
  pronounceBtn: Component,
) => {
  if (!block) {
    return;
  }
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.type === 'childList') {
        const children = [...block.getNode().children];
        checkSentence(checkBtn, continueBtn, translateHint, pronounceBtn, children);
      }
    });
  });
  observer.observe(block.getNode(), { childList: true });
};
