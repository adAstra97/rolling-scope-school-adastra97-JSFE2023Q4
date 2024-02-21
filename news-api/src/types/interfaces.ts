import { Method } from './types';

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
}

export interface ILoading {
    method: Method;
    endpoint: string;
    callback: (data: IResponse) => void;
    options: IOptions;
}
