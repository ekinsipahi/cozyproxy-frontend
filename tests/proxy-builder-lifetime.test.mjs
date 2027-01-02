// The live endpoint preview on the proxy page asks the server on every change.
// While the sticky lifetime is being typed the box holds half-typed values
// (empty, 0, 500…); each used to be sent and answered "bad request". This
// checks that only a whole number of minutes from 1 to 120 is ever sent.
// Same harness idea as proxy-builder.test.mjs: the page's <script setup> is run
// with stand-ins for the Nuxt helpers and a recording API.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(process.cwd() + '/package.json');
const vue = require('vue');
const ts = require('typescript');
const { parse } = require('@vue/compiler-sfc');
const { descriptor } = parse(fs.readFileSync('app/pages/dashboard/proxy/[id].vue', 'utf8'));
// The snippet runs as a plain function, where import.meta does not exist.
const source = descriptor.scriptSetup.content.replace(/^import .*$/gm, '').replaceAll('import.meta.client', 'true');
const js = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext } }).outputText;
const flush = async () => { for (let i = 0; i < 8; i++) { await vue.nextTick(); await Promise.resolve(); } };

const settings = { country: 'TR', region: '', city: '', session_mode: 'sticky', session_lifetime: 15, protocol: 'http', list_protocol: 'http', count: 20, format: 2 };
const account = vue.ref({ id: 'line-1', name: 'Turkey', proxy_type: 'residential', geo_style: 'suffix', username: 'user', password: 'pw', host: 'proxy.example', port: 8989, socks_port: 1080, builder_settings: settings });
const posts = [], mounts = [], storage = new Map();
const api = {
  get: async url => (url.startsWith('regions') ? { regions: [] } : url.startsWith('cities') ? { cities: [] } : {}),
  post: async (url, body) => { posts.push({ url, body }); return { proxies: ['user-session-x:pw@proxy.example:8989'] }; },
  patch: async () => ({}),
};
const API = { proxies: { detail: () => 'detail', usage: () => 'usage', proxyList: () => 'proxy-list', test: () => 'test', listDetail: id => `list/${id}`, lists: 'lists', countries: 'countries', regions: 'regions', cities: 'cities' } };
const context = { ...vue, API, ALL_COUNTRIES: [], NOT_SOLD: new Set(), definePageMeta: () => {}, useI18n: () => ({ t: k => k }), useLocalePath: () => p => p, useRoute: () => ({ params: { id: 'line-1' }, query: {} }), useApi: () => api, useSeoMeta: () => {}, refreshNuxtData: async () => {}, useNuxtApp: () => ({ payload: { data: {} } }), onBeforeUnmount: () => {}, onMounted: fn => mounts.push(fn), localStorage: { getItem: k => storage.get(k), setItem: (k, v) => storage.set(k, v) }, useCachedData: key => ({ data: key.startsWith('acc-') ? account : vue.ref(key.startsWith('countries-') ? { countries: [] } : { days: [] }), status: vue.ref('success') }) };
const scope = vue.effectScope();
const state = scope.run(() => new Function(...Object.keys(context), js + '\nreturn {ttl,sessionMode,city,restoring};')(...Object.values(context)));
scope.run(() => mounts.forEach(fn => fn()));
await flush();

const previews = () => posts.filter(p => p.url === 'proxy-list');
assert.equal(state.restoring.value, false, 'the saved settings are restored before the checks start');
assert.equal(state.sessionMode.value, 'sticky');
assert.ok(previews().length >= 1, 'a sticky line asks for its endpoint once the saved settings are in');
assert.equal(previews().at(-1).body.session_lifetime, 15);

// Typing a new lifetime: the box is emptied, then filled digit by digit.
let before = previews().length;
state.ttl.value = '';            // what v-model.number hands over for an empty box
await flush();
// An empty box means "no value", and that is what goes out. It stays empty: taken for a 1, "45" became "145" and then 120.
assert.equal(state.ttl.value, '', 'the emptied box was filled while somebody was typing');
for (const p of previews().slice(before)) {
  assert.equal(p.body.session_lifetime, null, `a half-typed lifetime was sent: ${JSON.stringify(p.body.session_lifetime)}`);
}

state.ttl.value = 45;
await flush();
assert.equal(state.ttl.value, 45);
assert.equal(previews().at(-1).body.session_lifetime, 45);

before = previews().length;
state.ttl.value = 500;           // out of range until the clamp brings it to 120
await flush();
assert.equal(state.ttl.value, 120);
for (const p of previews().slice(before)) {
  assert.ok(p.body.session_lifetime >= 1 && p.body.session_lifetime <= 120,
    `an out-of-range lifetime was sent: ${p.body.session_lifetime}`);
}
assert.equal(previews().at(-1).body.session_lifetime, 120);

before = previews().length;
state.ttl.value = 2.5;           // not a whole number of minutes: nothing is sent for it
await flush();
assert.equal(previews().length, before, 'a fractional lifetime must not be sent');

before = previews().length;
state.ttl.value = 30;
await flush();
assert.equal(previews().length, before + 1);
assert.equal(previews().at(-1).body.session_lifetime, 30);

// Outside sticky mode the lifetime is not used: a stray value is left out, not sent.
state.sessionMode.value = 'rotating';
state.city.value = 'istanbul';   // a selected city still needs a generated endpoint
state.ttl.value = '';
await flush();
const last = previews().at(-1).body;
assert.equal(last.session_mode, 'rotating');
assert.ok(last.session_lifetime === null || (last.session_lifetime >= 1 && last.session_lifetime <= 120),
  `rotating mode sent a bad lifetime: ${JSON.stringify(last.session_lifetime)}`);

// Every preview request ever made in this run carried a lifetime the server accepts.
for (const p of previews()) {
  const v = p.body.session_lifetime;
  assert.ok(v === null || (Number.isInteger(v) && v >= 1 && v <= 120), `bad lifetime sent: ${JSON.stringify(v)}`);
}
scope.stop();
console.log(`PASS: the live preview never sends a half-typed lifetime (${previews().length} preview requests checked)`);
