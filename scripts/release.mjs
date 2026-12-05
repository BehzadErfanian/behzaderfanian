// Publish prebuilt static output at the existing main-branch root. No settings or DNS changes.
import {cp,readFile,writeFile,readdir,lstat,rm} from 'node:fs/promises';
import {resolve,relative,sep} from 'node:path';
const root=resolve('.');
const manifestFile=resolve(root,'.release-files.json');
const files=[];
async function walk(dir){for(const entry of await readdir(dir,{withFileTypes:true})){const full=resolve(dir,entry.name);if(entry.isDirectory()) await walk(full); else if(entry.isFile())files.push(relative(resolve('dist'),full).split(sep).join('/'));else throw new Error('Unexpected output type');}}
await walk(resolve('dist'));
const reserved=new Set(['.git','.github','src','scripts','public','node_modules','package.json','package-lock.json','astro.config.mjs','tsconfig.json','README.md','DEPLOYMENT.md','ROADMAP.md','.gitignore','.release-files.json']);
function safe(file){const dest=resolve(root,file);const rel=relative(root,dest);if(!rel||rel.startsWith('..')||reserved.has(rel.split(sep)[0])||file.includes('\\'))throw new Error('Unsafe release path: '+file);return dest;}
// Validate the whole manifest before any copy or removal.
files.forEach(safe);
if((await readFile('dist/CNAME','utf8')).trim()!=='behzaderfanian.ir')throw new Error('Domain must remain unchanged');
let old=[];try{old=JSON.parse(await readFile(manifestFile,'utf8'));}catch(error){if(error.code!=='ENOENT')throw error;}
old.forEach(safe);
for(const file of old.filter(file=>!files.includes(file))){const dest=safe(file);try{const stat=await lstat(dest);if(!stat.isFile())throw new Error('Refusing non-file cleanup');await rm(dest);}catch(error){if(error.code!=='ENOENT')throw error;}}
for(const file of files)await cp(resolve('dist',file),safe(file),{recursive:false});
await writeFile(manifestFile,JSON.stringify(files,null,2)+'\n');
console.log(`Prepared ${files.length} static files at the existing Pages root.`);
