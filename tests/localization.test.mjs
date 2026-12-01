import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import ts from 'typescript';
import { translate, marathi } from '../src/data/localization.ts';
import { ministers, navigation, pillars, artisanStories, albums } from '../src/data/site.ts';
import { products } from '../src/data/products.ts';

test('Marathi translates hero text and switching to English restores the original', () => {
  assert.equal(translate('mr', 'Woven in Maharashtra.'), 'महाराष्ट्रात विणलेले.');
  assert.equal(translate('mr', 'Worn with pride.'), 'अभिमानाने परिधान केलेले.');
  assert.equal(translate('en', 'Woven in Maharashtra.'), 'Woven in Maharashtra.');
});
test('every landing-page content item has an explicit Marathi translation', () => {
  const copy = [...navigation.map(i=>i.label), ...ministers.flatMap(i=>[i.name,i.role]), ...pillars.flatMap(i=>[i.title,i.body]), ...artisanStories.flatMap(i=>[i.title,i.craft,i.body,i.note]), ...albums.flatMap(i=>[i.title,i.location]), ...products.flatMap(i=>[i.name,i.category])];
  for (const text of copy) assert.ok(marathi[text], `Missing Marathi translation: ${text}`);
});
test('visible static landing-page copy cannot bypass the translation dictionary', () => {
  const source = ts.createSourceFile('App.tsx',fs.readFileSync('src/App.tsx','utf8'),ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
  const components = new Set(['Header','Footer','FooterColumn','Whatsapp','ProductCard','Home','Stat','HeroSlideshow','TextileArt','AlbumArt','SectionHeading','EmptyState','SearchModal','CartDrawer']);
  const invariant = new Set(['MAHATEX','⌘K','ESC','+91 22 2284 5161','info@mahatexhandloom.com']);
  for(const fn of source.statements) if(ts.isFunctionDeclaration(fn)&&components.has(fn.name?.text)) {
    const check = node => {
      if(ts.isJsxText(node)) { const text=node.text.trim().replace(/\s+/g,' '); if(/[A-Za-z]/.test(text)&&!invariant.has(text)) assert.fail(`Untranslated JSX text in ${fn.name.text}: ${text}`); }
      if(ts.isCallExpression(node)&&node.expression.getText(source)==='copy'&&node.arguments[0]&&ts.isStringLiteral(node.arguments[0])) { const text=node.arguments[0].text; if(/[A-Za-z]/.test(text)&&!invariant.has(text)) assert.ok(marathi[text],`Missing Marathi copy: ${text}`); }
      if(ts.isJsxAttribute(node)&&node.name.text==='aria-label'&&node.initializer&&ts.isJsxExpression(node.initializer)) {
        const expression=node.initializer.expression;
        if(expression&&ts.isTemplateExpression(expression)) {
          for(const text of [expression.head.text,...expression.templateSpans.map(span=>span.literal.text)]) assert.ok(!/[A-Za-z]/.test(text), `Untranslated aria-label prefix: ${text}`);
        }
      }
      ts.forEachChild(node,check);
    };check(fn);
  }
});
