import {published} from '@/lib/knowledge';
export async function GET(){
  return Response.json((await published()).map(p=>({slug:p.id,title:p.data.title,description:p.data.description,
    pubDate:p.data.pubDate.toISOString(),category:p.data.category,readingTime:p.minutes,cluster:p.key,label:p.label})));
}
