import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, cp, symlink, readFile, writeFile, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

test('new publication, missing start article, drafts and future content build safely', {timeout:30000}, async () => {
  const fixture = await mkdtemp(path.join(tmpdir(),'guidehollow-publication-'));
  try {
    for (const name of ['src','public','scripts','data/pdf-ocr-fixtures','astro.config.mjs','tsconfig.json','package.json']) await cp(name,path.join(fixture,name),{recursive:true});
    await symlink(path.resolve('node_modules'),path.join(fixture,'node_modules'),'dir');
    const article = path.join(fixture,'src/content/articles/what-is-generative-ai.md');
    const original = await readFile(article,'utf8');
    // Rename a published slug and its explicit editorial links, leaving Start Here to handle its missing selection.
    await writeFile(article,original.replace('slug: "what-is-generative-ai"','slug: "generative-ai-introduction"'));
    // A permalink change must also update explicit editorial cross-links in
    // source posts and static pages, not just the author/about page.
    async function rewriteArticleLinks(dir) {
      for (const entry of await readdir(dir,{withFileTypes:true})) {
        const file = path.join(dir,entry.name);
        if (entry.isDirectory()) await rewriteArticleLinks(file);
        else if (/\.(?:astro|md|ts)$/.test(entry.name)) {
          const source = await readFile(file,'utf8');
          const changed = source.replaceAll('/guides/what-is-generative-ai/','/guides/generative-ai-introduction/');
          if (changed !== source) await writeFile(file,changed);
        }
      }
    }
    await rewriteArticleLinks(path.join(fixture,'src'));
    const collection = path.join(fixture,'src/content/articles');
    for (const [slug,extra] of [['additional-public-guide',''],['private-draft-sentinel','draft'],['future-guide-sentinel','future']]) {
      let content = original.replaceAll('what-is-generative-ai',slug).replace(/^title:.*$/m,`title: ${JSON.stringify(slug)}`);
      if(!extra) content += '\n- [x] Reviewed & approved.\n';
      if(extra==='draft') content=content.replace('draft: false','draft: true');
      if(extra==='future') {
        // Keep synthetic future-article metadata valid regardless of how often
        // the original beginner article is revised.
        content=content.replace(/^publishedDate:.*$/m,'publishedDate: "2999-01-01"')
                       .replace(/^updatedDate:.*$/m,'updatedDate: "2999-01-01"');
      }
      await writeFile(path.join(collection,`${slug}.md`),content);
    }
    // The isolated publication build bypasses npm run build. Generate the same
    // first-party PDF fixtures in the temporary site before Astro's direct build.
    const pdfFixtures = spawnSync(process.execPath,['scripts/generate-pdf-ocr-fixtures.mjs'],{cwd:fixture,encoding:'utf8',timeout:10000});
    assert.equal(pdfFixtures.status,0,`${pdfFixtures.stdout}\n${pdfFixtures.stderr}`);
    const astroPackage = JSON.parse(await readFile('node_modules/astro/package.json','utf8'));
    const build = spawnSync(process.execPath,[path.resolve('node_modules/astro',astroPackage.bin.astro),'build'],{cwd:fixture,encoding:'utf8',timeout:20000});
    assert.equal(build.status,0,`${build.stdout}\n${build.stderr}`);
    const verify = spawnSync(process.execPath,['scripts/verify-build.mjs'],{cwd:fixture,encoding:'utf8'});
    assert.equal(verify.status,0,`${verify.stdout}\n${verify.stderr}`);
    const checklistHtml = await readFile(path.join(fixture,'dist/guides/ai-valid-json-without-inventing-data/index.html'),'utf8');
    const checkboxes = [...checklistHtml.matchAll(/<input\b[^>]*type="checkbox"[^>]*>/g)].map(m=>m[0]);
    assert.equal(checkboxes.length,7);
    assert(checkboxes.every(input=>/aria-label="[^"]+"/.test(input) && input.includes('disabled') && !input.replace(/"[^"]*"/g,'""').includes('checked')));
    assert(checklistHtml.includes('aria-label="Every source item has exactly one expected output record."'));
    const articleOutput = path.join(fixture,'dist/guides/additional-public-guide/index.html');
    const articleHtml = await readFile(articleOutput,'utf8');
    assert.match(articleHtml, /<input[^>]*checked[^>]*aria-label="Reviewed &amp; approved\."/);
    await writeFile(articleOutput,articleHtml.replace(/<h1\b[^>]*>.*?<\/h1>/s,'<h1>Incorrect visible title</h1>'));
    const mismatch = spawnSync(process.execPath,['scripts/verify-build.mjs'],{cwd:fixture,encoding:'utf8'});
    assert.notEqual(mismatch.status,0,'Visible title mismatch must fail even when JSON-LD remains correct');
    assert(mismatch.stderr.includes('matches visible h1'));
    await writeFile(articleOutput,articleHtml);
    const index = JSON.parse(await readFile(path.join(fixture,'dist/search-index.json'),'utf8'));
    assert(index.some(entry => entry.url === '/guides/additional-public-guide/'),'New publications must enter search');
    const home = await readFile(path.join(fixture,'dist/index.html'),'utf8');
    assert(!home.includes('href="/guides/what-is-generative-ai/"'));
    const guides = await readFile(path.join(fixture,'dist/guides/index.html'),'utf8');
    assert(!guides.includes('Decide whether AI fits your task'),'Removed task selections must not produce orphan labels');
    assert(guides.includes('Prepare material before sharing it'),'Remaining task selections should stay usable');
    const prompts = await readFile(path.join(fixture,'dist/prompts/index.html'),'utf8');
    assert(prompts.includes('Compare two prompt versions'));
    assert(prompts.includes('href="/prompts/test-ai-prompts-with-evaluation-dataset/"'));
    const promptPage = await readFile(path.join(fixture,'dist/tools/ai-prompt-builder/index.html'),'utf8');
    assert.match(promptPage,/<fieldset[^>]*\bdisabled(?:\s|>)/,'Prompt inputs must be inert until the local script is ready, preventing no-JS GET submission');
    async function checkOutput(dir) {
      for(const entry of await readdir(dir,{withFileTypes:true})) {
        const file = path.join(dir,entry.name);
        if(entry.isDirectory()) await checkOutput(file);
        else if(/\.(?:html|xml|json|txt)$/.test(file)) {
          const text = await readFile(file,'utf8');
          assert(!/private-draft-sentinel|future-guide-sentinel/.test(text),`Unpublished content leaked to ${file}`);
        }
      }
    }
    await checkOutput(path.join(fixture,'dist'));
    const configFile = path.join(fixture,'src/config.ts');
    const config = await readFile(configFile,'utf8');
    // Synthetic ID/email exist only in this deleted test fixture, never in production configuration.
    const publisher = 'ca-pub-' + '1'.repeat(16);
    await writeFile(configFile,config.replace(/publisherId: '[^']*'/,`publisherId: '${publisher}'`).replace(/contactEmail: '[^']*'/,"contactEmail: 'contact@example.invalid'"));
    const verificationBuild = spawnSync(process.execPath,[path.resolve('node_modules/astro',astroPackage.bin.astro),'build'],{cwd:fixture,encoding:'utf8',timeout:20000});
    assert.equal(verificationBuild.status,0,verificationBuild.stderr);
    const verificationHome = await readFile(path.join(fixture,'dist/index.html'),'utf8');
    const verification404 = await readFile(path.join(fixture,'dist/404.html'),'utf8');
    const verificationSearch = await readFile(path.join(fixture,'dist/search/index.html'),'utf8');
    assert(verificationHome.includes(`name="google-adsense-account" content="${publisher}"`));
    assert(verificationHome.includes(`pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisher}`),'Indexable homepage loads AdSense loader when consent and serving are active');
    assert(!verification404.includes('pagead2.googlesyndication.com'),'404 page must never load AdSense scripts');
    assert(!verificationSearch.includes('pagead2.googlesyndication.com'),'Noindex search page must never load AdSense scripts');
    assert.equal((await readFile(path.join(fixture,'dist/ads.txt'),'utf8')).trim(),`google.com, ${publisher.replace('ca-','')}, DIRECT, f08c47fec0942fa0`);
    const configuredContact = await readFile(path.join(fixture,'dist/contact/index.html'),'utf8');
    assert(configuredContact.includes('mailto:contact@example.invalid'),'Configured private email must be usable');
    assert(!configuredContact.includes('We do not currently publish a private email'));
    const configuredPrivacy = await readFile(path.join(fixture,'dist/privacy-policy/index.html'),'utf8');
    assert(configuredPrivacy.includes('your chosen email provider'));
    await writeFile(configFile,(await readFile(configFile,'utf8')).replace('consentReady: true','consentReady: false'));
    const unsafe = spawnSync(process.execPath,[configFile],{cwd:fixture,encoding:'utf8'});
    assert.notEqual(unsafe.status,0,'Serving without consent readiness must fail closed');
    assert(unsafe.stderr.includes('completed consent setup'));
  } finally { await rm(fixture,{recursive:true,force:true}); }
});
