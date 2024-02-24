import { ISource, ISources } from '../../../types/interfaces';
import { isHTMLEl, isHTMLTemplateEl } from '../../helpers/functions';
import './sources.css';

class Sources implements ISources {
    public draw(data: Readonly<ISource[]>): void {
        const fragment = document.createDocumentFragment();
        const sourceItemTemp = document.querySelector('#sourceItemTemp');

        if (!isHTMLTemplateEl(sourceItemTemp)) {
            throw new Error('Expected HTMLTemplateElement');
        }

        data.forEach((item: ISource) => {
            const sourceClone = sourceItemTemp.content.cloneNode(true);

            if (!(sourceClone instanceof DocumentFragment)) {
                throw new Error('Expected HTMLElement');
            }

            const sourceItemName = sourceClone.querySelector('.source__item-name');
            const sourceItem = sourceClone.querySelector('.source__item');

            if (isHTMLEl(sourceItemName) && isHTMLEl(sourceItem)) {
                sourceItemName.textContent = item.name;
                sourceItem.setAttribute('data-source-id', item.id !== null ? item.id : '');
                fragment.append(sourceClone);
            }
        });

        const sources = document.querySelector('.sources');
        if (isHTMLEl(sources)) {
            sources.append(fragment);
        }
    }
}

export default Sources;
