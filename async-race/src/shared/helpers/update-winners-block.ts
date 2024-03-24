import { getCar } from '../api/api';
import { td, th, tr } from '../components/tags';
import type { BaseComponent, Car, WinnerData } from '../types/interfaces';
import { createSVG } from './create-svg';

const tableHeaders = ['Number', 'Car', 'Name', 'Wins', 'Best time (seconds)'];

const createHeaderRow = () => {
  const winnersHeadRow = tr({ className: 'winners-table__header' });
  tableHeaders.forEach((header) => {
    const headerCell = th({ text: header });
    winnersHeadRow.append(headerCell);
  });

  return winnersHeadRow;
};

const createWinnerRow = async ({ id, wins, time }: WinnerData, index: number) => {
  const winnerTableRow = tr({ className: 'winners-table__row' });
  const currentPage: string | null = localStorage.getItem('current-winners-page');
  const currentPageNumber: number = Number(currentPage) || 1;

  await getCar(String(id)).then((car: Car[]) => {
    const { name, color } = car[0];
    const cellId = td({ text: String(index + 1 + (currentPageNumber - 1) * 10) });
    const carImage = createSVG();
    const gElement = carImage.querySelector('g');
    if (gElement) {
      gElement.setAttribute('fill', color);
    }
    const cellImage = td({});
    cellImage.getNode().append(carImage);
    const cellName = td({ text: name });
    const cellWins = td({ text: String(wins) });
    const cellBestTime = td({ text: String(time) });

    winnerTableRow.appendChildren([cellId, cellImage, cellName, cellWins, cellBestTime]);
  });

  return winnerTableRow;
};

export const updateWinnersBlock = async (data: WinnerData[], winnersBlock: BaseComponent) => {
  winnersBlock.destroyChildren();
  winnersBlock.append(createHeaderRow());

  const winnerTableRows = await Promise.all(data.map((item, i) => createWinnerRow(item, i)));
  winnerTableRows.forEach((row) => winnersBlock.append(row));
};
