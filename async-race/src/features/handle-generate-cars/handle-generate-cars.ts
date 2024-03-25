import { createCar, getCars, updatePageTitle } from 'src/shared/api/api';
import { createRandomCar } from 'src/shared/helpers/generate-random-car';
import { updateGarageBlock } from 'src/shared/helpers/update-garage-block';
import type { BaseComponent, Car } from 'src/shared/types/interfaces';

export const handleGenerateCars = async (
  title: BaseComponent,
  garageBlock: BaseComponent,
  paginationBlock: BaseComponent,
) => {
  const PAGE = '/garage';

  for (let i = 0; i < 100; i += 1) {
    const { name, color }: Omit<Car, 'id'> = createRandomCar();
    createCar(name, color).then(() => {
      updatePageTitle(title, PAGE);
    });
  }
  await getCars(paginationBlock).then((data: Car[]) => updateGarageBlock(data, garageBlock));
};
