import { CallbackData, Method } from './types';

export interface IResponse {
    status: string;
    sources?: ISource[];
    totalResults?: number;
    articles?: IArticle[];
}

export interface IUrl {
    url: string;
}

export interface IName {
    name: string;
}

export interface IId {
    id: string | null;
}

export interface ISource extends IUrl, IName, IId {
    category: string;
    country: string;
    description: string;
    language: string;
}

export interface ICurrentSource extends IName, IId {}

export interface IArticle extends IUrl {
    author: string | null;
    content: string;
    description: string | null;
    publishedAt: string;
    source: ICurrentSource;
    title: string;
    urlToImage: string | null;
}

export interface IOptions {
    apiKey?: string;
    sources?: string;
    [key: string]: string | undefined;
}

export interface ILoad<T> {
    method: Method;
    endpoint: string;
    callback: CallbackData<T>;
    options?: IOptions;
}

// for classes

export interface IApp {
    start(): void;
}

export interface INews {
    draw(data: IArticle[]): void;
}

export interface ISources {
    draw(data: ISource[]): void;
}

export interface IAppView {
    drawNews(data: IResponse): void;
    drawSources(data: IResponse, sourcesA: ISource[] | null): void;
}

export interface IParams {
    endpoint: string;
    options?: IOptions;
}

export interface ILoading {
    getResp(params: IParams, callback?: CallbackData<IResponse>): void;
    errorHandler(res: Response): Response;
    makeUrl(params: IParams): string;
    load<T>(params: ILoad<T>): void;
}

export interface IAppController {
    getSources(callback: CallbackData<IResponse>): void;
    getNews(e: Event | null, callback: CallbackData<IResponse>): undefined;
}
