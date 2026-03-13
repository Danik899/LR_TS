export interface SourceData {
    id: string;
    name: string;
}

export interface ArticleData {
    source: SourceData;
    author: string;
    title: string;
    description: string;
    url: string;
    urlToImage: string;
    publishedAt: string;
    content: string;
}

export interface NewsResponse {
    status: string;
    totalResults: number;
    articles: ArticleData[];
}

export interface SourcesResponse {
    status: string;
    sources: SourceData[];
}

export interface UrlOptions {
    apiKey?: string;
    sources?: string;
    [key: string]: string | undefined;
}

export interface EndpointOptions {
    endpoint: string;
    options?: UrlOptions;
}

export type LoaderCallback<T> = (data: T) => void;
