import { ILoading, IOptions, IResponse } from '../../types/interfaces';

class Loader {
    private baseLink: string;
    private options: IOptions;

    constructor(baseLink: string, options: IOptions = {}) {
        this.baseLink = baseLink;
        this.options = options;
    }

    getResp(
        { endpoint, options = {} }: { endpoint: string; options?: IOptions },
        callback: (data: IResponse) => void = () => {
            console.error('No callback for GET response');
        }
    ): void {
        this.load({ method: 'GET', endpoint, callback, options });
    }

    errorHandler(res: Response): Response {
        if (!res.ok) {
            if (res.status === 401 || res.status === 404)
                console.log(`Sorry, but there is ${res.status} error: ${res.statusText}`);
            throw Error(res.statusText);
        }

        return res;
    }

    makeUrl(options: IOptions, endpoint: string): string {
        const urlOptions: Omit<IOptions, 'sources'> = { ...this.options, ...options };
        let url = `${this.baseLink}${endpoint}?`;

        if (typeof urlOptions === 'string') {
            Object.keys(urlOptions).forEach((key) => {
                url += `${key}=${urlOptions[key]}&`;
            });
        }

        return url.slice(0, -1);
    }

    load<T>({ method, endpoint, callback, options = {} }: ILoading<T>): void {
        fetch(this.makeUrl(options, endpoint), { method })
            .then(this.errorHandler)
            .then((res) => res.json())
            .then((data: T) => callback(data))
            .catch((err) => console.error(err));
    }
}

export default Loader;
