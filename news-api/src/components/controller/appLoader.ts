import Loader from './loader';

class AppLoader extends Loader {
    constructor() {
        if (process.env.API_URL) {
            super(process.env.API_URL, {
                apiKey: process.env.API_KEY,
            });
        } else {
            throw new Error('Something went wrong...');
        }
    }
}

export default AppLoader;
