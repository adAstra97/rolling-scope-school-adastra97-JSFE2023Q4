export const mixWords = (wordsArray: string[]) => {
  let lastIndex = wordsArray.length;

  while (lastIndex !== 0) {
    const randomIndex = Math.floor(Math.random() * lastIndex);
    lastIndex -= 1;

    const temp = wordsArray[lastIndex];
    wordsArray[lastIndex] = wordsArray[randomIndex];
    wordsArray[randomIndex] = temp;
  }

  return wordsArray;
};
