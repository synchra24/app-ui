import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
const root=fileURLToPath(new URL('../',import.meta.url));
const read=file=>readFileSync(resolve(root,file),'utf8');

test('ESM is safe to import without browser globals and has the documented API',async()=>{
  const ui=await import('../dist/index.js');
  assert.equal(ui.version,JSON.parse(read('package.json')).version);
  assert.equal(typeof ui.connect,'function');assert.equal(typeof ui.defineComponents,'function');
  assert.doesNotThrow(()=>ui.defineComponents());
  assert.equal(ui.geometry.web.controlHeight,'52px');assert.equal(ui.geometry.mobile.controlHeight,'42px');
  assert.notEqual(ui.geometry.web.fieldRadius,ui.geometry.mobile.fieldRadius);
});
test('all npm exports and type declarations exist',()=>{
  const pkg=JSON.parse(read('package.json'));
  for(const value of Object.values(pkg.exports))for(const path of typeof value==='string'?[value]:Object.values(value))assert.ok(existsSync(resolve(root,path)),path);
  assert.equal(pkg.name,'@synchra24/app-ui');
  assert.ok(read('dist/synchra-app-ui.js').includes('SynchraAppUI'));
});
test('component manifest covers actual definitions and documents events',()=>{
  const manifest=JSON.parse(read('custom-elements.json'));
  const declarations=manifest.modules.flatMap(m=>m.declarations);
  assert.equal(declarations.length,35);
  const source=read('src/index.js')+read('src/widget-components.js')+read('src/feedback-components.js')+read('src/editor-component.js')+read('src/sheet-component.js');
  for(const declaration of declarations){assert.ok(source.includes(`"${declaration.tagName}"`)||source.includes(`'${declaration.tagName}'`),declaration.tagName);assert.ok(declaration.description);}
  assert.ok(declarations.find(d=>d.tagName==='s24-input').events.some(e=>e.name==='s24-change'));
});
test('running library fonts are embedded and do not contact external hosts',()=>{
  const fonts=read('src/fonts.js');
  assert.ok(fonts.includes('data:font/woff2;base64,'));
  assert.equal(/url\(https?:/i.test(fonts),false);
});
test('release documentation covers integration, native fallback and AI use',()=>{
  for(const file of ['README.md','docs/API.md','docs/AI-AGENT.md','docs/DEVELOPMENT.md','FONT-SOURCES.md'])assert.ok(read(file).length>500,file);
  assert.ok(read('docs/API.md').includes('inputEditor'));
  assert.ok(read('.storybook/preview.js').includes('platform'));
});

test('Google icon catalog is the offline native Rounded 300 catalog', async()=>{
 const {coreIcon,materialIcon,catalogCount}=await import('../src/material-symbols.js');
 assert.equal(catalogCount,6492);
 for(const name of ['add','keyboard_hide','format_list_bulleted','visibility'])assert.match(coreIcon(name),/^<svg/);
 assert.equal(await materialIcon('calendar_month'),coreIcon('msCalendarMonth'));
 assert.match(await materialIcon('account_balance'),/^<svg/);
 assert.equal(await materialIcon('does_not_exist'),'');
});
