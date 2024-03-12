import { div } from 'src/shared/components/tags';
import { getJSONData } from 'src/shared/helpers/get-json-data';
import { mixWords } from 'src/shared/helpers/mix-words';
import { renderWords } from 'src/shared/helpers/render-words';

import './game-page.scss';

export const GamePage = () => {
  const resultBlock = div('div', 'game-page__result');
  const sourceBlock = div('div', 'game-page__source');

  // render 1 level 0 round 0 sentence

  getJSONData(6, 20, 7).then((data) => {
    const words = data.split(' ');
    const mixedArray = mixWords(words);

    renderWords(resultBlock, sourceBlock, mixedArray);
  });

  return div('div', 'game-page', resultBlock, sourceBlock);
};
