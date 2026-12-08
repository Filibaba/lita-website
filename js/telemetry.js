// TelemetryDeck page views, only from the live site (LIVE_HOSTS).
// Anywhere else (localhost, previews) nothing is sent, unless the test flag is on: open any page
// with ?telemetrydeck-test=on, and ?telemetrydeck-test=off to clear it. The flag stays in this
// browser and marks every page view as test data, on the live site too.
// Same logic as recipe-share/assets/telemetry.js in the services repo, which takes the app ID and
// hosts from its tag instead. Bump ?v= in the pages' tags after editing.
(function () {
  var APP_ID = '23ACFD6C-6602-4F31-94D0-6004F4169244';
  var LIVE_HOSTS = ['plantry.app', 'www.plantry.app'];
  var KEY = 'telemetrydeck-test';
  var test = false;
  try {
    var params = new URLSearchParams(location.search);
    var asked = params.get(KEY);
    if (asked === 'on') localStorage.setItem(KEY, 'on');
    if (asked === 'off') localStorage.removeItem(KEY);
    if (asked !== null) {
      // Drop the flag from the address, so a link copied while testing doesn't pass it on.
      params.delete(KEY);
      var query = params.toString();
      history.replaceState(history.state, '', location.pathname + (query ? '?' + query : '') + location.hash);
    }
    test = localStorage.getItem(KEY) === 'on';
  } catch (_) {}
  if (LIVE_HOSTS.indexOf(location.hostname) === -1 && !test) return;
  var sdk = document.createElement('script');
  sdk.async = true;
  sdk.src = 'https://cdn.telemetrydeck.com/websdk/telemetrydeck.min.js';
  sdk.dataset.appId = APP_ID;
  if (test) sdk.dataset.isTestMode = 'true';
  document.head.appendChild(sdk);
})();
