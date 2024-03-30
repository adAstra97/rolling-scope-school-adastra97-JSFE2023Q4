import type { Component } from 'src/shared/types/interfaces';
import { getLocalStorageData } from 'src/shared/helpers/get-ls-data';

export const setImage = (resultBlock: Component) => {
  const roundData = getLocalStorageData('levelInfo');
  const roundImg = roundData.imageSrc;
  resultBlock.getNode().style.backgroundImage = `url(images/${roundImg})`;
};
