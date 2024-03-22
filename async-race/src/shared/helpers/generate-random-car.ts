import type { Car } from '../types/interfaces';

const firstPartName = [
  'Tesla',
  'Ford',
  'Chevrolet',
  'Toyota',
  'Honda',
  'BMW',
  'Mercedes',
  'Audi',
  'Porsche',
  'Lamborghini',
];
const secondPartName = ['Model S', 'Mustang', 'Camaro', 'Corolla', 'Civic', 'X5', 'E Class', 'A6', '911', 'Huracan'];

const getRandomName = (array: string[]) => array[Math.floor(Math.random() * array.length)];

const getRandomHexColor = () => {
  let hex = Math.floor(Math.random() * 16777215).toString(16);
  while (hex.length < 6) {
    hex = `0${hex}`;
  }
  return `#${hex}`;
};

export const createRandomCar = () => {
  const car: Omit<Car, 'id'> = {
    name: '',
    color: '',
  };
  car.name = `${getRandomName(firstPartName)} ${getRandomName(secondPartName)}`;
  car.color = getRandomHexColor();

  return car;
};
