import { disablePagination } from '../helpers/disabled-pagination';
import { state } from '../state';
import type { BaseComponent } from '../types/interfaces';

const URL = 'http://127.0.0.1:3000';
const GARAGE = '/garage';
// const WINNERS = '/winners';
const CARS_PER_PAGE = 7;
const LIMIT_CARS = `?_limit=${CARS_PER_PAGE}`;
const LIMIT_WINNERS = '?_limit=10';
const POST = 'POST';
const PUT = 'PUT';
const DELETE = 'DELETE';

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

    if (totalCount) disablePagination(paginationBlock, totalCount);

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
