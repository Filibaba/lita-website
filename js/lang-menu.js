// The language menu is a <details>, so it already opens, closes and takes focus on
// its own. This adds only the two things a menu needs that <details> does not do:
// it closes when you click away from it, and it closes on Escape.
(function () {
  var menu = document.querySelector('.nav-lang');
  if (!menu) return;

  document.addEventListener('click', function (event) {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape' || !menu.open) return;
    menu.open = false;
    var summary = menu.querySelector('summary');
    if (summary) summary.focus();
  });
}());

// Links to the recipes on recipe.plantry.app, on an iPhone or iPad. A device with the app keeps
// the app's link file from when the app was installed or last updated, and the one from before
// the recipe pages claims every address there but /api/*: a tap would open the app, which has
// nothing to show for a recipe page. So on those devices the links go by way of /api/go, which
// stays in Safari and sends the browser on to the page. Everyone else, search engines included,
// gets the links as written.
(function () {
  var apple = /iPhone|iPad|iPod/.test(navigator.userAgent)
    || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (!apple) return;
  var site = 'https://recipe.plantry.app';
  document.querySelectorAll('a[href^="' + site + '/"]').forEach(function (link) {
    var to = link.getAttribute('href').slice(site.length);
    if (to.indexOf('/api/') !== 0) link.setAttribute('href', site + '/api/go?to=' + encodeURIComponent(to));
  });
}());
