import type { Component } from 'src/shared/types/interfaces';

let isPronounciationOn = false;

export const checkAudioBtnAfterContinue = (pronounceBtn: Component) => {
  if (isPronounciationOn) {
    pronounceBtn.setAttribute('disabled', 'true');
  }
};

export const handleTogglePronounce = (pronounceBtn: Component) => {
  isPronounciationOn = !isPronounciationOn;

  if (isPronounciationOn) {
    pronounceBtn.setAttribute('disabled', 'true');
  } else {
    pronounceBtn.removeAttribute('disabled');
  }
};
