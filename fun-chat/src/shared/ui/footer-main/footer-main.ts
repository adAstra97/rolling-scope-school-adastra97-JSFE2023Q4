import RSSImage from 'public/rs_school.svg';
import { a, div, image, span } from 'src/shared/components/tags';

import './footer-main.scss';

export const FooterMain = () => {
  const logo = image({ src: RSSImage, alt: 'RSS logo' });
  const schoolText = span({ text: 'RSSchool' });
  const schoolWrapper = a({ className: 'main__school', href: 'https://rs.school/' }, logo, schoolText);
  const authorLink = a({ className: 'main__author', href: 'https://github.com/adAstra97', text: 'Veronika Levchuk' });
  const year = span({ className: 'main__year', text: '2024' });
  return div({ className: 'main__footer' }, schoolWrapper, authorLink, year);
};
