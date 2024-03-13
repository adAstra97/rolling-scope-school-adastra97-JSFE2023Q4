import { textTag } from 'src/shared/components/tags';
import './card.scss';

export const Card = (word: string) => textTag('span', 'card', word);
