import { IAppView, IArticle, IResponse, ISource } from '../../types/interfaces';
import AlphIndex from './alphaIndex/alphIndex';
import News from './news/news';
import Sources from './sources/sources';

export class AppView implements IAppView {
    private news: News;
    private sources: Sources;
    private alphIndex: AlphIndex;

    constructor() {
        this.news = new News();
        this.sources = new Sources();
        this.alphIndex = new AlphIndex();
    }

    public drawNews(data: IResponse): void {
        const values: IArticle[] = data?.articles ? data?.articles : [];
        this.news.draw(values);
    }

    public drawSources(data: IResponse, sourcesA: ISource[] | null): void {
        const values: ISource[] = data?.sources ? data?.sources : [];

        sourcesA ? this.sources.draw(sourcesA) : this.sources.draw(values);
    }

    public drawAlphIndex(data: IResponse): void {
        const values: ISource[] = data?.sources ? data?.sources : [];
        this.alphIndex.draw(values, this.sources.draw);
    }
}

export default AppView;
