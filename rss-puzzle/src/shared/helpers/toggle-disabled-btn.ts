import type { Component } from 'src/shared/types/interfaces';

export const toggleDisabledBtn = (btn: Component, guesedSentence: number, checkingSentence: number) => {
  if (btn) {
    if (guesedSentence === checkingSentence) {
      btn.removeAttribute('disabled');
    } else {
      btn.setAttribute('disabled', 'true');
    }
  }
};
