export const getSentenceFromLocalStorage = () => {
  const sentenceFromStorage = localStorage.getItem('sentence');
  let guesedSentence: string[] = [];

  if (sentenceFromStorage) {
    guesedSentence = JSON.parse(sentenceFromStorage);
  }

  return guesedSentence;
};
