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
