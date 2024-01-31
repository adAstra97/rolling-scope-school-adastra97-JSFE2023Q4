export const createHints = (picture) => {
  const hintsY = [];
  const hintsX = [];
  const rotateMatrix = JSON.parse(JSON.stringify(picture));

  const generateHints = (arr, resultArr) => {
    for (let i = 0; i < arr.length; i++) {
      let count = 0;
      const array = [];

      for (let j = 0; j < arr.length; j++) {
        if (arr[i][j] !== 0) {
          count += 1;

          if (j === arr.length - 1 || (arr[i][j + 1] === 0 && count !== 0)) {
            array.push(count);
            count = 0;
          }
        }
      }

      if (array.length === 0) array.push(0);

      resultArr.push(array);
    }

    return resultArr;
  };

  for (let i = 0; i < picture.length; i++) {
    for (let j = 0; j < picture.length; j++) {
      const temp = picture[i][j];
      rotateMatrix[i][j] = picture[j][i];
      rotateMatrix[j][i] = temp;
    }
  }

  return [generateHints(picture, hintsX), generateHints(rotateMatrix, hintsY)];
};
