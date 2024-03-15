import { getLocalStorageData } from 'src/shared/helpers/get-ls-data';
import type { Component } from 'src/shared/types/interfaces';

export const handleTranslation = (translateBlock: Component) => {
  const dataSentence = getLocalStorageData('sentence');
  const translation = dataSentence.textExampleTranslate;

  if (typeof translation === 'number') throw new Error('Invalid value');
  translateBlock.clear();
  translateBlock.getNode().textContent = translation;
};
