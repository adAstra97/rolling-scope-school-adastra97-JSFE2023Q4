import { wrapTag } from 'src/shared/components/tags';
import { AudioButton } from 'src/shared/ui/audio-button';
import { BackgroundButton } from 'src/shared/ui/background-button';
import { TogglePronounceBtn } from 'src/shared/ui/toggle-pronounce-button';
import { TranslateButton } from 'src/shared/ui/translate-button';
import './hints.scss';

const translateBtn = TranslateButton();
const pronounceBtn = AudioButton();
const togglePronounceBtn = TogglePronounceBtn();
const backgroundBtn = BackgroundButton();

export const HintsBlock = wrapTag(
  'div',
  'game-page__hints',
  translateBtn,
  togglePronounceBtn,
  pronounceBtn,
  backgroundBtn,
);
