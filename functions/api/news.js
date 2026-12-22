const FEEDS = [
  { url: 'https://feeds.feedburner.com/TheHackersNews', source: 'The Hacker News' },
  { url: 'https://www.bleepingcomputer.com/feed/', source: 'BleepingComputer' },
  { url: 'https://krebsonsecurity.com/feed/', source: 'Krebs on Security' },
  { url: 'https://www.darkreading.com/rss.xml', source: 'Dark Reading' },
  { url: 'https://www.securityweek.com/feed/', source: 'SecurityWeek' },
  { url: 'https://therecord.media/feed', source: 'The Record' }
];
const rules = [
  ['Vulnerabilities', /\b(cve-|vulnerab|zero.day|patch|exploit|flaw)\b/i],
  ['Malware & ransomware', /\b(ransomware|malware|trojan|botnet|spyware|wiper)\b/i],
  ['Cloud security', /\b(cloud|aws|azure|gcp|kubernetes|container)\b/i],
  ['AI security', /\b(artificial intelligence|\bai\b|machine learning|llm|prompt injection)\b/i],
  ['Threats & breaches', /\b(breach|attack|phishing|hacker|threat|intrusion|data leak)\b/i],
  ['Policy & industry', /\b(policy|regulation|government|law|industry)\b/i]
];
function decode(s=''){return s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1').replace(/<[^>]+>/g,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/\s+/g,' ').trim();}
function tag(xml,name){const m=xml.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${name}>`,'i'));return m?decode(m[1]):'';}
function category(text){return rules.find(([,re])=>re.test(text))?.[0]||'Research';}
export async function onRequestGet(){
 const results=await Promise.all(FEEDS.map(async feed=>{try{const res=await fetch(feed.url,{headers:{'user-agent':'CyberSecDaily/1.0 RSS reader'},cf:{cacheTtl:600,cacheEverything:true}});if(!res.ok)return[];const xml=await res.text();return [...xml.matchAll(/<item\b[\s\S]*?<\/item>/gi)].slice(0,12).map(([item])=>{const title=tag(item,'title');const link=tag(item,'link')||((item.match(/<link[^>]*href=["']([^"']+)/i)||[])[1]||'');const description=tag(item,'description')||tag(item,'content:encoded');const pub=tag(item,'pubDate');const text=`${title} ${description}`;return{title,source:feed.source,category:category(text),date:pub?new Date(pub).toLocaleDateString():'Recently',summary:description.slice(0,240)+(description.length>240?'…':''),url:link,tags:[]};}).filter(x=>x.title&&/^https?:\/\//i.test(x.url));}catch{return[];}}));
 const items=results.flat().sort((a,b)=>new Date(b.date)-new Date(a.date)).slice(0,60);
 return new Response(JSON.stringify({items,updatedAt:new Date().toISOString()}),{headers:{'content-type':'application/json; charset=utf-8','cache-control':'public, max-age=300'}});
}
