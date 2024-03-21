import { button, form, input } from 'src/shared/components/tags';
import './edit-car-form.scss';

export const EditCarForm = () => {
  const createForm = form({});
  const nameInput = input({ type: 'text', name: 'name', placeholder: 'Enter model', value: '', disabled: true });
  const colorInput = input({ type: 'color', name: 'color', value: '#OOOOOO', disabled: true });
  const editButton = button({ type: 'button', text: 'Update', disabled: true });

  createForm.appendChildren([nameInput, colorInput, editButton]);
  return createForm;
};
