import {
  audioBlack,
  audioCross,
  audioEmpty,
  audioWin,
  soundsBtn,
} from './render-layout';

export const toggleSounds = () => {
  const isSoundMuted = localStorage.getItem('isSoundMuted-adAstra97') === 'true';

  if (!isSoundMuted) {
    soundsBtn.textContent = 'Sound: ON';
  } else {
    soundsBtn.textContent = 'Sound: OFF';
  }

  audioBlack.muted = isSoundMuted;
  audioCross.muted = isSoundMuted;
  audioEmpty.muted = isSoundMuted;
  audioWin.muted = isSoundMuted;

  const handleSounds = () => {
    audioBlack.muted = !audioBlack.muted;
    audioCross.muted = !audioCross.muted;
    audioEmpty.muted = !audioEmpty.muted;
    audioWin.muted = !audioWin.muted;

    localStorage.setItem('isSoundMuted-adAstra97', audioBlack.muted);

    if (audioBlack.muted === false) {
      soundsBtn.textContent = 'Sound: ON';
    } else {
      soundsBtn.textContent = 'Sound: OFF';
    }
  };

  soundsBtn.addEventListener('click', handleSounds);
};
