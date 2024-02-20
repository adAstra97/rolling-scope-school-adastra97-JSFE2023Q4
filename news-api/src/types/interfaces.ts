export interface IResponse {
    status: string;
    sources?: IDefaultArticle[] | ILoadingArticle[];
    totalResults?: number;
    articles?: ILoadingArticle[];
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

export interface IDefaultArticle extends IUrl, IName, IId {
    category: string;
    country: string;
    description: string;
    language: string;
}

export interface ISource extends IName, IId {}

export interface ILoadingArticle extends IUrl {
    author: string | null;
    content: string;
    desciption: string | null;
    publishedAt: string;
    source: ISource;
    title: string;
    urlToImage: string | null;
}
