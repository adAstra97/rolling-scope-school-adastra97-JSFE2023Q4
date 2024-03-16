import { getLocalStorageData } from 'src/shared/helpers/get-ls-data';

export const handlePronounce = () => {
  const audio = new Audio();
  const dataSentence = getLocalStorageData('sentence');
  audio.src = String(dataSentence.audioExample);
  audio.play();
};
