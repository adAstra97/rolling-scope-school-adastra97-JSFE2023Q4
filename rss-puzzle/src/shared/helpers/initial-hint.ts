export const initialHint = (hint: string) => {
  const hintData = localStorage.getItem(hint);
  let parsedData: boolean | undefined;

  if (hintData) parsedData = JSON.parse(hintData);
  else localStorage.setItem(hint, 'true');

  return parsedData;
};
