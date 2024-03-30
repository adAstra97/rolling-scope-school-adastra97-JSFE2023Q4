import { resultSentence } from 'src/pages/game/game-page';
import type { Component } from 'src/shared/types/interfaces';
import { getLocalStorageData } from 'src/shared/helpers/get-ls-data';
import { toggleDisabledBtn } from 'src/shared/helpers/toggle-disabled-btn';

const checkSentence = (
  checkBtn: Component,
  continueBtn: Component,
  translateHint: Component,
  pronounceBtn: Component,
  children: HTMLElement[],
) => {
  const guesedSentence = getLocalStorageData('sentence');
  if (typeof guesedSentence.textExample !== 'string') throw new Error('Incorrect value');
  const guesedSentenceArray = guesedSentence.textExample.split(' ');

  const guesedSentenceStr = guesedSentence.textExample;
  const checkingSentenceStr = resultSentence.join(' ');
  const isRightOrder = children.every((child, index) => child.dataset.order === index.toString());

  toggleDisabledBtn(checkBtn, guesedSentenceArray.length, resultSentence.length);

  if (guesedSentenceStr === checkingSentenceStr && isRightOrder) {
    children.map((item) => item.classList.remove('invisible'));
    continueBtn.removeClass('hidden');
    checkBtn.addClass('hidden');
    translateHint.removeClass('hidden');
    pronounceBtn.removeAttribute('disabled');
  } else {
    checkBtn.removeClass('hidden');
    continueBtn.addClass('hidden');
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
        const children = [...block.getNode().children] as HTMLElement[];
        checkSentence(checkBtn, continueBtn, translateHint, pronounceBtn, children);
      }
    });
  });
  observer.observe(block.getNode(), { childList: true });
};
