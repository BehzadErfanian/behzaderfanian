import assert from 'node:assert/strict';
import {buildConsultingMessage} from '../src/data/consulting-message.mjs';
for(const [template,values] of [['سلام\nنام من:\nکسب‌وکار / سازمان:\nخلاصهٔ مسئله:\nزمان مناسب برای ارتباط:',['علی','شرکت & همکاران','خط اول\nخط دوم + ۱۰۰٪','شنبه']],['Hello\nMy name:\nBusiness / organization:\nThe challenge:\nA suitable time to connect:',[' Jane ','A & B','Line 1\nLine 2 + 100%','']]]){
 const filled=buildConsultingMessage(template,values);
 for(const value of values.filter(v=>v.trim())) assert.ok(filled.includes(value.trim()));
 const url=new URL('https://wa.me/989126154385');url.searchParams.set('text',filled);assert.equal(url.searchParams.get('text'),filled);
 assert.equal(buildConsultingMessage(template,['','','','']),template,'Empty inquiry retains default template');
}
import {readFile,readdir,stat} from 'node:fs/promises';
import {resolve,dirname,relative,sep} from 'node:path';
const root=resolve('dist');
const files=[];
async function walk(dir){for(const e of await readdir(dir,{withFileTypes:true})){const f=resolve(dir,e.name);if(e.isDirectory())await walk(f);else files.push(f);}}
await walk(root);
let pages=0,links=0;
const canonicalUrls=new Set(),titles=new Set(),descriptions=new Set();
const siteOrigin='https://behzaderfanian.ir';
for(const file of files.filter(f=>f.endsWith('.html'))){
 const html=await readFile(file,'utf8'); pages++;
 const is404=file===resolve(root,'404.html'); const english=file.includes(`${resolve(root,'en')}`);
 assert.match(html,new RegExp(`<html[^>]*lang="${english?'en':'fa'}"`),file+' language');
 assert.match(html,new RegExp(`dir="${english?'ltr':'rtl'}"`),file+' direction');
 assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1,file+' h1');
 if(is404){assert.match(html,/name="robots" content="noindex,follow"/);assert.doesNotMatch(html,/rel="canonical"/);}
 else {
  const route='/'+relative(root,file).split(sep).join('/').replace(/index\.html$/,'');
  const expected=siteOrigin+route;
  const faRoute=english?route.replace(/^\/en\//,'/'):route;
  const enRoute='/en'+faRoute;
  const canonical=html.match(/rel="canonical" href="([^"]+)"/)?.[1];
  assert.equal(canonical,expected,file+' self canonical');
  for(const [language,url] of [['fa',siteOrigin+faRoute],['en',siteOrigin+enRoute],['x-default',siteOrigin+faRoute]]){
   assert.equal(html.match(new RegExp('rel="alternate" hreflang="'+language+'" href="([^"]+)"'))?.[1],url,file+' '+language+' alternate');
  }
  const title=html.match(/<title>([^<]+)<\/title>/)?.[1],description=html.match(/name="description" content="([^"]+)"/)?.[1];
  assert.ok(title?.trim(),file+' title');assert.ok(description?.trim(),file+' description');
  assert.ok(!titles.has(title),file+' duplicate title');titles.add(title);
  assert.ok(!descriptions.has(description),file+' duplicate description');descriptions.add(description);
  assert.equal(html.match(/property="og:url" content="([^"]+)"/)?.[1],expected,file+' OG URL');
  const rawSchema=html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
  assert.ok(rawSchema,file+' structured data');const schema=JSON.parse(rawSchema);assert.equal(schema.url,expected);assert.equal(schema.inLanguage,english?'en':'fa');
  assert.ok(!canonicalUrls.has(canonical),file+' duplicate canonical');canonicalUrls.add(canonical);
 }
 assert.doesNotMatch(html,/fonts\.googleapis|googletagmanager|google-analytics|localhost|TODO|Lorem ipsum/);
 for(const m of html.matchAll(/(?:href|src)="([^"#]+)(?:#[^"]*)?"/g)){
  const url=m[1].replaceAll('&amp;','&');
  if(url.startsWith('https://wa.me/')){assert.equal(new URL(url).pathname,'/989126154385');assert.ok(new URL(url).searchParams.get('text')?.length);links++;continue;}
  if(/^(https?:|mailto:|data:)/.test(url))continue;
  const target=resolve(url.startsWith('/')?root:dirname(file),url.replace(/^\//,''));
  let targetStat;try{targetStat=await stat(target);}catch{throw new Error(`Broken link ${url} in ${file}`);}
  if(targetStat.isDirectory())await stat(resolve(target,'index.html'));
  links++;
 }
 const canonical=html.match(/rel="canonical" href="([^"]+)"/)?.[1];
 if(canonical){const expected='https://behzaderfanian.ir'+(english?'/en/':'/');assert.ok(canonical.startsWith(expected));const alternate=html.match(new RegExp(`hreflang="${english?'fa':'en'}" href="([^"]+)"`))?.[1];assert.ok(alternate);const counterpart=resolve(root,new URL(alternate).pathname.replace(/^\//,''),'index.html');await stat(counterpart);}
}
assert.equal(pages,103,'102 bilingual pages plus 404');
assert.equal((await readFile(resolve(root,'CNAME'),'utf8')).trim(),'behzaderfanian.ir');
await stat(resolve(root,'.nojekyll'));
const sitemapIndex=await readFile(resolve(root,'sitemap-index.xml'),'utf8');
 assert.match(sitemapIndex,/https:\/\/behzaderfanian\.ir\/sitemap-0\.xml/);
 const sitemap=await readFile(resolve(root,'sitemap-0.xml'),'utf8');
 const sitemapUrls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
 assert.deepEqual(sitemapUrls.sort(),[...canonicalUrls].sort(),'Sitemap exactly matches indexable canonical pages');
 assert.equal(await readFile(resolve(root,'sitemap.xml'),'utf8'),sitemap,'Legacy sitemap preserved');
 assert.match(await readFile(resolve(root,'robots.txt'),'utf8'),/Sitemap: https:\/\/behzaderfanian\.ir\/sitemap\.xml/);
const home=await readFile(resolve(root,'index.html'),'utf8');
for(const anchor of ['home','about','expertise','work','contact']) assert.ok(home.includes(`id="${anchor}"`),'Legacy anchor '+anchor);
for(const languageRoot of ['', 'en/']) {
 const homePage=await readFile(resolve(root,languageRoot,'index.html'),'utf8');
 assert.equal((homePage.match(/class="service-card"/g)||[]).length,6,'Six primary home services');
 assert.ok(homePage.indexOf('id="expertise"')<homePage.indexOf('id="work"'),'Services before portfolio');
 const serviceCatalog=await readFile(resolve(root,languageRoot,'services/index.html'),'utf8');
 assert.equal((serviceCatalog.match(/class="service-card"/g)||[]).length,9,'Nine services, existing routes preserved');
 const advisory=await readFile(resolve(root,languageRoot,'services/client-side-advisory/index.html'),'utf8');
 assert.match(advisory,/۱۲ تا ۱۳ سال|12 to 13 years/,'Client-side experience');
 assert.match(advisory,/https:\/\/wa\.me\//,'Advisory WhatsApp CTA');
 const consulting=await readFile(resolve(root,languageRoot,'consulting/index.html'),'utf8');
 assert.match(consulting,/services\/client-side-advisory\//,'Consulting link to advisory');
 assert.match(consulting,/<section[^>]*class="consulting-intro-grid"[^>]*aria-labelledby="consulting-title"/,'Full-width consulting introduction');
 assert.match(consulting,/<h1[^>]*id="consulting-title"/);
 assert.match(consulting,/<img[^>]*class="consulting-intro-portrait"[^>]*src="\/assets\/consulting-portrait\.webp"/,'Dedicated consulting portrait layout');
 assert.match(consulting,/<form[^>]*id="consulting-message-form"[^>]*action="https:\/\/wa\.me\/989126154385"[^>]*method="get"[^>]*target="_blank"/,'WhatsApp-only form destination');
 for(const id of ['consulting-name','consulting-business','consulting-challenge','consulting-time']){
  assert.match(consulting,new RegExp('<label[^>]*for="'+id+'"'));
  assert.match(consulting,new RegExp('<(?:input|textarea)[^>]*id="'+id+'"[^>]*data-consulting-field'));
 }
 assert.match(consulting,/<textarea[^>]*id="consulting-challenge"/);
 const formMarkup=consulting.match(/<form[^>]*id="consulting-message-form"[^>]*>[\s\S]*?<\/form>/)?.[0]||'';
 assert.deepEqual([...formMarkup.matchAll(/<(?:input|textarea|button|select)\b[^>]*\bname="([^"]+)"/g)].map(m=>m[1]),['text'],'Only message text submitted');
 assert.match(consulting,/<button[^>]*type="submit"[^>]*data-whatsapp="consulting"/);

 const learning=await readFile(resolve(root,languageRoot,'learning/index.html'),'utf8');
 assert.equal((learning.match(/class="course-card"/g)||[]).length,20,'All 20 courses must be present');
 assert.equal((learning.match(/Listed as ongoing|در پروفایل: در حال تحصیل/g)||[]).length,1,'Only AI remains listed as ongoing');
 assert.match(learning,/T-SQL Programming 2022/);
 assert.match(learning,/350|۳۵۰/);
 assert.match(learning,/300|۳۰۰/);
 const catalog=await readFile(resolve(root,languageRoot,'projects/index.html'),'utf8');
 assert.equal((catalog.match(/class="portfolio-card"/g)||[]).length,3,'Three featured case studies');
 assert.equal((homePage.match(/class="portfolio-card"/g)||[]).length,3,'Three featured cases on home');
 assert.equal((catalog.match(/data-experience-area=/g)||[]).length,7,'Seven experience areas');
 assert.equal((homePage.match(/data-experience-area=/g)||[]).length,7,'Seven experience areas on home');
 const expectedProjects=["scale-product-design","electronics-firmware","sadr-scales","sadr-pos-scale-sdk","sadr-pos-scale","sadr-scales-integration","sadr-costing","sadr-production","sadr-retail-platform","sadr-scale-simulator","sadr-pos-integration-lab","sadr-scale-file-lab","pos-protocol-lab","sadr-license-manager","sadr-scale-manager","sadr-rfid-checkout","navexa","navakhodro-crm","sadr-payamgostar","navakhodro-marketing","pikapak-analytics","business-analytics-okr","technical-training"];
 const seen=[];
 for(const id of ["consulting-experience","business-systems","product-engineering","software-technology","operations","data-marketing","training-enablement"]){
  const route='projects/areas/'+id+'/';
  const areaPage=await readFile(resolve(root,languageRoot,route,'index.html'),'utf8');
  assert.ok(catalog.includes('/'+languageRoot+route),'Area linked from catalog '+id);
  assert.ok(homePage.includes('/'+languageRoot+route),'Area linked from home '+id);
  assert.match(areaPage,/https:\/\/wa\.me\//,'Area consulting CTA');
  if(id==='operations'){
   for(const term of (languageRoot?['Assembly sequence and bill of materials','Work scheduling and production instructions','Process and form design, test follow-up','Training and knowledge transfer']:['تعریف روند مونتاژ و ساختار محصول','زمان‌بندی کار و دستورالعمل‌های تولید','طراحی فرایند، فرم‌ها و پیگیری آزمون','آموزش و انتقال روش کار'])){
    assert.ok(areaPage.includes(term),'Manufacturing experience: '+term);
   }
  }
  for(const match of areaPage.matchAll(/data-area-project="([^"]+)"/g)){
   const projectSlug=match[1];seen.push(projectSlug);
   assert.ok(areaPage.includes('/'+languageRoot+'projects/'+projectSlug+'/'),'Original project linked '+projectSlug);
   const detail=await readFile(resolve(root,languageRoot,'projects/'+projectSlug,'index.html'),'utf8');
   assert.ok(detail.includes('/'+languageRoot+route),'Original project linked back to area '+projectSlug);
  }
 }
 assert.deepEqual(seen.sort(),expectedProjects.sort(),'All 23 projects assigned exactly once');
 for(const featured of ['scale-product-design','sadr-scales','navakhodro-crm']){
  const href='/'+languageRoot+'projects/'+featured+'/';
  assert.ok(homePage.includes(href),'Featured project linked on home: '+featured);
  assert.ok(catalog.includes(href),'Featured project linked in catalog: '+featured);
 }
 const consultingArea=await readFile(resolve(root,languageRoot,'projects/areas/consulting-experience/index.html'),'utf8');
 assert.match(consultingArea,/لوازم آرایشی|cosmetics retail/i);
 assert.match(consultingArea,/کاغذ و لیبل|paper and label sales/i);
 assert.match(consultingArea,/ساختمان|construction/i);
 assert.ok(consulting.includes('/'+languageRoot+'projects/areas/consulting-experience/'),'Consulting track record linked from consulting page');
 const experience=await readFile(resolve(root,languageRoot,'experience/index.html'),'utf8');
 assert.equal((experience.match(/class="career-entry"/g)||[]).length,7,'All seven roles must be present');
 const crm=await readFile(resolve(root,languageRoot,'projects/navakhodro-crm/index.html'),'utf8');
 assert.match(crm,/۵۰|50/,'CRM direct user count');
 assert.match(crm,/۱۵۰|150/,'CRM organization size');
 for(const image of ['lead-registration','follow-up-dashboard','sales-workflow']){assert.match(crm,new RegExp(image+'\\.webp'));await stat(resolve(root,'assets/projects/navakhodro-crm/'+image+'.webp'));}
 assert.match(experience,/navakhodro-crm/,'CRM linked from career');
 assert.match(experience,/sadr-payamgostar/,'PayamGostar linked from career');
 const payam=await readFile(resolve(root,languageRoot,'projects/sadr-payamgostar/index.html'),'utf8');
 assert.match(payam,/پیام‌گستر|PayamGostar/);
 assert.match(payam,/سپیدار|Sepidar/);
 assert.match(payam,/نقش من توسعه نرم‌افزار CRM یا موتور گردش کار از ابتدا نبود|I did not develop the CRM or workflow engine from scratch/,'Vendor platform attribution');
 for(const image of ['organizational-forms','workflow-designer','financial-sync','after-sales-form']){
  assert.ok(payam.includes('/assets/projects/sadr-payamgostar/'+image+'.webp'),'PayamGostar gallery '+image);
  await stat(resolve(root,'assets/projects/sadr-payamgostar/'+image+'.webp'));
 }
 const systemsService=await readFile(resolve(root,languageRoot,'services/digital-transformation/index.html'),'utf8');
 assert.ok(systemsService.includes('/'+languageRoot+'projects/sadr-payamgostar/'),'PayamGostar linked from systems service');
 await stat(resolve(root,languageRoot,'projects/electronics-firmware/index.html'));
 const costingPage=await readFile(resolve(root,languageRoot,'projects/sadr-costing/index.html'),'utf8');
 const productionPage=await readFile(resolve(root,languageRoot,'projects/sadr-production/index.html'),'utf8');
 for(const page of [costingPage,productionPage]){
  assert.match(page,/C#\s*(?:و|\/)?\s*\.NET/,'Bespoke .NET application');
  assert.match(page,/فقط‌خواندنی|read-only/i,'Sepidar read-only boundary');
  assert.match(page,/BOM/,'Multi-level material structure');
 }
 assert.match(costingPage,/قطعات خدماتی|service-parts/i);
 assert.match(costingPage,/آفلاین|offline/i);
 assert.match(productionPage,/کنترل کیفیت|quality control/i);
 assert.match(productionPage,/RFQ/);
 assert.match(productionPage,/آینده|future development/i,'Do not claim future production execution as delivered');
 // Phase 6: all existing technology routes and documented capability/status boundaries.
 for(const slug of ["sadr-pos-scale","sadr-pos-scale-sdk","sadr-scales-integration","sadr-retail-platform","sadr-rfid-checkout","sadr-scale-manager","sadr-license-manager","navexa","sadr-scale-simulator","sadr-pos-integration-lab","sadr-scale-file-lab","pos-protocol-lab"]){
  const html=await readFile(resolve(root,languageRoot,'projects/'+slug+'/index.html'),'utf8');
  assert.ok(html.includes('/'+languageRoot+'projects/areas/software-technology/'),'Technology area backlink '+slug);
 }
 const sdkPage=await readFile(resolve(root,languageRoot,'projects/sadr-pos-scale-sdk/index.html'),'utf8');
 assert.match(sdkPage,/0\.2\.9/);assert.match(sdkPage,/0\.1\.5/);assert.match(sdkPage,/Preview/i);
 const retailPage=await readFile(resolve(root,languageRoot,'projects/sadr-retail-platform/index.html'),'utf8');
 assert.match(retailPage,/SQLite/);assert.match(retailPage,/Android/);
 const posLab=await readFile(resolve(root,languageRoot,'projects/sadr-pos-integration-lab/index.html'),'utf8');
 assert.match(posLab,/5\.2\.1/);
 const pika=await readFile(resolve(root,languageRoot,'projects/pikapak-analytics/index.html'),'utf8');
 assert.match(pika,/سمپلینگ|product-sampling/i);
 assert.match(pika,/رایگان|free of charge/i);
 assert.match(pika,/علایق|interests/i);
 const dataArea=await readFile(resolve(root,languageRoot,'projects/areas/data-marketing/index.html'),'utf8');
 for(const term of ['Google Analytics','Google Ads','Power BI','IBM']) assert.ok(dataArea.includes(term),'Marketing experience '+term);
 assert.match(dataArea,/عامل‌های هوش مصنوعی|AI agents/i);
 const analytics=await readFile(resolve(root,languageRoot,'projects/business-analytics-okr/index.html'),'utf8');
 assert.match(analytics,/ابزار جاری من نیستند|no longer my current tools/i);
 assert.match(consultingArea,/قطعات یدکی خودرو|automotive spare-parts/i);
 for(const slug of ['data-driven-marketing','data-bi','ai-automation']){
  const page=await readFile(resolve(root,languageRoot,'services/'+slug+'/index.html'),'utf8');
  assert.ok(page.includes('/'+languageRoot+'projects/areas/data-marketing/'),'Service link to data experience '+slug);
 }
 const management=await readFile(resolve(root,languageRoot,'projects/areas/business-systems/index.html'),'utf8');
 assert.match(management,/ساختار سازمانی|Organizational structure/i);
 assert.match(management,/مدیریت پیمانکاران|Contractor management/i);
 const trainingArea=await readFile(resolve(root,languageRoot,'projects/areas/training-enablement/index.html'),'utf8');
 assert.match(trainingArea,/آموزش کارکنان تولید|Production staff training/i);
 assert.match(trainingArea,/آموزش کاربران سیستم‌های سازمانی|Business-system user training/i);
 const trainingService=await readFile(resolve(root,languageRoot,'services/training/index.html'),'utf8');
 assert.ok(trainingService.includes('/'+languageRoot+'projects/areas/training-enablement/'));
 const productPage=await readFile(resolve(root,languageRoot,'projects/scale-product-design/index.html'),'utf8');
 assert.equal((productPage.match(/data-product-model=/g)||[]).length,5,'Five actual products');
 for(const model of [{"file":"vista-70-plus","url":"https://sadrgroup.ir/product/70-vista-pl/"},{"file":"lsg-19","url":"https://sadrgroup.ir/product/lsg-19/"},{"file":"t-plus","url":"https://sadrgroup.ir/product/t-plus/"},{"file":"lsg-24d","url":"https://sadrgroup.ir/product/lsg-24-d/"},{"file":"kara-2000","url":"https://sadrgroup.ir/product/kara-2000/"}]) {
  assert.ok(productPage.includes('/assets/projects/scale-product-design/'+model.file+'.webp'),'Product photo '+model.file);
  assert.ok(productPage.includes(model.url),'Official source '+model.file);
  await stat(resolve(root,'assets/projects/scale-product-design/'+model.file+'.webp'));
 }
}
console.log(`Verified ${pages} pages and ${links} asset/navigation links, language pairs, WhatsApp messages, domain and legacy anchors.`);
