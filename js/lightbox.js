// Click a screenshot to view it large; click anywhere (or press Esc) to close.
(function () {
  var box = document.createElement('div');
  box.className = 'lightbox';
  var img = document.createElement('img');
  box.appendChild(img);
  document.body.appendChild(box);
  function close() { box.classList.remove('open'); img.removeAttribute('src'); }
  document.querySelectorAll('.shots a').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      img.src = a.href;
      img.alt = a.querySelector('img').alt;
      box.classList.add('open');
    });
  });
  box.addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();
