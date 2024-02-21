import { Endpoints } from '../../types/enums';
import { IResponse } from '../../types/interfaces';
import { isHTMLEl } from '../helpers/functions';
import AppLoader from './appLoader';

class AppController extends AppLoader {
    getSources(callback: (data: IResponse) => void): void {
        super.getResp(
            {
                endpoint: Endpoints.Sources,
            },
            callback
        );
    }

    getNews(e: Event, callback: (data: IResponse) => void): undefined {
        let target: EventTarget | null = e.target;
        const newsContainer: EventTarget | null = e.currentTarget;

        if (!isHTMLEl(newsContainer)) {
            throw new Error('Expected HTMLElement');
        }

        while (target !== newsContainer) {
            if (!isHTMLEl(target)) {
                throw new Error('Expected HTMLElement');
            }

            if (target.classList.contains('source__item')) {
                const sourceId: string | null = target.getAttribute('data-source-id');
                if (newsContainer.getAttribute('data-source') !== sourceId) {
                    newsContainer.setAttribute('data-source', sourceId !== null ? sourceId : '');
                    super.getResp(
                        {
                            endpoint: Endpoints.Everything,
                            options: {
                                sources: sourceId || '',
                            },
                        },
                        callback
                    );
                }
                return;
            }
            target = target.parentNode;
        }
    }
}

export default AppController;
