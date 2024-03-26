import { sortByParams } from 'src/shared/api/api';
import { isInstanceOf } from 'src/shared/helpers/check-type';
import { updateWinnersBlock } from 'src/shared/helpers/update-winners-block';
import { state } from 'src/shared/state';
import type { BaseComponent } from 'src/shared/types/interfaces';

export const handleSortWinners = (event: Event, winnersBlock: BaseComponent) => {
  if (isInstanceOf(event.target, HTMLElement)) {
    if (event.target.closest('.sort-time')) {
      if (state.sortBy === 'time' && state.order === 'ASC') {
        state.order = 'DESC';
      } else if (state.sortBy === 'time' && state.order === 'DESC') {
        state.order = 'ASC';
      } else {
        state.sortBy = 'time';
        state.order = 'ASC';
      }
      sortByParams().then((data) => updateWinnersBlock(data, winnersBlock));
    } else if (event.target.closest('.sort-wins')) {
      if (state.sortBy === 'wins' && state.order === 'ASC') {
        state.order = 'DESC';
      } else if (state.sortBy === 'wins' && state.order === 'DESC') {
        state.order = 'ASC';
      } else {
        state.sortBy = 'wins';
        state.order = 'ASC';
      }
      sortByParams().then((data) => updateWinnersBlock(data, winnersBlock));
    }
  }
};
