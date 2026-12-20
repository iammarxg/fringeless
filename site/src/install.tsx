import { safari } from './live';

const REPO = 'https://github.com/iammarxg/fringeless';
export const LATEST = `${REPO}/releases/latest`;
const STORES = {
  chrome: 'https://chromewebstore.google.com/detail/fringeless-clearer-text-f/fbljgalhmgmflgabfnfnhdfkjeninbcj',
  firefox: 'https://addons.mozilla.org/firefox/addon/fringeless-text-for-oled/',
};

const NAMES = { chrome: 'Chrome', edge: 'Edge', brave: 'Brave', opera: 'Opera', vivaldi: 'Vivaldi', firefox: 'Firefox' };
type Id = keyof typeof NAMES;

export function detect(): Id {
  const u = navigator.userAgent;
  if (/Firefox\//.test(u)) return 'firefox';
  if (/Edg\//.test(u)) return 'edge';
  if (/OPR\//.test(u)) return 'opera';
  if (/Vivaldi/.test(u)) return 'vivaldi';
  if ('brave' in navigator) return 'brave';
  return 'chrome';
}
export const phone = /Android|iPhone|iPad|Mobile/.test(navigator.userAgent);
export const nameOf = (id: Id) => NAMES[id];
/** Every Chromium browser installs from the Chrome Web Store. */
export const linkFor = (id: Id) => STORES[id === 'firefox' ? 'firefox' : 'chrome'];

export function Install() {
  const me = detect(), ff = me === 'firefox';
  return <section class="sect tint" id="install"><div class="wrap">
    <div class="head"><h2>Install</h2><p>Free from your browser’s store, on Windows, macOS and Linux. Updates install on their own.{phone ? ' Phones are not supported; open this page on a computer.' : ''}{safari ? ' Safari is not supported.' : ''}</p></div>
    <div class="stores">
      <div><h3>Chrome, Edge, Brave, Opera, Vivaldi and other Chromium browsers</h3><a class={`btn big${ff ? '' : ' primary'}`} href={STORES.chrome}>Chrome Web Store</a><p class="small muted">Version 131 or newer. Edge may first ask you to allow extensions from other stores.</p></div>
      <div><h3>Firefox</h3><a class={`btn big${ff ? ' primary' : ''}`} href={STORES.firefox}>Firefox Add-ons</a><p class="small muted">Version 142 or newer.</p></div>
    </div>
  </div></section>;
}
