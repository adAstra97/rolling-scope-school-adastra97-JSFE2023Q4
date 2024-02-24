import { ISource } from '../../../types/interfaces';
import { isHTMLEl, isHTMLTemplateEl } from '../../helpers/functions';
import './alphIndex.css';

class AlphIndex {
    public draw(data: Readonly<ISource[]>, renderFc: (data: readonly ISource[]) => void): void {
        const alphIndex = [...new Set(data.map((item) => item.name[0]))];
        const fragment = document.createDocumentFragment();
        const alphIndexItemTemp = document.querySelector('#alphIndexItemTemp');

        if (!isHTMLTemplateEl(alphIndexItemTemp)) {
            throw new Error('Expected HTMLTemplateElement');
        }

        alphIndex.forEach((item: string) => {
            const alphaIndexClone = alphIndexItemTemp.content.cloneNode(true);

            if (!(alphaIndexClone instanceof DocumentFragment)) {
                throw new Error('Expected HTMLElement');
            }

            const alphaIndexBtn = alphaIndexClone.querySelector('.alphabetical-index__btn');
            if (isHTMLEl(alphaIndexBtn)) {
                alphaIndexBtn.textContent = item;
                fragment.append(alphaIndexBtn);
            }
        });

        const alphIndexEl = document.querySelector('.alphabetical-index');
        if (isHTMLEl(alphIndexEl)) {
            alphIndexEl.append(fragment);

            alphIndexEl.addEventListener('click', (e) => {
                if (isHTMLEl(e.target) && e.target.closest('button')) {
                    const letter = e.target.closest('button')?.textContent;
                    const sources = document.querySelector('.sources');

                    if (!isHTMLEl(sources)) throw new Error('Error');
                    sources.innerHTML = '';

                    const values = data.filter((item) => item.name[0].toLowerCase() === letter?.toLowerCase());

                    renderFc(values);
                }
            });
        }
    }
}

export default AlphIndex;
