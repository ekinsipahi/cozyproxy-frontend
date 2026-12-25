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

async function setup({ edit = false, local = false, fail = false } = {}) {
  const settings = { country: 'TR', region: 'Istanbul', city: 'istanbul', session_mode: 'rotating', session_lifetime: 15, protocol: 'socks5', list_protocol: 'http', count: 20, format: 2 };
  const account = vue.ref({ id: 'line-1', name: 'Turkey', proxy_type: 'mobile', geo_style: 'suffix', username: 'user', password: 'pw', host: 'proxy.example', port: 8989, socks_port: 1080, builder_settings: local ? {} : settings });
  const calls = [], mounts = [], storage = new Map(local ? [['pal-builder:line-1', JSON.stringify(settings)]] : []);
  let resolveCities;
  const api = {
    get: async url => {
      if (fail) throw new Error('offline');
      if (url === 'list/saved-1') return { id: 'saved-1', proxy_account: 'line-1', name: 'Istanbul list', folder: 'Turkey', ...settings, protocol: 'http', fmt: 3, proxies_list: ['original-connection'] };
      if (url.startsWith('regions')) return { regions: ['Istanbul'] };
      if (url.startsWith('cities')) return await new Promise(resolve => { resolveCities = resolve; });
      return {};
    },
    post: async (url, body) => ({ proxies: [`user-country-${body.country}-city-${body.city}:pw@proxy.example:8989`] }),
    patch: async (url, body) => {
      calls.push({ url, body });
      if (url === 'detail') return { ...account.value, ...body };
      return { proxies_list: ['original-connection'] };
    },
  };
  const API = { proxies: { detail: () => 'detail', usage: () => 'usage', proxyList: () => 'proxy-list', test: () => 'test', listDetail: id => `list/${id}`, lists: 'lists', countries: 'countries', regions: 'regions', cities: 'cities' } };
  const context = { ...vue, API, ALL_COUNTRIES: [], NOT_SOLD: new Set(), definePageMeta: () => {}, useI18n: () => ({ t: k => k }), useLocalePath: () => p => p, useRoute: () => ({ params: { id: 'line-1' }, query: edit ? { list: 'saved-1' } : {} }), useApi: () => api, useSeoMeta: () => {}, refreshNuxtData: async () => {}, useNuxtApp: () => ({ payload: { data: {} } }), onBeforeUnmount: () => {}, onMounted: fn => mounts.push(fn), localStorage: { getItem: k => storage.get(k), setItem: (k, v) => storage.set(k, v) }, useCachedData: key => ({ data: key.startsWith('acc-') ? account : vue.ref(key.startsWith('countries-') ? { countries: [] } : { days: [] }), status: vue.ref('success') }) };
  const scope = vue.effectScope();
  const state = scope.run(() => new Function(...Object.keys(context), js + '\nreturn {country,region,city,cities,restoring,editorLoading,configName,configLoadError,saveConfiguration,configSaved,proto,listProtocol,listCount,listFormat};')(...Object.values(context)));
  scope.run(() => mounts.forEach(fn => fn()));
  await flush();
  return { state, account, calls, storage, resolveCities: value => resolveCities(value), stop: () => scope.stop() };
}

for (const local of [false, true]) {
  const app = await setup({ local });
  assert.equal(app.state.city.value, 'istanbul', 'Restoration must not erase the saved city while loading locations');
  app.resolveCities({ cities: ['istanbul'], city_options: [{ code: 'istanbul', name: 'Istanbul' }] });
  await flush();
  assert.equal(app.state.restoring.value, false);
  assert.equal(app.state.city.value, 'istanbul');
  assert.equal(app.state.region.value, 'Istanbul');
  assert.equal(app.state.proto.value, 'socks5');
  app.state.configName.value = 'Renamed';
  await app.state.saveConfiguration(); await flush();
  assert.equal(app.calls[0].body.builder_settings.city, 'istanbul');
  assert.equal(app.calls[0].body.name, 'Renamed');
  assert.equal(app.state.configSaved.value, true);
  app.account.value = { ...app.account.value }; await flush();
  assert.equal(app.state.city.value, 'istanbul', 'Background refresh must not clear the saved selection');
  app.state.country.value = 'US'; await flush();
  assert.equal(app.state.city.value, '', 'Changing country clears the old city');
  const draft = JSON.parse(app.storage.get('pal-builder:line-1'));
  assert.equal(draft.city, '');
  app.resolveCities({ cities: ['los_altos'] }); await flush();
  app.stop();
}
const edit = await setup({ edit: true });
edit.resolveCities({ cities: ['istanbul'] }); await flush();
assert.equal(edit.state.configName.value, 'Istanbul list');
assert.equal(edit.state.listCount.value, 20);
assert.equal(edit.state.listFormat.value, 3);
edit.state.configName.value = 'Renamed city list';
await edit.state.saveConfiguration();
assert.equal(edit.calls[0].url, 'list/saved-1');
assert.equal(edit.calls[0].body.city, 'istanbul');
assert.equal(edit.calls[0].body.name, 'Renamed city list');
edit.stop();
const failed = await setup({ fail: true });
assert.ok(failed.state.configLoadError.value);
await failed.state.saveConfiguration();
assert.equal(failed.calls.length, 0, 'A failed restore must never overwrite saved settings');
failed.stop();
console.log('PASS: saved city restoration, local migration, background refresh, rename, list editing, and failed-load protection');
