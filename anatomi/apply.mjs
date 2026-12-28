// Applies the Norwegian edition to a clean checkout of anaba5is/anatomy-studio.
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
const root = process.argv[2] + '/';
const SITE = process.env.SITE_URL ?? 'https://evenrb.vercel.app/anatomi';
function edit(file, ...changes) {
  let s = readFileSync(root + file, 'utf8');
  for (const [from, to] of changes) {
    if (s.split(from).length !== 2) throw new Error(`${file}: expected exactly one match for ${from.slice(0, 80)}`);
    s = s.replace(from, () => to);
  }
  writeFileSync(root + file, s);
}
edit('app/i18n/editions.ts', ['export const editions = {', `export const editions = {
  nb: {
    name: 'Norsk',
    matches: /^(?:nb|no|nn)(?:-no)?$/,
    tidy: name => name,
    ui: () => import('./nb.ts'),
    course: () => import('./course-nb.ts').then(m => m.course),
    reference: () => import('./reference-nb.ts').then(m => m.reference),
    unavailable: 'Kunne ikke laste norsk. Sjekk tilkoblingen og last siden på nytt.',
    close: 'Lukk',
  },`]);
// This edition opens in Norwegian. A link or a saved choice still wins.
edit('app/i18n/language.ts', [`languageCode(url.get('lang')) ?? languageCode(saved) ?? languageCode(browser) ?? 'en'`, `languageCode(url.get('lang')) ?? languageCode(saved) ?? 'nb'`]);
edit('app/i18n/language.ts', ['saved: unknown, browser: string)', 'saved: unknown, _browser: string)']);
// The beginner course is translated, so both levels are available. The medical labs say that they are in English.
edit('app/Library.tsx', [`{locale === 'en' && <div className="course-level">`, `{(locale === 'en' || locale === 'nb') && <div className="course-level">`],
  [`                : t('First-year medical school. You should know the basics.')}`, `                : t('First-year medical school. You should know the basics.')}
              {locale === 'nb' && !beginner && ' Selve leksjonene er på engelsk.'}`]);
// Typed names count in Norwegian too.
edit('app/LabelPractice.tsx', [`const right = matchRecallAnswer(name, task.name, task.aliases);`, `const right = matchRecallAnswer(name, task.name, task.aliases)
      || [task.name, ...(task.aliases ?? [])].some(n => course(n).toLowerCase() === name.trim().toLowerCase());`]);
// The original project cannot open this edition's language code.
edit('app/report-issue.ts', [`if (locale) params.set('lang', locale);`, `if (locale) params.set('lang', locale === 'nb' ? 'en' : locale);`]);
edit('app/page.tsx',
  [`const contribute = locale === 'en' ?`, `const contribute = locale === 'en' || locale === 'nb' ?`],
  [`level={locale === 'en' ? level : 'preclinical'}`, `level={locale === 'en' || locale === 'nb' ? level : 'preclinical'}`],
  [`import { BrandMark } from './BrandMark';`, `import { BrandMark } from './BrandMark';\nimport { EditionCredit } from './EditionCredit';\nimport './edition.css';`],
  [`<h1>Anatomy Studio</h1>`, `<span className="brand-name"><h1>Anatomy Studio</h1><small>{locale === 'nb' ? 'Laget av anaba5is' : 'Made by anaba5is'}</small></span>`],
  [`      <header className="app-header">`, `      <a className="edition-badge" href="https://github.com/anaba5is/anatomy-studio" target="_blank" rel="noopener noreferrer">{locale === 'nb' ? 'Laget av anaba5is' : 'Made by anaba5is'}</a>
      <header className="app-header">`],
  [`            <div className="info-pane" role="tabpanel">
              {!bones && (`, `            <div className="info-pane" role="tabpanel">
              <EditionCredit norwegian={locale === 'nb'} />
              {!bones && (`],
);
writeFileSync(root + 'app/edition.css', `.brand-name { display: grid; justify-items: start; line-height: 1.1; }
.brand-name small { font-size: 11px; font-weight: 500; opacity: .72; letter-spacing: 0; }
.edition-badge { display: none; }
@media (max-width: 820px) {
  .brand-name small { display: none; }
  .edition-badge { display: block; position: fixed; z-index: 3; bottom: 3px; left: 50%; transform: translateX(-50%); font-size: 11px; line-height: 16px; white-space: nowrap; color: inherit; text-decoration: underline; text-underline-offset: 2px; }
}
.edition-credit { margin-bottom: 20px; padding-bottom: 16px; border-bottom: 1px solid currentColor; border-bottom-color: color-mix(in srgb, currentColor 18%, transparent); }
.edition-credit a { text-decoration: underline; text-underline-offset: 2px; }
`);
writeFileSync(root + 'app/EditionCredit.tsx', `const original = <a href="https://github.com/anaba5is/anatomy-studio" target="_blank" rel="noopener noreferrer">anaba5is</a>;
const contributors = 'https://github.com/anaba5is/anatomy-studio/graphs/contributors';
const atlas = <a href="https://github.com/slorksmo/Human-Atlas" target="_blank" rel="noopener noreferrer">Human Atlas</a>;

export function EditionCredit({ norwegian }: { norwegian: boolean }) {
  return norwegian ? (
    <section className="edition-credit">
      <h3>Hvem har laget dette?</h3>
      <p>Anatomy Studio er laget av {original} og <a href={contributors} target="_blank" rel="noopener noreferrer">bidragsyterne</a>, og bygger på {atlas} av slorksmo. Originalen finner du på <a href="https://anatomystudio.org/?lang=en" target="_blank" rel="noopener noreferrer">anatomystudio.org</a>.</p>
      <p>Dette er en uoffisiell norsk utgave. Even R Brekne har bare lagt til norsk språk. Modellene er ikke endret, og opphavspersonene har ikke godkjent oversettelsen.</p>
      <p>Koden har MIT-lisens (© 2026 ashemag). 3D-modellene har egne lisenser, i hovedsak CC BY 4.0 og CC BY-SA 4.0. Se <a href="./ATTRIBUTION.md" target="_blank" rel="noopener noreferrer">alle kilder og lisenser</a>.</p>
    </section>
  ) : (
    <section className="edition-credit">
      <h3>Who made this?</h3>
      <p>Anatomy Studio is made by {original} and <a href={contributors} target="_blank" rel="noopener noreferrer">its contributors</a>, based on {atlas} by slorksmo. Find the original at <a href="https://anatomystudio.org/?lang=en" target="_blank" rel="noopener noreferrer">anatomystudio.org</a>.</p>
      <p>This is an unofficial Norwegian edition. Even R Brekne has only added the Norwegian language. The models are unchanged, and the authors have not reviewed the translation.</p>
      <p>The code is under the MIT License (© 2026 ashemag). The 3D models have their own licenses, mainly CC BY 4.0 and CC BY-SA 4.0. See <a href="./ATTRIBUTION.md" target="_blank" rel="noopener noreferrer">all sources and licenses</a>.</p>
    </section>
  );
}
`);
// Medical notes are not translated yet. Show the Norwegian description first and
// keep the English notes together in one clearly marked section.
edit('app/Details.tsx',
  ["  const card = note.variant ? undefined : inspectorLookup.card;", "  const card = note.variant ? undefined : inspectorLookup.card;\n  const nbCard = locale === 'nb' ? card : undefined;"],
  ["  const testable = !!card && ", "  const testable = !!card && !nbCard && "],
  [") : card ? (", ") : card && !nbCard ? ("],
  ["        {reference.length > 0 && !concealed && (", `        {nbCard && !illustrated.length && (
          <Section id="english-notes" title="Faglige detaljer (på engelsk)">
            <dl className="medical-facts" lang="en">
              {([['What it does', nbCard.function], ['Description', nbCard.summary], ...reference, ['Try in 3D', nbCard.explore], ['Clinical notes', nbCard.clinical]] as const)
                .filter(([, text]) => text)
                .map(([label, text]) => (
                  <div className="medical-fact" key={label}><dt lang="nb">{useRelations && label === 'Attachments' ? t('Relations') : ui(label)}</dt><dd>{text}</dd></div>
                ))}
            </dl>
          </Section>
        )}
        {reference.length > 0 && !concealed && !nbCard && (`],
  ["{!illustrated.length && card?.explore && (", "{!illustrated.length && !nbCard && card?.explore && ("],
  ["{!illustrated.length && card?.clinical && (", "{!illustrated.length && !nbCard && card?.clinical && ("],
);
const text = 'Utforsk anatomien til mann og kvinne i 3D på norsk. Uoffisiell norsk utgave av Anatomy Studio, laget av anaba5is. Gratis og åpen kildekode.';
edit('web/index.html',
  ['<html lang="en">', '<html lang="nb">'],
  ['content="Explore male and female anatomy in 3D. Separate systems, move organs, compare cross sections and practice identifying structures in guided labs and quizzes. Free and open source."', `content="${text}"`],
  ['<meta property="og:site_name" content="Anatomy Studio" />', '<meta property="og:site_name" content="Anatomy Studio, norsk utgave" />\n    <meta name="author" content="anaba5is" />'],
  ['content="Anatomy Studio: free 3D human anatomy atlas and labs"', 'content="Anatomy Studio på norsk: 3D-atlas over kroppen"'],
  ['<meta property="og:url" content="https://anatomystudio.org/" />', `<meta property="og:url" content="${SITE}/" />`],
  ['content="Explore male and female anatomy in 3D, compare cross sections with CT and practice in short undergraduate and preclinical labs. No account needed."', `content="${text}"`],
  ['https://anatomystudio.org/viewer-preview.jpg', `${SITE}/viewer-preview.jpg`],
  ['<title>Anatomy Studio: free 3D human anatomy atlas and labs</title>', '<title>Anatomy Studio på norsk: 3D-atlas over kroppen</title>'],
  ['<link rel="canonical" href="https://anatomystudio.org/" />', `<link rel="canonical" href="${SITE}/" />`],
);
const file = root + 'public/ATTRIBUTION.md';
writeFileSync(file, `# Norwegian edition / Norsk utgave

This site is an unofficial Norwegian edition of [Anatomy Studio](https://github.com/anaba5is/anatomy-studio) by anaba5is and contributors ([original site](https://anatomystudio.org/)), which is based on [Human Atlas](https://github.com/slorksmo/Human-Atlas) by slorksmo. Code: [MIT License](./licenses/Anatomy-Studio.txt), Copyright (c) 2026 ashemag.

Changes in this edition, by Even R Brekne: a Norwegian interface, Norwegian names and short summaries, this credit, and page metadata. The 3D models, CT images and photographs are the same as in the original project. No author or data provider listed below has endorsed this edition.

Everything below is the original project's attribution.

---

` + readFileSync(file, 'utf8'));
writeFileSync(root + 'public/licenses/Anatomy-Studio.txt', readFileSync(root + 'LICENSE', 'utf8'));
rmSync(root + 'public/sitemap.xml', { force: true });
writeFileSync(root + 'public/robots.txt', 'User-agent: *\nAllow: /\n');
