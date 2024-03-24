import { getCar } from '../api/api';
import { td, th, tr } from '../components/tags';
import { state } from '../state';
import type { BaseComponent, Car, WinnerData } from '../types/interfaces';
import { createSVG } from './create-svg';

const tableHeaders = ['Number', 'Car', 'Name', 'Wins', 'Best time (seconds)'];

const setSortArrow = (headerCell: BaseComponent, index: number) => {
  if (index === tableHeaders.length - 1) {
    headerCell.addClass('sort-time');
    if (state.order === 'ASC' && state.sortBy === 'time') {
      headerCell.addClass('sort-asc');
    } else if (state.order === 'DESC' && state.sortBy === 'time') {
      headerCell.addClass('sort-desc');
    }
  } else if (index === tableHeaders.length - 2) {
    headerCell.addClass('sort-wins');
    if (state.order === 'ASC' && state.sortBy === 'wins') {
      headerCell.addClass('sort-asc');
    } else if (state.order === 'DESC' && state.sortBy === 'wins') {
      headerCell.addClass('sort-desc');
    }
  }
};

const createHeaderRow = () => {
  const winnersHeadRow = tr({ className: 'winners-table__header' });
  tableHeaders.forEach((header, index) => {
    const headerCell = th({ text: header });
    setSortArrow(headerCell, index);
    winnersHeadRow.append(headerCell);
  });

  return winnersHeadRow;
};

const createWinnerRow = async ({ id, wins, time }: WinnerData, index: number) => {
  const winnerTableRow = tr({ className: 'winners-table__row' });

  await getCar(String(id)).then((car: Car[]) => {
    const { name, color } = car[0];
    const cellId = td({ text: String(index + 1 + (state.currentWinnersPage - 1) * 10) });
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
