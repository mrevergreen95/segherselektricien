import {getCollection, type CollectionEntry} from 'astro:content';
import {services,locations,serviceCategories} from './data';
import {topics} from './topics';
const clean=(s:string)=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const day=(d:Date)=>d.toLocaleDateString('sv-SE',{timeZone:'Europe/Amsterdam'});
function enrich(p:CollectionEntry<'blog'>){
  const {title,description,category,serviceSlugs=[],locationSlugs=[]}=p.data;
  const headline=clean(title), meta=clean(category+' '+description), text=` ${headline} ${meta} `;
  const candidates=topics.filter(row=>services.some(s=>row[3].split(' ').includes(s.slug)));
  const topic=[headline,meta].map(t=>candidates.map(row=>({row,at:t.search(new RegExp(row[2]))})).filter(x=>x.at>=0).sort((a,b)=>a.at-b.at)[0]?.row).find(Boolean);
  const ranked=services.map(s=>{
    const terms=clean(s.name).split(' ').filter(x=>x.length>3 && !/^(plaatsen|aanleggen|installeren|vervangen|aansluiten|controleren|verhelpen)$/.test(x));
    const index=topic?.[3].split(' ').indexOf(s.slug)??-1;
    const score=serviceSlugs.includes(s.slug)?100:headline.includes(clean(s.name))?90:index>=0?60-index:terms.length && terms.every(t=>headline.includes(t))?40:0;
    return {s,score};
  }).filter(x=>x.score).sort((a,b)=>b.score-a.score).slice(0,3).map(x=>x.s);
  const towns=locations.filter(l=>locationSlugs.includes(l.slug)||text.includes(` ${clean(l.name)} `));
  const cat=serviceCategories.find(c=>c.slug===ranked[0]?.category);
  const key=topic?.[0]??cat?.slug??'advies';
  const label=topic?.[1]??cat?.name??'Praktisch advies';
  const intro=topic?.[4]??(cat?`Lees welke voorbereidingen en keuzes bij ${label.toLowerCase()} een verschil maken.`:'Praktische antwoorden op vragen over de voorbereiding, uitvoering en kosten van je project.');
  const words=(p.body??'').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').match(/[\p{L}\p{N}]+/gu)?.length??0;
  return {...p,key,label,intro,ranked,towns,words,minutes:Math.max(3,Math.round(words/220))};
}
export type Post=ReturnType<typeof enrich>;
export async function published(){
  const today=day(new Date());
  return (await getCollection('blog')).filter(p=>!p.data.draft && day(p.data.pubDate)<=today)
    .sort((a,b)=>+b.data.pubDate-+a.data.pubDate||a.id.localeCompare(b.id)).map(enrich);
}
export function archives(posts:Post[]){
  const keys=[...new Set(posts.map(p=>p.key))];
  return ['',...keys].flatMap(key=>{
    const group=key?posts.filter(p=>p.key===key):posts;
    const pages=Math.max(1,Math.ceil(group.length/12));
    const base=key?`/blog/categorie/${key}/`:'/blog/';
    const urls=Array.from({length:pages},(_,i)=>i?`${base}page/${i+1}/`:base);
    return urls.map((url,i)=>({url,urls,key,i,items:group.slice(i*12,i*12+12)}));
  });
}
