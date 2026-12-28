(function () {
  var loader = document.getElementById('page-loader');
  if (!loader) return;

  var removed = false;

  function removeLoader() {
    if (removed) return;
    removed = true;
    loader.classList.add('is-hidden');
    window.setTimeout(function () {
      if (loader.parentNode) loader.parentNode.removeChild(loader);
    }, 700);
  }

  window.addEventListener('load', function () {
    if (loader.contentWindow) {
      loader.contentWindow.postMessage({ type: 'portfolio:ready' }, window.location.origin);
    }
  });
  window.addEventListener('message', function (event) {
    if (event.origin !== window.location.origin ||
        event.source !== loader.contentWindow ||
        !event.data ||
        event.data.type !== 'portfolio:loader-complete') return;
    removeLoader();
  });
  window.setTimeout(removeLoader, 5000);
})();
