import { IArticle } from '../../../types/interfaces';
import { isHTMLEl, isHTMLTemplateEl } from '../../helpers/functions';
import './news.css';

class News {
    draw(data: IArticle[]) {
        const news: IArticle[] = data.length >= 10 ? data.filter((_item, idx) => idx < 10) : data;

        const fragment: DocumentFragment = document.createDocumentFragment();
        const newsItemTemp: HTMLTemplateElement | null = document.querySelector('#newsItemTemp');

        if (!isHTMLTemplateEl(newsItemTemp)) {
            throw new Error('Expected HTMLTemplateElement');
        }

        news.forEach((item, idx) => {
            const newsClone: Node | null = newsItemTemp.content.cloneNode(true);

            if (!(newsClone instanceof DocumentFragment)) {
                throw new Error('Expected HTMLElement');
            }

            if (idx % 2) {
                const newsItem: Element | null = newsClone.querySelector('.news__item');
                if (isHTMLEl(newsItem)) {
                    newsItem.classList.add('alt');
                }
            }

            const metaPhoto: Element | null = newsClone.querySelector('.news__meta-photo');
            if (isHTMLEl(metaPhoto)) {
                metaPhoto.style.backgroundImage = `url(${item.urlToImage || 'img/news_placeholder.jpg'})`;
            }

            const metaAuthor: Element | null = newsClone.querySelector('.news__meta-author');
            if (isHTMLEl(metaAuthor)) {
                metaAuthor.textContent = item.author || item.source.name;
            }

            const metaDate: Element | null = newsClone.querySelector('.news__meta-date');
            if (isHTMLEl(metaDate)) {
                metaDate.textContent = item.publishedAt.slice(0, 10).split('-').reverse().join('-');
            }

            const descriptionTitle: Element | null = newsClone.querySelector('.news__description-title');
            if (isHTMLEl(descriptionTitle)) {
                descriptionTitle.textContent = item.title;
            }

            const descriptionSource: Element | null = newsClone.querySelector('.news__description-source');
            if (isHTMLEl(descriptionSource)) {
                descriptionSource.textContent = item.source.name;
            }

            const descriptionContent: Element | null = newsClone.querySelector('.news__description-content');
            if (isHTMLEl(descriptionContent)) {
                descriptionContent.textContent = item.description;
            }

            const readMoreLink: Element | null = newsClone.querySelector('.news__read-more a');
            if (isHTMLEl(readMoreLink)) {
                readMoreLink.setAttribute('href', item.url);
            }

            fragment.append(newsClone);
        });

        const newsContainer: Element | null = document.querySelector('.news');
        if (isHTMLEl(newsContainer)) {
            newsContainer.innerHTML = '';
            newsContainer.appendChild(fragment);
        }
    }
}

export default News;
