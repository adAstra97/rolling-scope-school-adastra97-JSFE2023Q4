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

            const metaPhoto = newsClone.querySelector('.news__meta-photo');
            if (isHTMLEl(metaPhoto)) {
                metaPhoto.style.backgroundImage = `url(${item.urlToImage || 'img/news_placeholder.jpg'})`;
            }

            const metaAuthor = newsClone.querySelector('.news__meta-author');
            if (isHTMLEl(metaAuthor)) {
                metaAuthor.textContent = item.author || item.source.name;
            }

            const metaDate = newsClone.querySelector('.news__meta-date');
            if (isHTMLEl(metaDate)) {
                metaDate.textContent = item.publishedAt.slice(0, 10).split('-').reverse().join('-');
            }

            const descriptionTitle = newsClone.querySelector('.news__description-title');
            if (isHTMLEl(descriptionTitle)) {
                descriptionTitle.textContent = item.title;
            }

            const descriptionSource = newsClone.querySelector('.news__description-source');
            if (isHTMLEl(descriptionSource)) {
                descriptionSource.textContent = item.source.name;
            }

            const descriptionContent = newsClone.querySelector('.news__description-content');
            if (isHTMLEl(descriptionContent)) {
                descriptionContent.textContent = item.description;
            }

            const readMoreLink = newsClone.querySelector('.news__read-more a');
            if (isHTMLEl(readMoreLink)) {
                readMoreLink.setAttribute('href', item.url);
            }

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
