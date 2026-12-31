const video = document.getElementById('shop-video');
const toggle = document.getElementById('video-toggle');
function updateLabel() {
  toggle.textContent = video.paused ? 'Play video' : 'Pause video';
}
video.addEventListener('play', updateLabel);
video.addEventListener('pause', updateLabel);
video.addEventListener('error', () => { toggle.hidden = true; });
toggle.addEventListener('click', async () => {
  if (video.paused) {
    try { await video.play(); } catch { toggle.textContent = 'Video unavailable'; }
  } else {
    video.pause();
  }
});
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  video.autoplay = false;
  video.pause();
}
updateLabel();
