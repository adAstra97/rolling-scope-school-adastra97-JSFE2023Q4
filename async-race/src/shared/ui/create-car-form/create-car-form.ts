import { button, form, input } from 'src/shared/components/tags';
import './create-car-form.scss';

export const CreateCarForm = () => {
  const createForm = form({ className: 'create-form' });
  const nameInput = input({ type: 'text', name: 'name', placeholder: 'Enter model', value: '', autocomplete: 'on' });
  const colorInput = input({ type: 'color', name: 'color', value: '#OOOOOO' });
  const createButton = button({ type: 'button', text: 'Create' });

  createForm.appendChildren([nameInput, colorInput, createButton]);
  return createForm;
};
