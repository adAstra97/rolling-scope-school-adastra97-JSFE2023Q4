import { isInstanceOf } from './check-types';

export const getJSONData = async (level: number, round = 0, word = 0) => {
  try {
    const response = await fetch(`src/shared/dictionaries/wordCollectionLevel${level}.json`);
    return await response.json().then((data) => data.rounds[round].words[word].textExample);
  } catch (error) {
    throw isInstanceOf(error, Error) ? new Error(error.message) : error;
  }
};
