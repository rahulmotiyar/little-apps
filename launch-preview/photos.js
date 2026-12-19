(function () {
  'use strict';

  var photos = Array.prototype.slice.call(document.querySelectorAll('.photo'));
  if (!photos.length) { return; }

  function frame(photo) {
    var image = photo.querySelector('.photo-base');
    var width = Number(image.getAttribute('width'));
    var height = Number(image.getAttribute('height'));
    var bounds = photo.getBoundingClientRect();
    if (!bounds.width || !bounds.height) { return; }
    var style = window.getComputedStyle(photo);
    var zoom = parseFloat(style.getPropertyValue('--photo-zoom')) || 1;
    var scale = Math.max(bounds.width / width, bounds.height / height) * zoom;
    var x = parseFloat(style.getPropertyValue('--photo-x')) / 100;
    var y = parseFloat(style.getPropertyValue('--photo-y')) / 100;

    photo.style.setProperty('--art-width', width + 'px');
    photo.style.setProperty('--art-height', height + 'px');
    photo.style.setProperty('--photo-scale', scale);
    photo.style.setProperty('--art-x', (bounds.width - width * scale) * x + 'px');
    photo.style.setProperty('--art-y', (bounds.height - height * scale) * y + 'px');
    photo.setAttribute('data-framed', '');
  }

  function frameAll() { photos.forEach(frame); }

  frameAll();
  if (typeof ResizeObserver === 'function') {
    var observer = new ResizeObserver(function (entries) {
      entries.forEach(function (entry) { frame(entry.target); });
    });
    photos.forEach(function (photo) { observer.observe(photo); });
  } else {
    window.addEventListener('resize', frameAll);
    photos.forEach(function (photo) {
      var disclosure = photo.closest('details');
      if (disclosure) {
        disclosure.addEventListener('toggle', function () { frame(photo); });
      }
    });
  }
}());
