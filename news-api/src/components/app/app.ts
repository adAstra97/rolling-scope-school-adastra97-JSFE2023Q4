import { IApp } from '../../types/interfaces';
import AppController from '../controller/controller';
import { isHTMLEl } from '../helpers/functions';
import { AppView } from '../view/appView';

class App implements IApp {
    private controller: AppController;
    private view: AppView;

    constructor() {
        this.controller = new AppController();
        this.view = new AppView();
    }

    public start(): void {
        const sources = document.querySelector('.sources');

        if (isHTMLEl(sources)) {
            sources.addEventListener('click', (e) => this.controller.getNews(e, (data) => this.view.drawNews(data)));
        }

        this.controller.getSources((data) => {
            const sourcesA = data.sources?.filter((item) => item.name[0].toLowerCase() === 'a');
            if (sourcesA) {
                this.view.drawSources(data, sourcesA);
                this.view.drawAlphIndex(data);
            }
        });

        this.controller.getNews(null, (data) => this.view.drawNews(data));
    }
}

export default App;
