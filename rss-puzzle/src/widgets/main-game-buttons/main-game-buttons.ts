import { wrapTag } from 'src/shared/components/tags';
import { AutoCompleteButton } from 'src/shared/ui/auto-button';
import { CheckButton } from 'src/shared/ui/check-button';
import { ContinueButton } from 'src/shared/ui/continue-button';

import './main-game-buttons.scss';

const autoCompleteBtn = AutoCompleteButton();
const checkBtn = CheckButton();
const continueBtn = ContinueButton();

export const ButtonsBlock = wrapTag('div', 'game-page__buttons', autoCompleteBtn, checkBtn, continueBtn);
