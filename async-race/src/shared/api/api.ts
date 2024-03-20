const URL = 'http://127.0.0.1:3000';
export const GARAGE = '/garage';
export const WINNERS = '/winners';
const LIMIT = '?_limit=4';

export const getQuantity = async (param: string) => {
  const response = await fetch(URL + param + LIMIT);
  const totalCount = response.headers.get('X-Total-Count');
  // const data = result.json();
  return totalCount;
};
