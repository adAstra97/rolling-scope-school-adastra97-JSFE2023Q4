import { ISource } from '../../../types/interfaces';
import { isHTMLEl, isHTMLTemplateEl } from '../../helpers/functions';
import './sources.css';

class Sources {
    draw(data: ISource[]) {
        const fragment: DocumentFragment = document.createDocumentFragment();
        const sourceItemTemp: Element | null = document.querySelector('#sourceItemTemp');

        if (!isHTMLTemplateEl(sourceItemTemp)) {
            throw new Error('Expected HTMLTemplateElement');
        }

        data.forEach((item) => {
            const sourceClone: Node | null = sourceItemTemp.content.cloneNode(true);

            if (!(sourceClone instanceof DocumentFragment)) {
                throw new Error('Expected HTMLElement');
            }

            const sourceItemName: Element | null = sourceClone.querySelector('.source__item-name');
            const sourceItem: Element | null = sourceClone.querySelector('.source__item');

            if (isHTMLEl(sourceItemName) && isHTMLEl(sourceItem)) {
                sourceItemName.textContent = item.name;
                sourceItem.setAttribute('data-source-id', item.id !== null ? item.id : '');
                fragment.append(sourceClone);
            }
        });

        const sources: Element | null = document.querySelector('.sources');
        if (isHTMLEl(sources)) {
            sources.append(fragment);
        }
    }
}

export default Sources;
