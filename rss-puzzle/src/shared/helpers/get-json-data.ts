import type { CurrentRoundJSON } from '../types/interfaces';
import { isInstanceOf } from './check-types';

export const getJSONData = async ({ level, round = 0 }: Omit<CurrentRoundJSON, 'sentence'>) => {
  try {
    const response = await fetch(`src/shared/dictionaries/wordCollectionLevel${level}.json`);
    const result = await response.json().then((data) => data.rounds[round]);
    const { levelData, words } = result;
    localStorage.setItem('sentences', JSON.stringify(words));
    localStorage.setItem('levelInfo', JSON.stringify(levelData));

    return words;
  } catch (error) {
    throw isInstanceOf(error, Error) ? new Error(error.message) : error;
  }
};
