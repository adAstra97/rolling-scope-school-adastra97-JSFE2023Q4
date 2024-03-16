import { getLocalStorageData } from 'src/shared/helpers/get-ls-data';
import type { Component } from 'src/shared/types/interfaces';
import AudioOffIcon from 'src/shared/assets/icons/audio-off.svg';
import AudioOnIcon from 'src/shared/assets/icons/audio.svg';

const audio = new Audio();

export const handlePronounce = (pronounceBtn: Component) => {
  const dataSentence = getLocalStorageData('sentence');
  audio.src = String(dataSentence.audioExample);
  const iconBtn = pronounceBtn.children[0].getNode();

  audio.onended = () => {
    pronounceBtn.getNode().classList.remove('active');
    pronounceBtn.getNode().dataset.playing = 'false';
    iconBtn.setAttribute('src', AudioOffIcon);
  };

  if (pronounceBtn.getNode().dataset.playing === 'false') {
    iconBtn.setAttribute('src', AudioOnIcon);
    pronounceBtn.getNode().classList.add('active');
    audio.currentTime = 0;
    audio.play();
    pronounceBtn.getNode().dataset.playing = 'true';
  } else {
    iconBtn.setAttribute('src', AudioOffIcon);
    pronounceBtn.getNode().classList.remove('active');
    audio.pause();
    pronounceBtn.getNode().dataset.playing = 'false';
  }
};
