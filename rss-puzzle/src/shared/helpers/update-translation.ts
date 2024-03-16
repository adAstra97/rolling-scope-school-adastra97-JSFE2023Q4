import type { Component } from '../types/interfaces';
import { getLocalStorageData } from './get-ls-data';

export const updateTranslationHint = (translateBlock: Component) => {
  const dataSentence = getLocalStorageData('sentence');
  const translation = dataSentence.textExampleTranslate;

  if (typeof translation === 'number') throw new Error('Invalid value');
  translateBlock.clear();
  translateBlock.getNode().textContent = translation;
};
