/**
 * How a proxy is set on each device, in the words the device itself uses. Shown on
 * /proxy-settings. Checked on 25 December 2026 against the makers' own pages:
 *
 *  - Windows 11 and 10: support.microsoft.com, "Use a proxy server in Windows" (applies to both
 *    versions; the VPN note is there too). It says nothing about a login: the browser asks.
 *  - Mac: support.apple.com/guide/mac-help/mchlp2591, "Change proxy settings on Mac" (macOS 27).
 *  - Safari: support.apple.com/guide/safari/ibrw1053, "Set up a proxy server".
 *  - iPhone: support.apple.com/guide/iphone/iphw5gjwl8k2, "Manage Wi-Fi settings" (iOS 27) names
 *    "HTTP Proxy" among the settings of a network. The words Manual, Server, Port and
 *    Authentication are from answers in Apple's support community.
 *  - Android: support.google.com/pixelphone/answer/9655181 (Pixel), and Android's own texts
 *    (AOSP, wifi_proxy strings): "The HTTP proxy is used by the browser but may not be used by
 *    the other apps." Other makers name the menus differently.
 *  - Chrome and Edge: both follow the computer; chromium.org, net/docs/proxy.md: Chrome cannot
 *    log in to a SOCKS5 proxy and does not read a login stored in the computer's settings.
 *    Menu paths: Chrome Settings > System, Edge Settings > System and performance.
 *  - Firefox: Mozilla's source texts for release 162 (browser/locales/en-US/browser/preferences,
 *    modules/libpref: network.proxy.type is 5, "use system proxy settings", unless changed).
 *    Older versions have the same window under General > Network Settings, so the guide goes
 *    through the search box, which finds it in both.
 *  - Chromebook: support.google.com/chromebook/answer/1085581: "proxies that need to be
 *    authenticated don't work with Chromebooks".
 *
 * `steps`, `tip` and `off` may hold <b> for the words on the screen, nothing else.
 */
export interface DeviceGuide {
  /** the anchor on the page */
  id: string
  /** the jump link */
  name: string
  h3: string
  intro: string
  steps: string[]
  tip: string
  /** how it is switched off again: the whole path, because many come for this alone */
  off: string
}

export const DEVICE_GUIDES: DeviceGuide[] = [
  {
    id: 'windows', name: 'Windows',
    h3: 'Windows proxy settings (Windows 11 and 10)',
    intro: 'A proxy for Windows is set in one place, and Chrome, Edge and many other programs follow it. A proxy server for Windows 10 goes into the same page.',
    steps: [
      'Open <b>Settings</b>, then <b>Network &amp; internet</b>, then <b>Proxy</b>.',
      'Under <b>Manual proxy setup</b>, next to <b>Use a proxy server</b>, choose <b>Set up</b>.',
      'Turn on <b>Use a proxy server</b>, fill in <b>Proxy IP address</b> and <b>Port</b>, and press <b>Save</b>.',
      'Open any page. The browser asks for the username and the password.',
    ],
    tip: 'It counts on Wi-Fi and on cable. It is no proxy for PC games, which open connections of their own, and a VPN connection has proxy settings of its own. If your Windows 10 proxy settings show no <b>Set up</b> button, the boxes are on the page itself.',
    off: '<b>Settings</b>, <b>Network &amp; internet</b>, <b>Proxy</b>. Open <b>Use a proxy server</b>, turn it off and press <b>Save</b>.',
  },
  {
    id: 'mac', name: 'Mac',
    h3: 'Mac proxy settings',
    intro: 'A proxy for Mac belongs to one connection: your Wi-Fi, or your cable. The Mac has a place for the login, so you type everything in once.',
    steps: [
      'Open the <b>Apple menu</b>, then <b>System Settings</b>, then <b>Network</b>. Choose your connection and press <b>Details</b>.',
      'Choose <b>Proxies</b>. You may have to scroll down for it.',
      'Turn on <b>Web proxy (HTTP)</b> and <b>Secure web proxy (HTTPS)</b>. Type the same address and port into both.',
      'In both, turn on <b>Proxy server requires password</b> and add your username and password. Confirm with <b>OK</b>.',
    ],
    tip: 'Safari uses all of it. Chrome takes the address from here and asks for the username and password itself, each time you start it.',
    off: '<b>System Settings</b>, <b>Network</b>, your connection, <b>Details</b>, <b>Proxies</b>. Turn both proxies off and confirm with <b>OK</b>.',
  },
  {
    id: 'chrome', name: 'Chrome',
    h3: 'Chrome proxy settings',
    intro: 'Looking for proxy settings? Chrome has none of its own: it has a button that opens the page of your computer. If you already know how to use a proxy, Chrome needs no second setup.',
    steps: [
      'In Chrome on a computer, open the <b>three dots</b> and then <b>Settings</b>.',
      'Type <b>proxy</b> into the search box, or open <b>System</b>.',
      'Choose <b>Open your computer’s proxy settings</b>. You are now on the Windows or the Mac page: fill it in as described there.',
      'Open any page. Chrome asks for the username and the password.',
    ],
    tip: 'A proxy for Chrome alone cannot be set this way, because Chrome always follows the computer. If only one browser should use the proxy, take Firefox. With SOCKS5 Chrome has no way to log in, so choose HTTP in your dashboard.',
    off: '<b>Settings</b>, <b>System</b>, <b>Open your computer’s proxy settings</b>. You land on the Windows or the Mac page: turn it off there.',
  },
  {
    id: 'edge', name: 'Edge',
    h3: 'Microsoft Edge proxy settings',
    intro: 'Edge works like Chrome: it follows the computer and only opens the right page for you.',
    steps: [
      'In Edge, open the <b>three dots</b>, then <b>Settings</b>, then <b>System and performance</b>.',
      'Choose <b>Open your computer’s proxy settings</b>.',
      'Fill in the Windows page as described above. On the first page you open, Edge asks for the username and the password.',
    ],
    tip: 'Windows, Edge and Chrome share one setting. Change it in one place and it is changed for all three.',
    off: '<b>Settings</b>, <b>System and performance</b>, <b>Open your computer’s proxy settings</b>. From there it goes on as under Windows.',
  },
  {
    id: 'firefox', name: 'Firefox',
    h3: 'Firefox proxy settings',
    intro: 'In its proxy settings, Firefox follows the computer until you tell it otherwise. That makes it the browser for everybody who wants the proxy in one window and their own address in all the others.',
    steps: [
      'In Firefox, open the <b>menu</b> and then <b>Settings</b>. Type <b>proxy</b> into the search box and open the proxy window it finds.',
      'Choose <b>Manual proxy configuration</b>.',
      'Type the address into <b>HTTP Proxy</b> and the number into <b>Port</b>. Tick the box <b>Also use this proxy for HTTPS</b>, then press <b>OK</b>.',
      'Open any page. Firefox asks for the username and the password.',
    ],
    tip: 'Now Firefox uses the proxy and nothing else on your computer does.',
    off: '<b>Settings</b>, then type <b>proxy</b> into the search box. In the window it finds, choose <b>No proxy</b> or <b>Use system proxy settings</b>.',
  },
  {
    id: 'safari', name: 'Safari',
    h3: 'Safari proxy settings',
    intro: 'For proxy settings, Safari sends you on to the Mac. The browser has a shortcut and nothing more.',
    steps: [
      'With Safari open, choose <b>Safari</b> in the menu bar, then <b>Settings</b>, then <b>Advanced</b>.',
      'Next to <b>Proxies</b>, press <b>Change Settings</b>.',
      'The network page of the Mac opens. Fill it in as described under Mac.',
    ],
    tip: 'Safari on an iPhone follows the Wi-Fi setting of the phone.',
    off: '<b>Settings</b>, <b>Advanced</b>, and <b>Change Settings</b> next to <b>Proxies</b>. From there it goes on as under Mac.',
  },
  {
    id: 'iphone', name: 'iPhone',
    h3: 'iPhone proxy settings: how to set up proxy on iPhone and iPad',
    intro: 'There is no proxy for iPhone apps one by one: the setting belongs to a Wi-Fi network. How to use a proxy on iPhone therefore comes down to one page, once for each network.',
    steps: [
      'In <b>Settings</b>, open <b>Wi-Fi</b> and tap the small <b>i</b> next to your network.',
      'Scroll down to the <b>HTTP proxy</b>, tap <b>Configure Proxy</b> and choose <b>Manual</b>.',
      'Type the server and the port, turn on <b>Authentication</b>, and add your username and password.',
      'Tap <b>Save</b>.',
    ],
    tip: 'It counts in this Wi-Fi network only. On mobile data, and in every other network, your iPhone shows its own address again.',
    off: '<b>Settings</b>, <b>Wi-Fi</b>, the small <b>i</b> next to your network, <b>Configure Proxy</b>. Choose <b>Off</b> and tap <b>Save</b>.',
  },
  {
    id: 'android', name: 'Android',
    h3: 'Android proxy settings: set up proxy on Android',
    intro: 'For their proxy settings, Android phones have a corner of the Wi-Fi menu. The address is called hostname there. This is how to use a proxy on Android with nothing to install:',
    steps: [
      'Open <b>Settings</b>, then <b>Network &amp; internet</b>, then <b>Internet</b>, and tap your Wi-Fi network.',
      'Tap <b>Edit</b>, the pencil, and open <b>Advanced options</b>.',
      'Set <b>Proxy</b> to <b>Manual</b>. Type the <b>Proxy hostname</b> and the <b>Proxy port</b>, and tap <b>Save</b>.',
      'Open Chrome. It asks for the username and the password.',
    ],
    tip: 'These are the words of a Pixel; other makers use slightly different ones. Android itself warns that the browser uses this proxy and other apps may not. A proxy for Android as a whole, mobile data included, is something this page cannot do.',
    off: '<b>Settings</b>, <b>Network &amp; internet</b>, <b>Internet</b>, your network, the pencil, <b>Advanced options</b>. Set <b>Proxy</b> to <b>None</b>.',
  },
  {
    id: 'chromebook', name: 'Chromebook',
    h3: 'Chromebook proxy settings',
    intro: 'The page exists, but Google says that proxies with a username and a password do not work with Chromebooks. Ours needs both, so please do not buy it for one. If somebody gave you a proxy without a login, it goes here:',
    steps: [
      'Select the <b>time</b> at the bottom, then <b>Settings</b>, then <b>Network</b>.',
      'Choose your network, then its name, and open <b>Proxy</b>.',
      'Choose the manual connection type, type the address and the port, and save.',
    ],
    tip: 'On a Chromebook from a school or a company only the administrator can change this page.',
    off: '<b>Settings</b>, <b>Network</b>, your network, <b>Proxy</b>. Choose the direct connection.',
  },
]

/** Which of the guides fits the visitor's own device, '' when it cannot be told. Browser only. */
export function ownDevice(): string {
  const ua = navigator.userAgent
  if (/CrOS/.test(ua)) return 'chromebook'
  if (/Android/.test(ua)) return 'android'
  if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return 'iphone'
  if (/Windows/.test(ua)) return 'windows'
  if (/Macintosh/.test(ua)) return 'mac'
  return ''
}
