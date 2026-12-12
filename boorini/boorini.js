const screenLink = document.querySelector('.screenshot');
const image = screenLink.querySelector('img');
const zoom = document.querySelector('.zoom');
const platform = new URLSearchParams(location.search).get('platform');
if (platform === 'android' || (platform !== 'ios' && /Android/i.test(navigator.userAgent))) {
  screenLink.href = image.src = 'android.webp';
  image.height = 2105;
  screenLink.querySelector('b').textContent = 'Android';
}
if (zoom.showModal) {
  screenLink.onclick = event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    zoom.querySelector('img').src = image.src;
    zoom.showModal();
  };
  zoom.onclick = () => zoom.close();
}
