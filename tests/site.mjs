// Run against the local production build. No messages, video traffic or system clipboard writes.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';
import axe from 'axe-core';

const port = String(Number(process.env.TEST_PORT || 3547));
const local = 'http://127.0.0.1:' + port;
const production = 'https://www.turnerfrown.co.uk';
const email = 'josh@turnerfrown.co.uk';
const routes = ['/', '/mental-health', '/fitness', '/diet', '/events', '/legal', '/privacy-policy', '/terms-and-conditions', '/cookie-policy'];
const failures = [];
const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', port], {
  stdio: 'inherit',
  windowsHide: true,
});
process.on('exit', () => {
  if (server.exitCode === null && !server.killed) server.kill();
});
for (let retry = 0; retry < 60; retry++) {
  assert.equal(server.exitCode, null, 'Start failed. Build first and check TEST_PORT is available.');
  if (await fetch(local + '/robots.txt').then(r => r.ok, () => false)) break;
  await delay(250);
}
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || (process.platform === 'win32' ? 'msedge' : undefined),
});
const context = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1366, height: 850 } });
const page = await context.newPage();
page.setDefaultTimeout(6000);
const thirdParty = [];
const violations = [];
const titles = new Set();
const descriptions = new Set();
const anchors = [];
let permitVideo = false;

page.on('pageerror', e => failures.push(e.message));
page.on('console', msg => {
  if (msg.type() === 'error') failures.push(msg.text().slice(0, 280));
});
page.on('response', r => {
  if (r.status() >= 400) failures.push(r.status() + ' ' + r.url());
});
await context.route('**/*', route => {
  const request = route.request();
  const url = new URL(request.url());
  if (url.origin === local) {
    if (request.method() !== 'GET' || url.href.includes('private-fixture')) failures.push('Unexpected request ' + url.pathname);
    return route.continue();
  }
  thirdParty.push(url.href);
  if (!permitVideo || url.origin !== 'https://www.youtube-nocookie.com') failures.push('External request ' + url.origin);
  return route.fulfill({ status: 200, contentType: 'text/html', body: '<title>Test player</title>' });
});

await page.addInitScript(() => {
  window.copies = [];
  Object.defineProperty(navigator, 'clipboard', { value: {
    async writeText(text) {
      if (window.denyCopy) throw new Error('permission denied');
      window.copies.push(text);
    },
  } });
  Object.defineProperty(navigator, 'share', { value: async () => { throw new DOMException('Cancelled', 'AbortError'); } });
});
const button = (name, scope = page) => scope.getByRole('button', {name, exact: typeof name === 'string'});
const tab = name => page.getByRole('tab', {name, exact: true});
const go = async path => {
  const response = await page.goto(local + path);
  assert.equal(response.status(), 200);
  await page.evaluate(() => document.fonts.ready);
  return response;
};
const checkWidth = async label => {
  const overflow = await page.evaluate(() => {
    const width = document.documentElement.clientWidth;
    return document.documentElement.scrollWidth > width
      ? Array.from(document.querySelectorAll('body *')).filter(e => e.getBoundingClientRect().right > width + 1 && getComputedStyle(e).position !== 'absolute')
        .slice(-5).map(e => [e.tagName, e.textContent.slice(0, 30), e.getBoundingClientRect().right])
      : null;
  });
  if (overflow) failures.push([label, 'Horizontal overflow', overflow]);
};
async function audit(label) {
  await page.evaluate(axe.source);
  const issues = await page.evaluate(async () => {
    const result = await window.axe.run({ runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] });
    return result.violations.map(v => [v.id, v.nodes.length, v.nodes.slice(0, 2).map(n => [n.html.slice(0, 155),n.failureSummary.slice(0, 180)])]);
  });
  if (issues.length) violations.push([label,issues]);
}
async function test(label, fn) {
  try {
    await fn();
    console.log('Checked',label);
  } catch (e) {
    failures.push(label + ': ' + e.stack.slice(0,550));
  }
}

try {
  await test('crawler files and HTTP status', async () => {
    const robots = await (await fetch(local + '/robots.txt')).text();
    assert.ok(robots.includes('Sitemap: ' + production + '/sitemap.xml'));
    const xml = await (await fetch(local + '/sitemap.xml')).text();
    assert.deepEqual([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]).sort(), routes.map(r => production+r).sort());
    assert.equal((await fetch(local + '/missing-page')).status,404);
    const first = await fetch(local);
    const second = await fetch(local);
    assert.notEqual(first.headers.get('content-security-policy'), second.headers.get('content-security-policy'));
  });

  for (const path of routes) await test(path, async () => {
    const response = await go(path);
    const headers = response.headers();
    const head = (await response.text()).split('</head>')[0];
    assert.match(head, /<title>[^<]+<\/title>/);
    assert.match(head, /rel="canonical"/);
    assert.match(head, /name="description"/);
    const csp = headers['content-security-policy'];
    assert.match(csp, /script-src 'self' 'nonce-/);
    assert.doesNotMatch(csp, /unsafe-eval|script-src [^;]*unsafe-inline/);
    assert.match(csp, /frame-ancestors 'none'/);
    assert.equal(headers['x-frame-options'], 'DENY');
    assert.equal(headers['referrer-policy'], 'no-referrer');
    assert.equal(headers['x-content-type-options'], 'nosniff');
    assert.ok(!headers['set-cookie'] && !headers['x-powered-by']);
    assert.equal(await page.locator('main h1').count(), 1);
    assert.equal(await page.locator('a button,button a').count(),0);
    assert.equal(new URL(await page.locator('link[rel=canonical]').getAttribute('href')).href, production+path);
    assert.equal(new URL(await page.locator('meta[property="og:url"]').getAttribute('content')).href, production+path);
    assert.equal(await page.locator('meta[name="twitter:card"]').count(),1);
    assert.equal(await page.locator('meta[name=robots][content*=noindex]').count(),0);
    assert.equal(JSON.parse(await page.locator('script[type="application/ld+json"]').textContent()).url,production+'/');
    titles.add(await page.title());
    descriptions.add(await page.locator('meta[name=description]').getAttribute('content'));
    const links = await page.locator('a').evaluateAll(nodes => nodes.map(n => [n.href,n.target,n.rel]));
    for (const [href,target,rel] of links) {
      const url = new URL(href);
      if (url.origin === local) {
        assert.ok(routes.includes(url.pathname), href);
        if (url.hash) anchors.push([url.pathname,url.hash]);
      } else if (url.protocol === 'mailto:') assert.equal(url.pathname,email);
      else assert.ok(['tel:', 'https:'].includes(url.protocol),href);
      if (target === '_blank') assert.match(rel,/noopener noreferrer/);
    }
    assert.equal(await page.locator('footer a[href="mailto:'+email+'"]').count(),1);
    assert.ok(await page.locator('nav img').evaluate(n => n.naturalWidth > 0));
    await audit(path);
    for (const width of [320,390,768,1024,1366]) {
      await page.setViewportSize({width, height:800});
      await checkWidth(path + ' at ' + width);
    }
  });
  await test('metadata, anchors and privacy',async () => {
    assert.equal(titles.size, routes.length);
    assert.equal(descriptions.size, routes.length);
    assert.deepEqual(thirdParty,[]);
    for (const [path,hash] of anchors) {
      if (new URL(page.url()).pathname !== path) await go(path);
      assert.equal(await page.locator(hash).count(), 1, path+hash);
    }
    assert.deepEqual(await context.cookies(),[]);
    assert.deepEqual(await page.evaluate(() => [localStorage.length, sessionStorage.length]),[0,0]);
  });

  const modal = page.getByRole('dialog');
  const close = async () => {
    await page.keyboard.press('Escape');
    await page.locator('dialog[open]').waitFor({state: 'detached'});
  };
  const draft = async () => {
    const url = new URL(await modal.locator('a[href^="mailto:"]').getAttribute('href'));
    assert.equal(url.protocol, 'mailto:');
    assert.equal(url.pathname,email);
    assert.deepEqual([...url.searchParams.keys()], ['subject','body']);
    assert.match(url.searchParams.get('body'),/^Hi Josh,\r\n/);
    return url.searchParams;
  };
  await test('home, mobile menu, sharing, privacy and clipboard denial', async () => {
    await page.setViewportSize({width:375,height:650});
    await go('/');
    await button(/Turn the Frown/).click();
    await button(/Frown Turned/).waitFor();
    for (const name of [/Running on Empty/,/Doing Alright/,/Feeling Good/,/Head’s Spinning/]) {
      await button(name).click();
      assert.equal(await button(name).getAttribute('aria-pressed'),'true');
    }
    await button('Check in on a mate').click();
    await modal.waitFor();
    await page.locator('#mate-name').fill('A & B #1');
    await button(/Pass On Site/,modal).click();
    const whatsapp = new URL(await modal.locator('a[href^="https://wa.me/"]').getAttribute('href'));
    assert.deepEqual([...whatsapp.searchParams.keys()],['text']);
    assert.ok(whatsapp.searchParams.get('text').includes('A & B #1'));
    assert.ok(whatsapp.searchParams.get('text').includes(production));
    await button('Share',modal).click();
    assert.deepEqual(await page.evaluate(() => window.copies),[]);
    await button('Copy Message',modal).click();
    assert.equal(await page.evaluate(() => window.copies[0]),whatsapp.searchParams.get('text'));
    await page.evaluate(() => { window.denyCopy = true; });
    await button('Copy text',modal).click();
    await modal.getByText(/Copy unavailable/).waitFor();
    await audit('message modal');
    await button('Reach Out to Josh',modal).click();
    for (const name of ['Site Feedback','Just Saying Hi','Event / Meetup Idea']) {
      await button(name,modal).click();
      const params = await draft();
      assert.ok(!params.get('body').includes('A & B'));
      assert.ok(params.get('subject').toLowerCase().includes(name.split(' ')[0].toLowerCase()));
    }
    await audit('email modal');
    await close();
    assert.equal(await page.evaluate(() => document.activeElement.getAttribute('aria-label')), 'Check in on a mate');
    await button('Check in on a mate').click();
    assert.equal(await page.locator('#mate-name').inputValue(),'');
    await close();
    await button('Toggle navigation menu').click();
    await page.locator('nav').getByRole('link',{name:'Events',exact:true}).click();
    await page.waitForURL(local + '/events');
  });

  await test('event and meetup email subjects and bodies',async () => {
    await go('/events');
    for (const [i,title] of ['Turner Frown Live','30-Day Fitness Challenge','Turner Frown Meetup Series'].entries()) {
      await button('Email Josh about this').nth(i).click();
      const params = await draft();
      assert.match(params.get('subject'),/Event/);
      assert.ok(params.get('body').includes(title));
      await button('Just Saying Hi',modal).click();
      assert.ok(!(await draft()).get('body').includes(title));
      await close();
    }
    await button(/Online Live Q&A/).click();
    await button('Tell Josh Your City').click();
    assert.match((await draft()).get('body'),/Online Live Q&A/);
    await close();
  });

  await test('thought reset, checklist, challenges and breathing',async () => {
    await go('/mental-health');
    const thought = page.locator('#thought');
    await thought.fill('private-fixture ' + 'a'.repeat(330));
    await checkWidth('long thought');
    await button('Interrupt the Spiral Now').click();
    await button(/Say .*PAUSE/).click();
    await button('Reset').click();
    assert.equal(await thought.inputValue(),'');
    assert.ok(!(await page.locator('body').textContent()).includes('private-fixture'));
    const progress = page.getByRole('progressbar');
    assert.deepEqual(await progress.evaluateAll(items => items.map(e => e.getAttribute('aria-valuenow'))), Array(6).fill('0'));
    await button(/Write down how/).click();
    assert.equal(await progress.nth(1).getAttribute('aria-valuenow'),'25');
    await button('Spin Another Idea').click();
    await button(/See All/).click();
    await button(/Hide List/).click();
    await button('Start Breathing').click();
    await page.getByText('Hold',{exact:true}).waitFor();
    await button('Pause').click();
    await button('Reset breathing timer').click();
    await button('Start Breathing').waitFor();
    await button('Send Site Feedback').click();
    const feedback = await draft();
    assert.match(feedback.get('subject'), /feedback/i);
    assert.doesNotMatch(feedback.get('body'), /private-fixture|mental health|meetup/i);
    await close();
    assert.deepEqual(await page.evaluate(() => [localStorage.length,sessionStorage.length]),[0,0]);
  });

  await test('meal portions, budget totals, water and list fallback',async () => {
    await go('/diet');
    await page.getByText('0 UK pints logged').waitFor();
    await button('Log 3pt of water').click();
    await page.getByText('3 UK pints logged').waitFor();
    await button('Clear selected meals').click();
    assert.ok(await button('Copy Shopping List').isDisabled());
    await button(/Load Josh/).click();
    await button('Copy Shopping List').click();
    const list = await page.evaluate(() => window.copies[0]);
    assert.match(list,/£7.17\/day \| 129g protein \| 1795 kcal/);
    assert.match(list,/£2.76 per serving, amounts below make 2/);
    await button('Clear selected meals').click();
    await tab('Power Meals').click();
    await button(/Add to Today/).nth(2).click();
    await page.evaluate(() => {window.denyCopy=true;});
    await button('Copy Shopping List').click();
    assert.match(await page.locator('textarea').inputValue(),/£0.92 per serving, amounts below make 4/);
    await checkWidth('power meals');
    await audit('meal calculator');
    await tab('Method').first().click();
    await page.getByText(/Prepare berries according/).waitFor();
  });

  await test('video privacy, routine selection and exercise player',async () => {
    await go('/fitness');
    assert.equal(thirdParty.length,0);
    permitVideo = true;
    for (let i=0;i<3;i++) {
      const request = page.waitForRequest(/^https:\/\/www.youtube-nocookie.com\//);
      await button('Load YouTube').nth(i).click();
      await page.locator('iframe').waitFor();
      await request;
      assert.equal(thirdParty.length,i+1);
      assert.match(thirdParty[i],/^https:\/\/www.youtube-nocookie.com\/embed\//);
      await button('Stop Video').click();
      assert.equal(await page.locator('iframe').count(),0);
    }
    permitVideo = false;
    await button(/Pick My Session/).click();
    await page.getByText(/Picked For You/).waitFor();
    await tab("Josh's Routines").click();
    await audit('routine cards');
    await button(/Browse All 8/).click();
    await modal.waitFor();
    const guides = new Set();
    for(let i = 0; i < 8; i++) {
      guides.add(await modal.getAttribute('aria-label'));
      await button('Next',modal).click();
    }
    assert.equal(guides.size,8);
    await button('Pause',modal).click();
    await button(/Slow-Mo/,modal).click();
    await button('Normal Speed',modal).click();
    await button('Play',modal).click();
    await audit('form clip');
    await close();
    await button(/Start Routine/).first().click();
    const session = page.getByRole('dialog',{name:'Live workout session'});
    await button('60s',session).click();
    await session.getByText('00:59',{exact:true}).waitFor();
    await button('Pause',session).click();
    await button('Reset stopwatch',session).click();
    await session.getByText('00:00',{exact:true}).waitFor();
    await button('Form',session).first().click();
    await page.getByRole('dialog',{name:/form guide/}).waitFor();
    await page.keyboard.press('Escape');
    await session.waitFor();
    await audit('session');
    for (const item of await session.locator('button[aria-pressed]').all()) await item.click();
    await session.getByText('Session Done!').waitFor();
    await close();
  });
} finally {
  await browser.close();
  server.kill();
}
if (violations.length || failures.length) {
  console.error(JSON.stringify({failures:[...new Set(failures.map(f => JSON.stringify(f)))].slice(0,25),violations},null,2));
  process.exitCode = 1;
} else {
  console.log('All site checks passed.');
}
