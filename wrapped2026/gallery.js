(function () {
  var dialog = document.querySelector('.wrapped-lightbox');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  var image = dialog.querySelector('img');
  var close = dialog.querySelector('.wrapped-lightbox-close');

  document.querySelectorAll('.wrapped-image-link').forEach(function (link) {
    link.addEventListener('click', function (event) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.src = link.href;
      image.alt = link.querySelector('img').alt;
      dialog.showModal();
      close.focus();
    });
  });

  close.addEventListener('click', function () {
    dialog.close();
  });

  dialog.addEventListener('click', function (event) {
    if (event.target === dialog) dialog.close();
  });
}());
