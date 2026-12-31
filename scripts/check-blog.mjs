import {readFileSync as read,readdirSync as names,existsSync as exists,statSync} from 'node:fs';
import {load} from 'js-yaml';
import {parse} from 'parse5';
import assert from 'node:assert/strict';
const dir='src/content/blog/', ids=new Set(),titles=new Set(), visible=[];
const day=d=>d.toLocaleDateString('sv-SE',{timeZone:'Europe/Amsterdam'});
for(const file of names(dir).filter(x=>x.endsWith('.md'))){
  const slug=file.slice(0,-3),id=slug.toLowerCase();
  assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)&&!ids.has(id)&&!['page','categorie'].includes(id),`Slugconflict: ${file}`);ids.add(id);
  const raw=read(dir+file,'utf8').replace(/\r\n/g,'\n');
  const parts=raw.match(/^---\n([\s\S]*?)\n---\s*\n([\s\S]*)$/);assert(parts,`Frontmatter: ${file}`);
  const data=load(parts[1]);
  for(const key of ['title','category','description'])assert(typeof data?.[key]==='string'&&data[key].trim(),`${file}: ${key}`);
  const title=data.title.trim().toLowerCase().replace(/\s+/g,' ');assert(!titles.has(title),`Dubbele titel: ${file}`);titles.add(title);
  assert(data.pubDate&&Number.isFinite(+new Date(data.pubDate)),`Publicatiedatum: ${file}`);
  assert(parts[2].trim()&&!/\[(?:placeholder|afbeelding|image|foto|insert|vul hier|todo|\.\.\.)(?:[ :][^\]]*)?\](?!\()|\{\{[^}]+\}\}/i.test(raw),`Inhoud of placeholder: ${file}`);
  if(!data.draft&&day(new Date(data.pubDate))<=day(new Date()))visible.push(slug);
}
if(process.argv.includes('--dist')){
 const feed=JSON.parse(read('dist/blog.json','utf8')), sitemap=read('dist/sitemap.xml','utf8');
 assert.deepEqual(feed.map(p=>p.slug).sort(),visible.sort());
 const pages=new Set(['/blog/']);
 for(const row of feed){pages.add(`/blog/${row.slug}/`);pages.add(`/blog/categorie/${row.cluster}/`)}
 for(const base of [...pages].filter(x=>x==='/blog/'||x.includes('/categorie/'))){
   const n=base==='/blog/'?feed.length:feed.filter(x=>base===`/blog/categorie/${x.cluster}/`).length;
   for(let i=2;i<=Math.ceil(n/12);i++)pages.add(`${base}page/${i}/`);
 }
 for(const path of pages){
   const html=read(`dist${path}index.html`,'utf8');
   const canonical=html.match(/<link rel="canonical" href="([^"]+)"/)[1];
   const url=new URL(canonical);assert(url.pathname===path&&sitemap.includes(`<loc>${canonical}</loc>`),path);
   function visit(node,inside=false){
     const attrs=Object.fromEntries((node.attrs??[]).map(x=>[x.name,x.value]));
     inside=inside||['main','article'].includes(node.tagName);
     if(inside&&node.tagName==='a'&&attrs.href){
       const dest=new URL(attrs.href,url);
       if(dest.hostname.replace(/^www\./,'')===url.hostname.replace(/^www\./,'')){
         const local='dist'+decodeURIComponent(dest.pathname);
         assert(exists(local+'/index.html')||(exists(local)&&statSync(local).isFile()),`${path}: ${dest.pathname}`);
       }
     }
     for(const child of node.childNodes??[])visit(child,inside);
   }
   visit(parse(html));
   if(visible.includes(path.split('/')[2]))assert(html.includes('"@type":"BlogPosting"')&&html.includes('"mainEntityOfPage":"'+canonical+'"'),path);
 }
 console.log(`${feed.length} artikelen, ${pages.size} routes gecontroleerd`);
}
