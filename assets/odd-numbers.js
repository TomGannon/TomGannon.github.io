const animation = document.querySelector('#odd-numbers-video');
const toggle = document.querySelector('.animation-toggle');

function updateControl() {
  const action = animation.paused ? (animation.currentTime ? 'Resume' : 'Play') : 'Pause';
  toggle.querySelector('span').textContent = action;
  toggle.classList.toggle('is-playing', !animation.paused);
  toggle.setAttribute('aria-label', action + ' animation');
  toggle.title = action + ' animation';
}

function playAnimation() {
  // Browsers can decline muted autoplay. In that case leave Play available.
  animation.play().catch(updateControl);
}

function showGifLink() {
  toggle.hidden = true;
  animation.controls = false;
  const link = animation.querySelector('a');
  if (link) animation.after(link);
}

if (animation.error || !animation.canPlayType('video/mp4')) {
  showGifLink();
} else {
  animation.addEventListener('error', showGifLink);
  animation.addEventListener('play', updateControl);
  animation.addEventListener('pause', updateControl);
  toggle.addEventListener('click', () => {
    if (animation.paused) playAnimation();
    else animation.pause();
  });
  // Keep native controls for people browsing without JavaScript.
  animation.controls = false;
  updateControl();
  toggle.hidden = false;
  playAnimation();
}
