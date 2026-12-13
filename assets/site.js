// Distro tabs (falls back to every distro listed when scripts are off) and copy buttons.
document.documentElement.classList.add('js');
document.querySelectorAll('[data-tabs]').forEach(function (box) {
  var panes = box.querySelectorAll('.distro');
  if (panes.length < 2) return;
  var bar = document.createElement('div');
  bar.className = 'tabs'; bar.setAttribute('role', 'tablist');
  var saved = localStorage.getItem('distro');
  function show(id) {
    panes.forEach(function (p) { p.hidden = p.dataset.distro !== id; });
    bar.querySelectorAll('button').forEach(function (b) {
      b.setAttribute('aria-selected', b.dataset.distro === id ? 'true' : 'false');
    });
  }
  panes.forEach(function (p) {
    var b = document.createElement('button');
    b.type = 'button'; b.setAttribute('role', 'tab');
    b.dataset.distro = p.dataset.distro; b.textContent = p.dataset.label;
    b.addEventListener('click', function () { localStorage.setItem('distro', p.dataset.distro); show(p.dataset.distro); });
    bar.appendChild(b);
    var h = p.querySelector('h3'); if (h) h.remove();
  });
  box.insertBefore(bar, box.firstChild);
  var ids = Array.prototype.map.call(panes, function (p) { return p.dataset.distro; });
  show(ids.indexOf(saved) >= 0 ? saved : ids[0]);
});
// Lightbox for screenshots: close with the button, Esc, or a click outside the picture.
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('.hero-shot a, .gallery a'));
  if (!links.length) return;
  var box = document.createElement('div');
  box.className = 'lightbox'; box.hidden = true;
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
  box.innerHTML = '<button class="lb-close" type="button" aria-label="Close">×</button><img alt=""><div class="lb-cap"></div>';
  document.body.appendChild(box);
  var img = box.querySelector('img'), cap = box.querySelector('.lb-cap'), btn = box.querySelector('.lb-close');
  var i = 0, last = null;
  function show(n) {
    i = (n + links.length) % links.length;
    var a = links[i], t = a.querySelector('img'), f = a.closest('figure');
    img.src = a.href; img.alt = t ? t.alt : '';
    var c = f && f.querySelector('figcaption');
    cap.textContent = (c ? c.textContent : '') + (links.length > 1 ? '  (' + (i + 1) + ' of ' + links.length + ')' : '');
  }
  function open(n) { last = document.activeElement; show(n); box.hidden = false; document.body.style.overflow = 'hidden'; btn.focus(); }
  function close() { box.hidden = true; img.src = ''; document.body.style.overflow = ''; if (last) last.focus(); }
  links.forEach(function (a, n) { a.addEventListener('click', function (e) { e.preventDefault(); open(n); }); });
  btn.addEventListener('click', close);
  box.addEventListener('click', function (e) { if (e.target !== img) close(); });
  document.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') show(i + 1);
    else if (e.key === 'ArrowLeft') show(i - 1);
  });
})();
document.querySelectorAll('pre').forEach(function (pre) {
  if (!navigator.clipboard) return;
  var b = document.createElement('button');
  b.className = 'copy'; b.type = 'button'; b.textContent = 'Copy';
  b.addEventListener('click', function () {
    navigator.clipboard.writeText(pre.innerText).then(function () {
      b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy'; }, 1500);
    });
  });
  pre.parentNode.classList.add('code');
  pre.parentNode.insertBefore(b, pre);
});
