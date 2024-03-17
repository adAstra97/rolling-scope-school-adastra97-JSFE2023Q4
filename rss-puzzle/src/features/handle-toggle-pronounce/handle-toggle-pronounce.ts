import { initialHint } from 'src/shared/helpers/initial-hint';
import type { Component } from 'src/shared/types/interfaces';

let isPronounciatinOn = initialHint('isPronounciatinAvailable');
if (isPronounciatinOn === undefined) {
  isPronounciatinOn = true;
}

const setStateInLocalStorage = () => {
  localStorage.setItem('isPronounciatinAvailable', JSON.stringify(isPronounciatinOn));
};

export const changeTogglePronounceHint = (pronounceBtn: Component, togglePronounceBtn: Component) => {
  if (isPronounciatinOn) {
    pronounceBtn.removeAttribute('disabled');
    togglePronounceBtn.getNode().classList.add('active');
  } else {
    pronounceBtn.setAttribute('disabled', 'true');
    togglePronounceBtn.getNode().classList.remove('active');
  }
};

export const checkAudioBtnAfterContinue = (pronounceBtn: Component) => {
  if (!isPronounciatinOn) {
    pronounceBtn.setAttribute('disabled', 'true');
  }
};

export const handleTogglePronounce = (pronounceBtn: Component, togglePronounceBtn: Component) => {
  isPronounciatinOn = !isPronounciatinOn;

  setStateInLocalStorage();
  changeTogglePronounceHint(pronounceBtn, togglePronounceBtn);
};

export const resetTogglePronounceHint = () => {
  isPronounciatinOn = true;
  setStateInLocalStorage();
};
