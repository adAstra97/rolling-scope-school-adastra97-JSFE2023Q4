import { textTag } from 'src/shared/components/tags';
import './greeting.scss';

export const Greeting = (name?: string, surname?: string) =>
  textTag('span', 'start-page__greeting', `Hey, ${name} ${surname}`);
