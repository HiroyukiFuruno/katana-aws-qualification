import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { appliedDirectory, appliedIndexPage } from '../src/applied/routes.ts';
import { studyCourses } from '../src/certifications.ts';
import localeNames from '../src/locale-names.json' with { type: 'json' };
import { localePath, locales } from '../src/locales.ts';
import { messages } from '../src/messages.ts';
import {
  qualificationExamHref,
  qualificationLearningPath,
} from '../src/qualificationLearning/routes.ts';

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

const sitemap = await readFile('dist/sitemap.xml', 'utf8');
for (const locale of locales) {
  const path = localePath(locale);
  const html = await readFile(join('dist', path, 'index.html'), 'utf8');
  const { landingTitle, landingSearchTitle, landingTitleEmphasis, landingIntro, landingDescription } =
    messages[locale];
  for (const content of [landingTitle, landingIntro, messages[locale].landingConceptUses]) {
    assert(
      html.includes(escapeHtml(content).replaceAll("'", '&#x27;')),
      `${locale}: include landing content in initial HTML`,
    );
  }
  for (const page of ['study', 'assessment', 'certifications/overview', 'announcements']) {
    assert(html.includes(`href="${localePath(locale, page)}"`), `${locale}: link to ${page}`);
  }
  const localeNavigation = html.match(/<nav class="landing-locale-links"[^>]*>(.*?)<\/nav>/s)?.[1];
  assert(localeNavigation, `${locale}: render language navigation in initial HTML`);
  const languageLinks = [
    ...localeNavigation.matchAll(
      /<a href="([^"]+)" hrefLang="([^"]+)" lang="([^"]+)"([^>]*)>([^<]+)<\/a>/g,
    ),
  ];
  assert.deepEqual(
    languageLinks.map(([, href, hrefLang, lang, attributes, label]) => [
      href,
      hrefLang,
      lang,
      attributes,
      label,
    ]),
    locales.map((language) => [
      localePath(language),
      language,
      language,
      language === locale ? ' aria-current="page"' : '',
      escapeHtml(localeNames[language]),
    ]),
    `${locale}: link to every language top with the current language marked`,
  );
  const announcementsPath = localePath(locale, 'announcements');
  const announcementsUrl = `https://kaq.katana-projects.org${announcementsPath}`;
  const archive = await readFile(join('dist', announcementsPath, 'index.html'), 'utf8');
  assert(sitemap.includes(`<loc>${announcementsUrl}</loc>`));
  assert(archive.includes(`<link rel="canonical" href="${announcementsUrl}">`));
  assert(archive.includes(`<h1>${escapeHtml(messages[locale].announcements)}</h1>`));
  assert(
    archive.includes(
      `<meta name="description" content="${escapeHtml(messages[locale].announcementsDescription)}">`,
    ),
  );
  for (const alternate of locales) {
    assert(
      archive.includes(
        `hreflang="${alternate}" href="https://kaq.katana-projects.org${localePath(alternate, 'announcements')}"`,
      ),
    );
  }
  const study = await readFile(join('dist', localePath(locale, 'study'), 'index.html'), 'utf8');
  const copy = messages[locale];
  const terms = await readFile(join('dist', localePath(locale, 'terms'), 'index.html'), 'utf8');
  assert(terms.includes(escapeHtml(copy.termsOfUse)), `${locale}: terms title`);
  assert(terms.includes(escapeHtml(copy.termsDraftNotice)), `${locale}: terms effective date`);
  assert(
    terms.includes('古野 裕之') && terms.includes('hfuruno0114@gmail.com'),
    `${locale}: terms operator`,
  );
  assert(terms.includes('<link rel="canonical"') && terms.includes('hreflang='), `${locale}: terms SEO`);
  const applied = appliedDirectory(locale);
  for (const [page, title, description] of [
    ['study/fundamentals', copy.learnFundamentals, copy.fundamentalsEntry],
    [appliedIndexPage, applied.title, applied.description],
    ['study/questions', copy.qualificationStudy, copy.qualificationStudyEntry],
    ['study/exams', copy.exam, copy.mockStudyEntry],
  ]) {
    const href = localePath(locale, page);
    for (const document of [html, study]) {
      assert(document.includes(`href="${href}"`), `${locale}: study entry to ${page}`);
      for (const text of [title, description])
        assert(
          document.includes(escapeHtml(text).replaceAll("'", '&#x27;')),
          `${locale}: describe ${page}`,
        );
    }
  }
  const [learningDirectory, examDirectory] = await Promise.all(
    ['study/questions', 'study/exams'].map((page) =>
      readFile(join('dist', localePath(locale, page), 'index.html'), 'utf8'),
    ),
  );
  for (const { id } of studyCourses) {
    const learning = qualificationLearningPath(locale, id);
    assert(learning && !learningDirectory.includes(`href="${learning}"`), `${locale}/${id}: learning`);
    assert(
      !examDirectory.includes(`href="${qualificationExamHref(locale, id)}"`),
      `${locale}/${id}: exam setup`,
    );
  }
  assert(
    html.includes(`href="https://katana-series.katana-projects.org${localePath(locale)}"`),
    `${locale}: link to the KatanA series`,
  );
  assert(landingTitle.includes(landingTitleEmphasis), `${locale}: highlight a word in the title`);
  assert(landingIntro.includes('KAQ'), `${locale}: introduce the KAQ brand`);
  assert.notEqual(landingDescription, landingIntro, `${locale}: explain uses separately from the hero`);
  assert(
    html.includes(`<title>${escapeHtml(landingSearchTitle)} | KatanA AWS Qualification</title>`),
    `${locale}: keep the learning concept and brand in the title`,
  );
  assert(
    html.includes(`<meta name="description" content="${escapeHtml(landingDescription)}">`),
    `${locale}: publish the concept and uses in the search description`,
  );
}

assert.equal(messages.ja.landingTitle, '気楽に学ぶ、AWS。');
assert(!messages.ja.landingIntro.includes('試験対策'));
assert(messages.ja.landingIntro.includes('AWS認定資格'));
assert(messages.ja.landingUsesTitle.includes('AWS認定資格'));
assert(messages.ja.landingSearchTitle.includes('AWS認定資格'));
assert(messages.ja.landingConceptUses.includes('AWS認定資格の試験対策'));
assert(messages.ja.landingDescription.includes('AWS認定資格の試験対策'));
console.log(
  `Validated landing metadata, language links, and study entry links in ${locales.length} languages`,
);
