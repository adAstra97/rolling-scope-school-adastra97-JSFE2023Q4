import { text } from 'src/shared/components/tags';
import './card.scss';

export const Card = (word: string) => text('span', 'card', word);
