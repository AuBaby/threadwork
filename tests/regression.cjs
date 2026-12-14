// Node 22+, no npm install. Run from the embed repository with
// node tests/regression.cjs [path/to/threadwork-157.js]
// CHROME_PATH can specify a local Chrome, Chromium or Edge executable.
'use strict';
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const {spawn} = require('node:child_process');

// The iframe uses the unchanged production bundle. All shop methods and all
// JS fetches are replaced before it loads. The server accepts no shop traffic.
function shop() {
  const test = location.pathname.slice(1);
  const state = window.mock = {adds: [], uploads: [], items: [], errors: [], drawers: 0, checkouts: 0};
  for (const btn of document.querySelectorAll('[data-route-cloned-button], [data-checkout-without-coverage-link]')) {
    btn.addEventListener('click', () => state.checkouts++);
  }
  addEventListener('error', e => state.errors.push(e.message));
  addEventListener('unhandledrejection', e => state.errors.push(String(e.reason)));
  const priceGate = new Promise(resolve => { state.release = resolve; });
  window.Shopify = {customerPrivacy: {analyticsProcessingAllowed: () => false}};
  window.theme = {
    urls: {cart_add: '/cart/add'},
    cart: {
      fetchTotals: async () => {},
      updateAllHtml: async () => {
        if (test === 'drawer') throw Error('simulated drawer failure');
        if (test === 'settled') return [{status:'fulfilled'}, {status:'rejected',reason:Error('drawer')}];
        return [];
      }
    },
    drawer: {open() {
      state.drawers++;
      const drawer = document.querySelector('.drawer--instance');
      drawer.setAttribute('aria-expanded','true');
      setTimeout(() => drawer.setAttribute('aria-expanded','false'), 180);
    }}
  };
  const reply = (data, status = 200) => Response.json(data, {status});
  window.fetch = async (url, options = {}) => {
    const route = new URL(url, location.origin).pathname;
    if (route === '/products/custom-embroidery.js') {
      await priceGate;
      return reply({variants: Array.from({length: 20}, (_, i) => ({
        title: (i+1)+' Letters', price: 1000*(i+1), id: 9001+i, available: true
      }))});
    }
    if (route.startsWith('/products/')) {
      return reply({title:'Test blanket', variants:[{id:1001, available:true, title:'Pink', price:18000}]});
    }
    if (route === '/api/aubaby' && options.method === 'POST') {
      state.uploads.push(JSON.parse(options.body));
      const fail = test === 'offline' || (test === 'retry' && state.uploads.length === 1);
      return reply({}, fail ? 503 : 200);
    }
    if (route === '/cart/add.js' && options.method === 'POST') {
      const form = new URLSearchParams(options.body);
      const items = [];
      for (let i = 0; form.has('items['+i+'][id]'); i++) {
        const line = 'items['+i+']', prefix = line+'[properties][';
        const id = Number(form.get(line+'[id]')), properties = {};
        for (const [key, value] of form) if (key.startsWith(prefix)) properties[key.slice(prefix.length,-1)] = value;
        items.push({id, variant_id:id, key:id+':mock', quantity:Number(form.get(line+'[quantity]')),
          parent_id:Number(form.get(line+'[parent_id]')), properties});
      }
      state.adds.push(items);
      state.items = structuredClone(items);
      if (test === 'partial') state.items.pop();
      if (test === 'orphan') state.items.shift();
      if (test === 'quantity') state.items[0].quantity++;
      if (test === 'save') {
        // Same parent, same fee, different name and image in this cart.
        const earlier = structuredClone(items);
        for (const line of earlier) {
          line.key += ':older';
          line.properties._image = '/earlier.jpg';
        }
        earlier[1].properties['Embroidery Text'] = 'Ana';
        state.items.unshift(...earlier);
      }
      if (test === 'stripped') state.items.forEach(item => { item.properties = {}; });
      return reply({items});
    }
    if (route === '/cart.js') return reply({items:state.items, item_count:state.items.length, total_price:0});
    state.errors.push('unmocked fetch '+route);
    throw Error('unmocked fetch');
  };
}

async function scenarios() {
  const report = data => fetch('/results', {method:'POST', body:JSON.stringify(data)});
  const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
  const until = async (predicate, message) => {
    const end = performance.now() + 12000;
    while (!predicate()) {
      if (performance.now() > end) throw Error(message);
      await sleep(40);
    }
  };
  const frame = document.querySelector('iframe');
  for (const test of ['text','save','direct','lab','retry','drawer','settled','partial','orphan','quantity','stripped','offline','plain','link','font','variant','removed']) {
    const failures = [];
    const check = (ok, why) => { if (!ok) failures.push(why); };
    try {
      await new Promise(resolve => {
        frame.onload = resolve;
        frame.src = '/'+test+(test === 'link' ? '?tw_text=Eli&tw_font=Damion&tw_thread=Navy&tw_weight=4.25&tw_length=12.5' : test==='variant'?'?variant=8999':'');
      });
      const w = frame.contentWindow, {Threadwork: tw, mock} = w;
      const local = selector => tw.root.querySelector(selector);
      const page = selector => w.document.querySelector(selector);
      await until(() => local('#loading.done') || local('#loading').textContent.includes('could not load'), 'studio startup');
      if (!local('#loading.done')) throw Error(local('#loading').textContent);
      const field = local('#name'), go = local('#download');
      const input = (s, composing = false) => {
        field.value = s;
        field.dispatchEvent(new w.InputEvent('input', {bubbles:true, isComposing:composing}));
      };
      const textIs = s => field.value === s && tw.debug().state.text === s;
      if (test === 'link') {
        await until(() => page('.tw-modify') && !page('.tw-card--loading'), 'design link did not load');
        const {state,fonts} = tw.debug();
        check(textIs('Eli') && state.weight === 4.25 && state.length === 12.5 && fonts[state.font].name === 'Damion',
          'link did not restore lettering and stitch settings');
        check(!mock.uploads.length && !mock.adds.length, 'design link started a transaction');
        page('.tw-remove').click();
        check(!w.location.search.includes('tw_'), 'old design left in address bar');
      } else if (test === 'text') {
        input('O’Brien');
        check(textIs("O'Brien") && local('#charCount').textContent === '7/20', 'typographic apostrophe or count');
        input('Jose\u0301');
        check(textIs('José'), 'NFC accent');
        field.dispatchEvent(new w.CompositionEvent('compositionstart'));
        input('Andre\u0301', true);
        check(field.value === 'Andre\u0301', 'changed unfinished IME input');
        field.dispatchEvent(new w.CompositionEvent('compositionend'));
        check(textIs('André'), 'did not commit IME input');
        for (const invalid of ['Jo🌱','abcdefghijklmnopqrstu']) {
          input(invalid);
          check(field.value === invalid && field.getAttribute('aria-invalid') === 'true', 'silently modified '+invalid);
        }
        const [full, initials] = tw.root.querySelectorAll('#productMenu .pick-row');
        for (const s of ['A B C D','Maß']) {
          input(s);
          initials.click();
          const condensed = field.value.replace(/\s/g,'');
          check(condensed === (s === 'Maß' ? 'MAS' : 'ABC') && local('#charCount').textContent === '3/3', 'initials '+s);
          full.click();
          check(textIs(s), 'did not restore '+s);
        }
      } else if (test === 'font') {
        const tile = [...tw.root.querySelectorAll('.fontstyle')].find(b => b.textContent === 'Boucherie');
        check(tile?.disabled, 'missing face offered');
        input('Eli');
        await until(() => tw.debug().paths.length, 'other faces blocked');
      } else if (test === 'plain') {
        page('.tw-add').click();
        mock.release();
        await until(() => mock.adds.length, 'plain add');
        check(mock.adds.length === 1 && mock.adds[0].length === 1 && !mock.uploads.length, 'embroidered a plain item');
      } else {
        const save = test !== 'direct' && test !== 'lab';
        if (local('.shell').hidden) tw.open();
        input('Eli');
        if (test === 'save') {
          for (const [key,value] of [['weight',4.25],['length',12.5]]) {
            const control = local('#'+key);
            control.value = value;
            control.dispatchEvent(new w.Event('input', {bubbles:true}));
          }
        }
        await until(() => tw.debug().paths.length && !go.disabled, 'input ready');
        await sleep(120);
        const before = tw.debug().snapshotJpeg();
        go.click();
        if (save) await until(() => page('.tw-modify'), 'saved design');
        const add = save ? page('.tw-add') : go;
        if (save) add.click();
        check(add.disabled, 'second click available while busy');
        add.click();
        if (test === 'retry') page('.tw-modify')?.click();
        if (['direct','lab','retry'].includes(test)) {
          // Even if a synthetic edit gets through a locked control, the upload
          // and Shopify request must both describe what was submitted.
          input('Sophie');
          if (page('input.quantity-selector--input')) page('input.quantity-selector--input').value = '5';
          await sleep(110);
        }
        mock.release();
        if (test === 'offline') {
          await until(() => mock.uploads.length >= 2, 'upload retry');
          await sleep(400);
          check(!mock.adds.length && !mock.drawers, 'sale continued without preview');
        } else {
          await until(() => mock.adds.length, 'cart POST');
          const broken = ['partial','orphan','quantity','stripped','drawer','settled'].includes(test);
          if (broken) {
            await until(() => page('#threadwork-summary a[href*="/cart"]') || page('.tw-card--added'), 'missing cart recovery');
            check(!page('.tw-card--added') && !page('.tw-checkout'), 'unverified checkout offered');
            check(!mock.drawers, 'opened stale drawer');
          } else if (test === 'lab') {
            await until(() => mock.drawers, 'lab drawer');
          } else {
            await until(() => page('.tw-card--added'), 'missing added card');
            check(page('.tw-what').textContent.includes('Eli'), 'confirmation mismatch');
          }
          check(mock.adds.length === 1 && mock.adds[0].length === 2, 'unexpected number of posts or lines');
          const [parent, fee] = mock.adds[0], p = fee.properties;
          const image = mock.uploads.at(-1), design = image.meta.design;
          check(parent.id === 1001 && fee.parent_id === parent.id && fee.id === 9003, 'variant or parent mismatch');
          check(parent.quantity === (test === 'lab' ? 1 : 2) && parent.quantity === fee.quantity, 'quantity mismatch');
          check(p._image === parent.properties._image && p._image.endsWith('/'+image.fileName), 'unpaired images');
          check(p['Embroidery Text'] === 'Eli' && p.Font === design.font && p['Thread Color'] === design.thread &&
            p._for && p._flow && new URL(p._link).searchParams.get('tw_text') === 'Eli', 'missing or incorrect properties');
          check(design.text === 'Eli' && design.letters === 3 && image.image === before, 'image or metadata drifted');
          check(!image.meta.journey?.earlierNames?.length && !image.meta.shop?.cart && !image.meta.customer, 'declined tracking');
          if (test === 'retry') check(mock.uploads.length === 2 && mock.uploads[0].image === image.image &&
            mock.uploads[0].fileName === image.fileName, 'retry regenerated preview');
          if (test === 'variant') check(new URL(p._link).searchParams.get('variant')==='1001','wrong variant in link');
          if (test === 'removed') {
            mock.items=[];
            w.dispatchEvent(new w.Event('theme:cart:updated'));
            await until(()=>page('.tw-modify'), 'saved design lost on removal');
            check(!page('.tw-checkout')&&mock.adds.length===1,'replayed removal');
          }
          if (test === 'save' || test === 'direct') {
            await until(() => page('.drawer--instance').getAttribute('aria-expanded') === 'false', 'drawer not closed');
            await sleep(80);
            if (test === 'save') {
              const q = new URL(p._link).searchParams;
              check(p._tw_weight === '4.25' && p._tw_length === '12.5','stitch settings missing on fee');
              check(q.get('tw_weight') === '4.25' && q.get('tw_length') === '12.5', 'settings missing from link');
              // Only the earlier matching fee survives. Revalidate the specific
              // pair before handing off to the opt-out checkout button.
              mock.items.pop();
              page('.tw-skip').click();
              await until(() => mock.checkouts || page('#threadwork-summary a[href*="/cart"]'), 'missing late cart check');
              check(!mock.checkouts && !page('.tw-checkout'), 'incomplete pair reached checkout');
            } else {
              page('.tw-checkout').click();
              await until(() => mock.checkouts, 'complete pair blocked');
              check(mock.checkouts === 1, 'duplicate handoff');
            }
          }
        }
      }
      failures.push(...mock.errors);
    } catch (error) { failures.push(error.message); }
    await report({test, failures});
  }
  await report({done:true});
}

const geometry = process.argv.includes('--geometry') ? require('./geometry.cjs') : null;
const file = process.argv.slice(2).find(a=>!a.startsWith('--'));
const script = file ? path.resolve(file) : path.resolve(__dirname,'../threadwork-157.js');
const assetRoot = process.env.THREADWORK_ASSETS || path.join(path.dirname(script), 'assets');
const executable = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'
].find(file => file && fs.existsSync(file));
if (!executable) throw Error('Set CHROME_PATH to your browser executable.');
const original = fs.readFileSync(script,'utf8');
const bundle = geometry ? geometry.observe(original) : original;
if (!fs.existsSync(path.join(assetRoot,'Boucherie-Cursive.ttf'))) throw Error('Missing assets under '+assetRoot);

let browser, timer, failed = 0, done = false;
function close() {
  clearTimeout(timer);
  server.close();
  if (browser?.stdio[3]?.writable) {
    browser.stdio[3].write('{"id":1,"method":"Browser.close"}\0');
    setTimeout(() => { if (browser.exitCode == null) browser.kill(); }, 3000).unref();
  }
}
const server = http.createServer(async (req,res) => {
  const url = req.url.split('?')[0];
  res.setHeader('Content-Security-Policy', "default-src 'self' data: blob: 'unsafe-inline'; connect-src 'self'; object-src 'none'");
  res.setHeader('Cache-Control','no-store');
  const send = (type, value) => { res.setHeader('Content-Type', type); res.end(value); };
  if (url === '/') return send('text/html; charset=utf-8',
    '<!doctype html><iframe width="1300" height="900"></iframe><script>('+(geometry ? geometry.run : scenarios)+')()</script>');
  if (url === '/results' && req.method === 'POST' && req.headers.origin === 'http://127.0.0.1:'+server.address().port) {
    let body = '';
    for await (const chunk of req) body += chunk;
    const result = JSON.parse(body);
    res.end();
    if (result.done) {
      done = true;
      if (failed) process.exitCode = 1;
      close();
    } else {
      if (result.failures.length) failed++;
      console.log(result.failures.length ? 'FAIL' : 'PASS', result.test, result.failures.join(', '));
    }
    return;
  }
  if (/^\/[a-z]+$/.test(url)) {
    const lab = url === '/lab' || url === '/text';
    return send('text/html; charset=utf-8', '<!doctype html>'+
      (lab ? '' : '<div class="product-page--root"><div id="threadwork-summary"></div><button data-threadwork-open>Test</button>')+
      (url==='/variant'?'<select class="product-buy-buttons--select" name="id"><option selected value="1001">First</option></select>':'')+
      (lab ? '' : '<div class="product-page--block"><input class="quantity-selector--input" value="2"></div>')+
      '<div class="drawer--instance"><button data-route-cloned-button></button>'+
      '<button data-checkout-without-coverage-link></button></div><div id="threadwork" data-mode="'+(lab?'lab':'product')+
      '" data-flow="'+(url==='/direct'||lab?'direct':'save')+'" data-product="mock" data-title="Test blanket" '+
      'data-variant="'+(url==='/variant'?'7654':'1001')+'" data-price="18000" data-line="sawa" data-blanket="Pink Quartz"></div>'+(lab?'':'</div>')+
      '<script>('+shop+')()</script><script src="/bundle.js"></script>');
  }
  if (url === '/bundle.js') return send('text/javascript; charset=utf-8', bundle);
  if (/^\/assets\/(?:[\w-]+\/)*[\w-]+\.(?:ttf|otf|woff2|jpg|webp|png|css)$/.test(url)) {
    const file = path.join(assetRoot, url.slice(8)), ext = path.extname(file).slice(1);
    const missing = url.endsWith('Boucherie-Cursive.ttf') && req.headers.referer?.endsWith('/font');
    if (fs.existsSync(file) && !missing) {
      const type = ext === 'css' ? 'text/css' : (/ttf|otf|woff2/.test(ext)?'font/':'image/')+ext;
      return send(type, fs.readFileSync(file));
    }
  }
  res.writeHead(404).end();
});
server.listen(0, '127.0.0.1', () => {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'threadwork-tests-'));
  console.log(path.basename(script), geometry ? 'geometry checks' : 'offline integration');
  browser = spawn(executable, [
    '--headless=new','--remote-debugging-pipe','--disable-background-networking','--disable-component-update',
    '--disable-sync','--disable-extensions','--disable-gpu','--no-first-run','--no-default-browser-check',
    '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1','--user-data-dir='+profile,
    '--window-size=1400,970','http://127.0.0.1:'+server.address().port+'/'
  ], {windowsHide:true, stdio:['ignore','ignore','pipe','pipe','pipe']});
  browser.stdio[3].on('error', () => {}); // Browser may have already exited.
  browser.stdio[4].resume();
  let stderr = '';
  browser.stderr.on('data', chunk => { stderr = (stderr+chunk).slice(-650); });
  browser.on('error', error => console.error(error.message));
  browser.on('close', () => {
    if (!done) {
      console.error('Browser closed before tests completed', stderr);
      process.exitCode = 1;
      close();
    }
    fs.rmSync(profile, {recursive:true, force:true, maxRetries:5, retryDelay:200});
  });
  timer = setTimeout(() => { console.error('Suite timed out'); process.exitCode = 1; close(); }, geometry ? 600000 : 150000);
});
