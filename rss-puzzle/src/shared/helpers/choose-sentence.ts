import { getJSONData } from 'src/shared/helpers/get-json-data';
import { mixWords } from 'src/shared/helpers/mix-words';
import type { CurrentSentenceJSON } from 'src/shared/types/interfaces';

export const chooseSentence = ({ level, round, sentence }: CurrentSentenceJSON) =>
  getJSONData(level, round, sentence)
    .then((data) => {
      const words = data.split(' ');
      localStorage.setItem('sentence', JSON.stringify(words)); // save for access
      return mixWords(words);
    })
    .catch((error) => {
      throw new Error(error);
    });
