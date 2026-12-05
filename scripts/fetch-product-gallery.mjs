// Run explicitly on the owner's computer, not in the normal build or CI.
// Fetch only public official Tozin Sadr product photos. Never import internal documents.
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import sharp from 'sharp';
const models=[
  {
    "slug": "70-vista-pl",
    "file": "vista-70-plus",
    "name": "Vista 70 Plus",
    "match": "vista|ویستا",
    "fallback": "https://sadrgroup.ir/wp-content/uploads/2025/09/Tozin-Sadr-vistapl70-2--150x150.jpg"
  },
  {
    "slug": "lsg-19",
    "file": "lsg-19",
    "name": "LSG 19",
    "match": "lsg\\s*[- ]?19",
    "fallback": "https://sadrgroup.ir/wp-content/uploads/2025/09/Tozin-Sadr-LSG19-3--150x150.jpg"
  },
  {
    "slug": "t-plus",
    "file": "t-plus",
    "name": "T Plus",
    "match": "t\\s*[- ]?plus|تی پلاس",
    "fallback": "https://sadrgroup.ir/wp-content/uploads/2025/09/Tozin-Sadr-Tplus-2--150x150.jpg"
  },
  {
    "slug": "lsg-24-d",
    "file": "lsg-24d",
    "name": "LSG 24D",
    "match": "lsg\\s*[- ]?24\\s*[- ]?d",
    "fallback": "https://sadrgroup.ir/wp-content/uploads/2025/05/LSG24D-Side-45-2-2-150x150.jpg"
  },
  {
    "slug": "kara-2000",
    "file": "kara-2000",
    "name": "Kara 2000",
    "match": "kara\\s*[- ]?2000|کارا\\s*[- ]?[۲2][۰0][۰0][۰0]"
  }
];

const dest=resolve('public/assets/projects/scale-product-design');
await mkdir(dest,{recursive:true});
const allowed=url=>{const u=new URL(url);return u.protocol==='https:' && ['sadrgroup.ir','www.sadrgroup.ir'].includes(u.hostname) && !u.username && !u.password;};
const decode=s=>s.replace(/&amp;/gi,'&').replace(/&#38;/gi,'&').replace(/&#x26;/gi,'&').replace(/&quot;/gi,'"').replace(/&#39;/gi,"'");
function attrs(tag){const out={};for(const m of tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g))out[m[1].toLowerCase()]=decode(m[2]??m[3]??m[4]);return out;}
async function request(url){
 if(!allowed(url))throw Error('Non-official URL rejected');
 const res=await fetch(url,{headers:{'User-Agent':'Mozilla/5.0 (compatible; PortfolioGallery/1.0)','Accept':'text/html,image/*,*/*'},redirect:'follow',signal:AbortSignal.timeout(20000)});
 if(!allowed(res.url)||!res.ok)throw Error('HTTP '+res.status+' '+url);
 return res;
}
async function convert(bytes,out){
 const input=sharp(bytes,{limitInputPixels:40000000});const meta=await input.metadata();
 if(!meta.width||!meta.height||meta.width<150||meta.height<150)throw Error('Invalid or undersized image');
 const rendered=await input.rotate().resize(800,800,{fit:'contain',background:'#f5f5f5',withoutEnlargement:false}).flatten({background:'#f5f5f5'}).webp({quality:86}).toBuffer();
 await writeFile(out,rendered);
}
let failures=0;
for(const model of models){
 const out=resolve(dest,model.file+'.webp');
 try{const bytes=await readFile(out);const meta=await sharp(bytes).metadata();if(meta.format==='webp'&&meta.width===800&&meta.height===800){console.log('KEEP '+model.name+' (existing local image)');continue;}}catch{}
 const page='https://sadrgroup.ir/product/'+model.slug+'/';
 let candidates=[];
 try{
  const html=await(await request(page)).text();
  const metas=[...html.matchAll(/<meta\b[^>]*>/gi)].map(m=>attrs(m[0]));
  const title=metas.find(m=>m.property==='og:title')?.content??html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]??'';
  if(!new RegExp(model.match,'i').test(title))throw Error('Product title does not match '+model.name);
  const images=[...html.matchAll(/<img\b[^>]*>/gi)].map(m=>attrs(m[0]));
  for(const image of images.filter(a=>/\bwp-post-image\b/.test(a.class??''))){candidates.push(image['data-large_image'],image['data-src'],image.src);}
  for(const meta of metas.filter(m=>m.property==='og:image'||m.property==='og:image:secure_url'))candidates.push(meta.content);
  for(const image of images.filter(a=>new RegExp(model.match,'i').test(a.alt??'')&&/\/wp-content\/uploads\//i.test(a.src??'')))candidates.push(image['data-large_image'],image.src);
 }catch(err){console.warn('PAGE '+model.name+': '+err.message);}
 if(model.fallback)candidates.push(model.fallback);
 candidates=[...new Set(candidates.filter(Boolean).map(u=>{try{return new URL(u,page).href;}catch{return '';}}).filter(u=>u&&allowed(u)&&new URL(u).pathname.includes('/wp-content/uploads/')))];
 let done=false;
 for(const url of candidates){
  // Try a full-resolution version of a WordPress thumbnail first, only if it actually resolves.
  const original=url.replace(/-\d+x\d+(?=\.[a-z]+(?:\?|$))/i,'');
  for(const candidate of [...new Set([original,url])]){
   try{const res=await request(candidate);const bytes=Buffer.from(await res.arrayBuffer());await convert(bytes,out);console.log('OK '+model.name+' <- '+candidate);if(/-\d+x\d+(?=\.[a-z]+(?:\?|$))/i.test(candidate))console.warn('Review thumbnail quality for '+model.name);done=true;break;}catch(err){console.warn('IMAGE '+model.name+': '+err.message);}
  }
  if(done)break;
 }
 if(!done){failures++;console.error('MISSING '+model.name+'; obtain the official product photo from '+page+' and save an 800x800 WebP at '+out);}
}
if(failures){console.error(failures+' official product image(s) missing. Do not release until resolved.');process.exitCode=1;}else{console.log('Five official product gallery assets ready for visual review.');}
