import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const site = 'https://vincent.decooman.ca';
const read = (file) => readFileSync('dist/' + file, 'utf8');

for (const [locale, path] of [
  ['fr-CA', '/'],
  ['en-CA', '/en/'],
]) {
  const html = read(path.slice(1) + 'index.html');
  test(`${locale} — indexation et partage`, () => {
    assert.ok(html.includes(`lang="${locale}"`));
    assert.ok(html.includes(`rel="canonical" href="${site}${path}"`));
    assert.ok(html.includes(`hreflang="fr-CA" href="${site}/"`));
    assert.ok(html.includes(`hreflang="en-CA" href="${site}/en/"`));
    assert.ok(read('sitemap-0.xml').includes(`<loc>${site}${path}</loc>`));
    const profile = JSON.parse(
      html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]
    );
    assert.equal(profile.mainEntity.name, 'Vincent De Cooman');
    assert.equal(profile.inLanguage, locale);
    assert.equal(profile.url, site + path);
    const card = html.match(/property="og:image" content="([^"]+)"/)[1];
    for (const url of [card, profile.mainEntity.image]) {
      assert.ok(existsSync('dist' + new URL(url).pathname), url);
    }
  });

  test(`${locale} — projets, emplois et formation distincts dans le HTML statique`, () => {
    const section = (id) =>
      html.match(new RegExp(`<section [^>]*id="${id}"[^>]*>(.*?)</section>`, 's'))[1];
    const projects = section('projects');
    assert.match(projects, /FDC Multiservices/);
    assert.ok(projects.includes(`href="https://fdcmultiservices.ca${path}"`));
    assert.match(projects, /Conception et développement|Design and development/);
    assert.doesNotMatch(projects, /refonte|redesign/i);
    for (const device of ['desktop', 'mobile']) {
      const screenshot = projects.match(
        new RegExp(`src="([^"]*fdc-${locale.slice(0, 2)}-${device}[^"]*\\.webp)"`)
      )?.[1];
      assert.ok(screenshot && existsSync('dist' + screenshot), device);
      assert.ok(projects.includes(`data-view="${device}"`));
    }
    assert.doesNotMatch(projects, /Altevo|Wabtec|Lucilab|Desjardins/);
    const work = section('experience');
    assert.doesNotMatch(work, /FDC Multiservices/);
    assert.match(work, /Altevo.*Wabtec.*Lucilab.*20.000.*Desjardins.*56.000/s);
    const role = locale === 'fr-CA' ? 'Auxiliaire d’enseignement' : 'Teaching Assistant';
    assert.ok(work.includes(role) && work.includes('IFT1144'));
    const education = section('education');
    assert.ok(!education.includes(role) && !education.includes('IFT1144'));
    for (const id of ['hero', 'about', 'contact'])
      assert.ok(html.includes(`id="${id}"`));
  });
}
