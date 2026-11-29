// 1. Click-to-load videos.
// Each ".video" box holds a thumbnail <img> (or a grey placeholder).
// When a video ID is set, we add a play button; the real player loads only on click.
document.querySelectorAll('.video').forEach(function (box) {
  var platform = box.dataset.platform;
  var id = box.dataset.videoId;
  if (!platform || !id) return; // no video yet: leave the grey placeholder alone

  var button = document.createElement('button');
  button.type = 'button';
  button.className = 'play';
  button.setAttribute('aria-label', 'Play video: ' + (box.dataset.title || 'video'));
  box.appendChild(button);

  button.addEventListener('click', function () {
    var src;
    if (platform === 'vimeo') {
      src = 'https://player.vimeo.com/video/' + encodeURIComponent(id) + '?autoplay=1';
    } else {
      src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1';
    }
    var iframe = document.createElement('iframe');
    iframe.src = src;
    iframe.title = box.dataset.title || 'Video';
    iframe.allow = 'autoplay; fullscreen; picture-in-picture';
    iframe.allowFullscreen = true;
    box.innerHTML = '';
    box.appendChild(iframe);
  });
});

// 2. "Copy email" button.
var copyButton = document.getElementById('copy-email');
var copyStatus = document.getElementById('copy-status');
if (copyButton) {
  copyButton.addEventListener('click', function () {
    var email = copyButton.dataset.email;
    function done(ok) {
      copyStatus.textContent = ok ? 'Copied!' : 'Could not copy. Please copy it by hand.';
      setTimeout(function () { copyStatus.textContent = ''; }, 2000);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(function () { done(true); }, function () { done(false); });
    } else {
      done(false);
    }
  });
}

// 3. Footer year.
var year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
