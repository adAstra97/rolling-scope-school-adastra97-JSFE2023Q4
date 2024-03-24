import { table } from 'src/shared/components/tags';
import './winners-block.scss';

export const WinnersBlock = () => {
  const tableTag = table({ className: 'winners-table' });
  return tableTag;
};
