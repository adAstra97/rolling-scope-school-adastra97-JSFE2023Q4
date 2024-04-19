import { a, button, div, h2, p } from 'src/shared/components/tags';
import './info.scss';

export const Info = () => {
  const title = h2({ text: 'Fun chat' });
  const text = p({
    text: 'The application demonstrates the implementation of the Fun Chat task as part of the RSSchool JS / FE 2023Q4 course',
  });
  const author = a({ href: 'https://github.com/adAstra97', text: 'Author: adAstra97' });
  const returnButton = button({ className: 'button', text: 'Back' });

  returnButton.addListener('click', () => setTimeout(() => window.history.back(), 0));

  return div({ className: 'info' }, title, text, author, returnButton);
};
