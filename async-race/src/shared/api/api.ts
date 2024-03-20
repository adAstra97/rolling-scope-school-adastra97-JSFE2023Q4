const URL = 'http://127.0.0.1:3000';
const GARAGE = '/garage';

export const getCars = async () => {
  const result = await fetch(URL + GARAGE);
  const data = result.json();
  return data;
};
