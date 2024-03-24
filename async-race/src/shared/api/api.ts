import { disablePagination } from '../helpers/disabled-pagination';
import { state } from '../state';
import type { BaseComponent, WinnerData } from '../types/interfaces';

const URL = 'http://127.0.0.1:3000';
const GARAGE = '/garage';
const ENGINE = '/engine';
const CARS_PER_PAGE = 7;
const LIMIT_CARS = `?_limit=${CARS_PER_PAGE}`;
const WINNERS = '/winners';
const WINNERS_PER_PAGE = 10;
const LIMIT_WINNERS = `?_limit=${WINNERS_PER_PAGE}`;
const POST = 'POST';
const PUT = 'PUT';
const DELETE = 'DELETE';
const PATCH = 'PATCH';

export const stopEngine = async (id: string) => {
  try {
    await fetch(`${URL + ENGINE}?id=${id}&status=stopped`, {
      method: PATCH,
    });
  } catch (error) {
    throw new Error(`${error}`);
  }
};

export const switchToDriveMode = async (id: string) => {
  const response = await fetch(`${URL + ENGINE}?id=${id}&status=drive`, {
    method: PATCH,
  });

  if (!response.ok) {
    if (response.status === 500) {
      throw new Error('Ошибка 500 при выполнении запроса switchToDriveMode');
    }
  }
};

export const startEngine = async (id: string) => {
  try {
    const response = await fetch(`${URL + ENGINE}?id=${id}&status=started`, {
      method: PATCH,
    });
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`${error}`);
  }
};

export const removeCar = async (id: string) => {
  try {
    await fetch(`${URL + GARAGE}/${id}`, {
      method: DELETE,
    });
  } catch (error) {
    throw new Error(`${error}`);
  }
};

export const updateCar = async (name: string, color: string, id: string) => {
  try {
    await fetch(`${URL + GARAGE}/${id}`, {
      method: PUT,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, color }),
    });
  } catch (error) {
    throw new Error(`${error}`);
  }
};

export const getCar = async (id: string) => {
  try {
    const response = await fetch(`${URL + GARAGE}?id=${id}`);
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`${error}`);
  }
};

export const getCars = async (paginationBlock: BaseComponent) => {
  try {
    const response = await fetch(`${URL + GARAGE + LIMIT_CARS}&_page=${state.currentGaragePage}`);
    const totalCount = response.headers.get('X-Total-Count');
    const data = await response.json();

    if (totalCount) disablePagination(paginationBlock, totalCount, CARS_PER_PAGE, state.currentGaragePage);

    return data;
  } catch (error) {
    throw new Error(`${error}`);
  }
};

export const updatePageTitle = async (title: BaseComponent, page: string) => {
  try {
    const response = await fetch(`${URL + page.toLowerCase()}${page === '/garage' ? LIMIT_CARS : LIMIT_WINNERS}`);
    const totalCount = response.headers.get('X-Total-Count');
    const titleText = `${page.slice(1)[0].toUpperCase() + page.slice(2)} (${totalCount})`;
    title.setTextContent(titleText);
  } catch (error) {
    throw new Error(`${error}`);
  }
};

export const createCar = async (name: string, color: string) => {
  try {
    await fetch(URL + GARAGE, {
      method: POST,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, color }),
    });
  } catch (error) {
    throw new Error(`${error}`);
  }
};

export const getWinners = async (paginationBlock: BaseComponent) => {
  try {
    const response = await fetch(
      `${URL + WINNERS + LIMIT_WINNERS}&_page=${state.currentWinnersPage}&_sort=${state.sortBy}&_order=${state.order}`,
    );
    const totalCount = response.headers.get('X-Total-Count');
    const data = await response.json();

    if (totalCount) disablePagination(paginationBlock, totalCount, WINNERS_PER_PAGE, state.currentWinnersPage);

    return data;
  } catch (error) {
    throw new Error(`${error}`);
  }
};

export const createWinner = async ({ id, wins, time }: WinnerData) => {
  try {
    await fetch(URL + WINNERS, {
      method: POST,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ id, wins, time }),
    });
  } catch (error) {
    throw new Error(`${error}`);
  }
};

export const getWinner = async (id: string) => {
  try {
    const response = await fetch(`${URL + WINNERS}?id=${id}`);
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`${error}`);
  }
};

export const updateWinner = async ({ id, wins, time }: WinnerData) => {
  try {
    await fetch(`${URL + WINNERS}/${id}`, {
      method: PUT,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ wins, time }),
    });
  } catch (error) {
    throw new Error(`${error}`);
  }
};

export const sortByParams = async () => {
  try {
    const response = await fetch(
      `${URL + WINNERS + LIMIT_WINNERS}&_page=${state.currentWinnersPage}&_sort=${state.sortBy}&_order=${state.order}`,
    );
    const data = await response.json();

    return data;
  } catch (error) {
    throw new Error(`${error}`);
  }
};

export const removeWinner = async (id: string) => {
  try {
    await fetch(`${URL + WINNERS}/${id}`, {
      method: DELETE,
    });
  } catch (error) {
    throw new Error(`${error}`);
  }
};
