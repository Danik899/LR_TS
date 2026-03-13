import AppController from '../controller/controller';
import { AppView } from '../view/appView';
import { NewsResponse, SourcesResponse, LoaderCallback } from '../../types';

class App {
    private readonly controller: AppController;
    private readonly view: AppView;

    constructor() {
        this.controller = new AppController();
        this.view = new AppView();
    }

    start(): void {
        const sourcesEl: HTMLElement = document.querySelector('.sources') as HTMLElement;
        const onNewsLoaded: LoaderCallback<NewsResponse> = (data: NewsResponse): void => {
            this.view.drawNews(data);
        };
        const onSourcesLoaded: LoaderCallback<SourcesResponse> = (data: SourcesResponse): void => {
            this.view.drawSources(data);
        };

        sourcesEl.addEventListener('click', (e: MouseEvent): void => {
            this.controller.getNews(e, onNewsLoaded);
        });
        this.controller.getSources(onSourcesLoaded);
    }
}

export default App;
