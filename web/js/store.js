/* On a phone the web page offers the app from the store. */

/* Empty until the app is published: without a link nothing shows. */
const STORES = {
  ios: '' /* https://apps.apple.com/app/id6855503090 */,
  android: '' /* https://play.google.com/store/apps/details?id=at.stefl.funkelei */,
};

const phone = isIos ? 'ios' : /Android/.test(navigator.userAgent) ? 'android' : '';

/* in the menu until someone closes it, on the parents' page always */
function renderStore() {
  const texts = t(),
    start = game.view === 'who' || (game.view === 'menu' && isMenuHome()),
    closed = !!loadJson('dinoStore', {}).closed;
  const link = !isInstalled() && STORES[phone];
  $('store').hidden = !link || !(game.view === 'parents' || (start && !closed));
  if (!link) return;
  $('storeT').textContent = texts.storeT;
  $('storeP').textContent = texts.storeP;
  $('storeGo').textContent = texts.storeGo[phone];
  $('storeGo').href = link;
  $('storeNo').textContent = texts.storeNo;
  $('storeNo').hidden = !start;
}

$('storeNo').onclick = () => {
  storeJson('dinoStore', { closed: true });
  renderStore();
};
