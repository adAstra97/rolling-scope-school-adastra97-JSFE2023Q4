import { IArticle, INews } from '../../../types/interfaces';
import { isHTMLEl, isHTMLTemplateEl } from '../../helpers/functions';
import './news.css';

class News implements INews {
    public draw(data: Readonly<IArticle[]>): void {
        const news = data.length >= 10 ? data.filter((_item, idx) => idx < 10) : data;
        const fragment = document.createDocumentFragment();
        const newsItemTemp = document.querySelector('#newsItemTemp');

        if (!isHTMLTemplateEl(newsItemTemp)) {
            throw new Error('Expected HTMLTemplateElement');
        }

        const selectors = {
            '.news__meta-photo': (el: HTMLElement, item: IArticle) =>
                (el.style.backgroundImage = `url(${item.urlToImage || 'img/news_placeholder.jpg'})`),
            '.news__meta-author': (el: HTMLElement, item: IArticle) =>
                (el.textContent = item.author || item.source.name),
            '.news__meta-date': (el: HTMLElement, item: IArticle) =>
                (el.textContent = item.publishedAt.slice(0, 10).split('-').reverse().join('-')),
            '.news__description-title': (el: HTMLElement, item: IArticle) => (el.textContent = item.title),
            '.news__description-source': (el: HTMLElement, item: IArticle) => (el.textContent = item.source.name),
            '.news__description-content': (el: HTMLElement, item: IArticle) => (el.textContent = item.description),
            '.news__read-more a': (el: HTMLElement, item: IArticle) => el.setAttribute('href', item.url),
        };

        news.forEach((item, idx) => {
            const newsClone = newsItemTemp.content.cloneNode(true);

            if (!(newsClone instanceof DocumentFragment)) {
                throw new Error('Expected HTMLElement');
            }

            if (idx % 2) {
                const newsItem = newsClone.querySelector('.news__item');
                if (isHTMLEl(newsItem)) {
                    newsItem.classList.add('alt');
                }
            }

            Object.entries(selectors).forEach(([selector, updateDOM]) => {
                const el = newsClone.querySelector(selector);
                if (isHTMLEl(el)) {
                    updateDOM(el, item);
                }
            });

            fragment.append(newsClone);
        });

        const newsContainer = document.querySelector('.news');
        if (isHTMLEl(newsContainer)) {
            newsContainer.innerHTML = '';
            newsContainer.appendChild(fragment);
        }
    }
}

export default News;
