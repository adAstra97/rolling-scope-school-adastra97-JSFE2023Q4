import { resetTogglePronounceHint } from 'src/features/handle-toggle-pronounce/handle-toggle-pronounce';
import { resetTranslationHint } from 'src/features/handle-translation/handle-translation';
import { resetBackgroundHint } from 'src/features/hangle-background/handle-background';

export const resetHints = () => {
  resetTranslationHint();
  resetTogglePronounceHint();
  resetBackgroundHint();
};
