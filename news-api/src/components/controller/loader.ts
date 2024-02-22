import { ILoad, ILoading, IOptions, IParams, IResponse } from '../../types/interfaces';
import { CallbackData } from '../../types/types';

class Loader implements ILoading {
    private baseLink: string;
    private options: IOptions;

    constructor(baseLink: string, options: IOptions = {}) {
        this.baseLink = baseLink;
        this.options = options;
    }

    public getResp(
        { endpoint, options = {} }: IParams,
        callback: CallbackData<IResponse> = () => {
            console.error('No callback for GET response');
        }
    ): void {
        this.load({ method: 'GET', endpoint, callback, options });
    }

    public errorHandler(res: Response): Response {
        if (!res.ok) {
            if (res.status === 401 || res.status === 404)
                console.log(`Sorry, but there is ${res.status} error: ${res.statusText}`);
            throw Error(res.statusText);
        }

        return res;
    }

    public makeUrl({ endpoint, options }: IParams): string {
        const urlOptions: Omit<IOptions, 'sources'> = { ...this.options, ...options };
        let url = `${this.baseLink}${endpoint}?`;

        if (typeof urlOptions === 'string') {
            Object.keys(urlOptions).forEach((key) => {
                url += `${key}=${urlOptions[key]}&`;
            });
        }

        return url.slice(0, -1);
    }

    public load<T>({ method, endpoint, callback, options = {} }: ILoad<T>): void {
        fetch(this.makeUrl({ endpoint, options }), { method })
            .then(this.errorHandler)
            .then((res) => res.json())
            .then((data: T) => callback(data))
            .catch((err) => console.error(err));
    }
}

export default Loader;
