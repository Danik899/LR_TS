import { UrlOptions, EndpointOptions, LoaderCallback } from '../../types';

class Loader<T> {
    readonly baseLink: string;
    readonly options: UrlOptions;

    constructor(baseLink: string, options: UrlOptions) {
        this.baseLink = baseLink;
        this.options = options;
    }

    getResp<U extends T>(
        { endpoint, options = {} }: EndpointOptions,
        callback: LoaderCallback<U> = (): void => {
            console.error('No callback for GET response');
        }
    ): void {
        this.load<U>('GET', endpoint, callback, options);
    }

    errorHandler(res: Response): Response {
        if (!res.ok) {
            if (res.status === 401 || res.status === 404)
                console.log(`Sorry, but there is ${res.status} error: ${res.statusText}`);
            throw Error(res.statusText);
        }

        return res;
    }

    makeUrl(options: UrlOptions, endpoint: string): string {
        const urlOptions: UrlOptions = { ...this.options, ...options };
        let url: string = `${this.baseLink}${endpoint}?`;

        Object.keys(urlOptions).forEach((key: string): void => {
            url += `${key}=${urlOptions[key]}&`;
        });

        return url.slice(0, -1);
    }

    load<U extends T>(method: string, endpoint: string, callback: LoaderCallback<U>, options: UrlOptions = {}): void {
        fetch(this.makeUrl(options, endpoint), { method })
            .then(this.errorHandler)
            .then((res: Response) => res.json())
            .then((data: U): void => callback(data))
            .catch((err: Error): void => console.error(err));
    }
}

export default Loader;
