import { SourceData } from '../../../types';
import './sources.css';

class Sources {
    draw(data: SourceData[]): void {
        const fragment: DocumentFragment = document.createDocumentFragment();
        const sourceItemTemp: HTMLTemplateElement = document.querySelector('#sourceItemTemp') as HTMLTemplateElement;

        data.forEach((item: SourceData): void => {
            const sourceClone: DocumentFragment = sourceItemTemp.content.cloneNode(true) as DocumentFragment;

            const nameEl: HTMLElement = sourceClone.querySelector('.source__item-name') as HTMLElement;
            nameEl.textContent = item.name;

            const itemEl: HTMLElement = sourceClone.querySelector('.source__item') as HTMLElement;
            itemEl.setAttribute('data-source-id', item.id);

            fragment.append(sourceClone);
        });

        const sourcesContainer: HTMLElement = document.querySelector('.sources') as HTMLElement;
        sourcesContainer.append(fragment);
    }
}

export default Sources;
