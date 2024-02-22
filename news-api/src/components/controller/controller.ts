import { Endpoints } from '../../types/enums';
import { IAppController, IResponse } from '../../types/interfaces';
import { CallbackData } from '../../types/types';
import { isHTMLEl } from '../helpers/functions';
import AppLoader from './appLoader';

class AppController extends AppLoader implements IAppController {
    public getSources(callback: CallbackData<IResponse>): void {
        super.getResp(
            {
                endpoint: Endpoints.Sources,
            },
            callback
        );
    }

    public getNews(e: Event | null, callback: CallbackData<IResponse>): undefined {
        if (e === null) {
            super.getResp(
                {
                    options: {
                        sources: 'abc-news',
                    },
                    endpoint: Endpoints.Everything,
                },
                callback
            );
            return;
        }

        let target = e.target;
        const newsContainer = e.currentTarget;

        if (!isHTMLEl(newsContainer)) {
            throw new Error('Expected HTMLElement');
        }

        while (target !== newsContainer) {
            if (!isHTMLEl(target)) {
                throw new Error('Expected HTMLElement');
            }

            if (target.classList.contains('source__item')) {
                const sourceId = target.getAttribute('data-source-id');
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
