import { ArticleData } from '../../../types';
import './news.css';

class News {
    draw(data: ArticleData[]): void {
        const news: ArticleData[] =
            data.length >= 10 ? data.filter((_item: ArticleData, idx: number): boolean => idx < 10) : data;

        const fragment: DocumentFragment = document.createDocumentFragment();
        const newsItemTemp: HTMLTemplateElement = document.querySelector('#newsItemTemp') as HTMLTemplateElement;

        news.forEach((item: ArticleData, idx: number): void => {
            const newsClone: DocumentFragment = newsItemTemp.content.cloneNode(true) as DocumentFragment;

            if (idx % 2) (newsClone.querySelector('.news__item') as HTMLElement).classList.add('alt');

            const photoEl: HTMLElement = newsClone.querySelector('.news__meta-photo') as HTMLElement;
            photoEl.style.backgroundImage = `url(${item.urlToImage || 'img/news_placeholder.jpg'})`;

            const authorEl: HTMLElement = newsClone.querySelector('.news__meta-author') as HTMLElement;
            authorEl.textContent = item.author || item.source.name;

            const dateEl: HTMLElement = newsClone.querySelector('.news__meta-date') as HTMLElement;
            dateEl.textContent = item.publishedAt.slice(0, 10).split('-').reverse().join('-');

            const titleEl: HTMLElement = newsClone.querySelector('.news__description-title') as HTMLElement;
            titleEl.textContent = item.title;

            const sourceEl: HTMLElement = newsClone.querySelector('.news__description-source') as HTMLElement;
            sourceEl.textContent = item.source.name;

            const contentEl: HTMLElement = newsClone.querySelector('.news__description-content') as HTMLElement;
            contentEl.textContent = item.description;

            const linkEl: HTMLAnchorElement = newsClone.querySelector('.news__read-more a') as HTMLAnchorElement;
            linkEl.setAttribute('href', item.url);

            fragment.append(newsClone);
        });

        const newsContainer: HTMLElement = document.querySelector('.news') as HTMLElement;
        newsContainer.innerHTML = '';
        newsContainer.appendChild(fragment);
    }
}

export default News;
