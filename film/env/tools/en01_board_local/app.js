{
const P=[
{id:"P01",type:"A",title:"Radiant court, down the aisle",why:"Key image for the hero state. Opens with the Sabha Parva facts: lustre of the sun, crystal pillars, celestial trees inside the hall, Airāvata for scale.",text:"a vast open-sided celestial assembly hall in heaven, long processional aisle of polished white marble with a gold inlay band, double rows of crystal pillars banded in gold under carved stone brackets, flowering celestial trees growing between the pillars, lotus pools beside the aisle, a stepped dais with a gold canopied throne for two at the far end, light seeming to come from the pillars themselves, tiny white four-tusked elephant walking the aisle for scale, Vijayanagara mandapa architecture, Hampi Vittala pillar rhythm, colour of Raja Ravi Varma, cinematic wide, volumetric haze --ar 21:9 --style raw --no greek columns, roman arches, domes, gothic, neon, sci-fi"},
{id:"P02",type:"A",title:"Drained court after the curse",why:"Same hall after Durvāsā's curse (Vishnu Purana 1.9): only the state words change, so the two images compare cleanly.",text:"the same vast celestial assembly hall after a curse, crystal pillars clouded milky and cracked, gold turned to dull lead grey, lotus pools low and dark with closed lotuses, celestial trees bare, garlands wilted, one crushed flower garland lying alone on the marble aisle, flat grey overcast light through the open sides, long shadows, abandoned and silent, Vijayanagara mandapa architecture --ar 21:9 --style raw --no greek columns, roman arches, domes, gothic, people, neon"},
{id:"P03",type:"A",title:"Road version of the garland scene",why:"In the Vishnu Purana the garland is given on Indra's way; in the Padma Purana on the way to Nandana. Run it to decide where the scene is set.",text:"a white four-tusked elephant in procession on a celestial road toward a flowering garden of wish-fulfilling trees, a gold howdah, attendant gods with parasols and chamaras, a crushed marigold and lotus garland on the stone road in front of the elephant, golden heavenly city towers in haze behind, Pahari miniature composition, cinematic --ar 21:9 --style raw --no greek columns, domes, neon"},
{id:"P04",type:"B",title:"Inner crystal pillar",why:"Modelling callout. Indian pillar parts in order (base, octagonal and sixteen-sided shaft, kumbha, bracket) so the image reads as a buildable section.",text:"orthographic front and side elevation of an Indian temple pillar for a celestial hall, square moulded base, octagonal lower shaft, sixteen-sided upper shaft of clear crystal with three gold bands, cushion-shaped kumbha capital, square abacus, four-way flower bracket with hanging lotus buds, Hoysala and Vijayanagara detailing, model reference sheet, neutral grey background, even studio light, no perspective --ar 3:4 --style raw --s 50 --no people, greek, corinthian, ionic, doric"},
{id:"P05",type:"B",title:"Outer pillar with yāḷi",why:"Callout for the rearing yāḷi bracket of the Vijayanagara mandapas; clean silhouette for blocking.",text:"orthographic front and side elevation of a tall carved stone temple pillar with a rearing yali bracket, a mythical lion-elephant creature on its hind legs with curled tail and open jaws springing from the pillar, Vijayanagara Hampi style, clean silhouette, model reference sheet, neutral grey background, even light --ar 3:4 --style raw --s 50 --no people, greek, gargoyle, dragon"},
{id:"P06",type:"C",title:"Yāḷi head detail",why:"Material and carving close-up for sculpt and surfacing; gold traces over granite.",text:"close-up of a carved stone yali bracket head, lion face with elephant trunk curl, rolling eyes, carved mane, weathered granite with traces of gold leaf, raking light, sculpture photography --ar 1:1 --style raw --no dragon, gargoyle"},
{id:"P07",type:"B",title:"Corbelled ceiling bay",why:"Worm's-eye callout of the rotated-square corbel ceiling closed by a lotus: Indian roofing, never a dome or vault.",text:"worm's-eye orthographic view of a corbelled Indian temple ceiling bay, square frames stepping inward rotated 45 degrees each tier, closed by a carved hanging lotus medallion with three rings of petals, Hoysala lathe-turned detail, model reference, neutral light --ar 1:1 --style raw --s 50 --no dome, vault, gothic, people"},
{id:"P08",type:"B",title:"Beam and kapota cornice",why:"Callout for the lintel, curved kapota and kūḍu arches, so the cornice is Dravidian and not a Greek entablature.",text:"orthographic front and section of a temple lintel beam with a curved kapota cornice and a row of small horseshoe kudu arches, Dravidian mandapa detail, model reference sheet, neutral grey background --ar 16:9 --style raw --s 50 --no greek entablature, triglyph, dentil"},
{id:"P09",type:"B",title:"Toraṇa gateway",why:"Entrance callout sized for Airāvata with rider (Vana Parva 42 puts him at the gates).",text:"orthographic front elevation of a monumental Indian torana gateway, two tall carved posts, a curved arched beam with makara (crocodile-elephant) terminals at both ends, opening 8 m wide and 6.5 m high for an elephant with rider, Sanchi and Vijayanagara references, model reference sheet --ar 4:3 --style raw --s 50 --no roman arch, triumphal arch, gothic, people"},
{id:"P10",type:"B",title:"Throne for two and canopy",why:"Indra sits with Śacī (Sabha Parva 7), so the throne seats two; the canopy is a stepped roof with a kalaśa, not a dome.",text:"orthographic front and side of a gold throne for two under a four-pillared canopy with a stepped pyramidal roof and kalasha finial, lion-foot legs, silk cushions, Indian royal throne, model reference sheet, neutral background --ar 3:4 --style raw --s 50 --no european throne, dome, people"},
{id:"P11",type:"B",title:"Relief back screen",why:"Frontal view of the long relief wall behind the dais; Hoysala relief density.",text:"a 60 m long carved gold and crystal relief wall behind a throne, framed panels of gods in procession, Hoysala relief density, frontal orthographic view, even light --ar 21:9 --style raw --no greek frieze, roman, people in front"},
{id:"P12",type:"B",title:"Lotus pool and fountain",why:"Puṣkariṇī plan and section: the text's name Pushkaramalini suggests lotus pools; crystal fountains are in the spec.",text:"orthographic plan and section of an Indian stepped lotus pool (pushkarini) with carved stone coping, a round lotus-basin fountain, lotus pads and buds, Hampi stepped tank reference --ar 1:1 --style raw --s 50 --no greek fountain, statue, people"},
{id:"P13",type:"C",title:"Floor inlay",why:"Top-down texture reference for the marble and gold floor that must hold the 1 m garland close-up.",text:"top-down view of polished white marble floor with a gold inlay band of repeating lotus lozenges and chevrons, pietra dura technique, even light, texture reference --ar 1:1 --style raw --no people, perspective"},
{id:"P14",type:"C",title:"Garland, fresh and fallen",why:"The story's key prop: Durvāsā's garland, fresh and then crushed, side by side.",text:"two studies side by side, a fresh garland of marigold, lotus and jasmine strung on thread, and the same garland crushed and broken lying on white marble, macro photography, soft light --ar 16:9 --style raw --no people, plastic"},
{id:"P15",type:"B",title:"Kalpavṛkṣa tree",why:"The hall is 'adorned with celestial trees'; the wish-fulfilling tree translated from miniature painting into a 3D tree.",text:"orthographic studies of a wish-fulfilling celestial tree in a carved stone planter, broad dome canopy, hanging garland-like streamers and jewel fruits, Indian miniature painting form translated to a 3D tree reference, neutral background --ar 3:4 --style raw --s 75 --no christmas tree, bonsai"},
{id:"P16",type:"B",title:"Dīpa stambha",why:"Brass lamp pillar for the aisle; oil lamps only.",text:"orthographic front of a South Indian brass lamp pillar, tiers of oil-lamp rings tapering upward, carved base, model reference sheet --ar 2:3 --style raw --s 50 --no candles, electric light"}];
const TYPE={A:"key view: mood, scale and light",B:"callout: orthographic, neutral light, the modelling reference",C:"detail: material close-up for surfacing"};
const CTX="Set EN-01, Amaravati court: Indra's assembly hall (Sudharma) in the CG film The Unseen Sun. What the texts say: Mahabharata Sabha Parva 7: the hall is full of lustre, has the splendour of the sun, was built by Indra himself, and is furnished with rooms and seats and adorned with celestial trees; Indra sits there with Sachi, in white robes with many-coloured garlands. Puranic accounts: Amaravati built by Vishvakarma, diamond pillars, gold furniture; the Nandana garden and the Kalpavriksha nearby. Vana Parva 42: the white four-tusked elephant Airavata at the gates. Vishnu Purana 1.9: Durvasa gives Indra a garland; Indra puts it on Airavata's brow, the elephant casts it to the ground, and Durvasa curses Indra's fortune to fall the same way. Film choices: Indian temple-hall architecture only (Vijayanagara, Hoysala, Chalukya), a double colonnade, lotus pools, a 64 x 90 m plan, two states (radiant: gold, crystal, high warm light; drained: gold to lead grey, flat overcast light). The set must: give an aisle wide enough for Airavata (3.4 m tall); gold-leaf colonnades and pearl arches; crystal fountains; a raised throne dais; a polished marble floor that holds a 1 m close-up of the crushed garland. Avoid: Greek or Roman orders, pediments, domes on drums, Mughal arches, Gothic arches, neon or sci-fi glow. Story law: Krishna or Vishnu is never shown as a figure (no blue-skinned deity, no face).";
{const c=document.getElementById('ctxp');if(c)c.textContent=CTX}
const st=(()=>{try{return JSON.parse(document.getElementById('state').textContent)}catch(e){return{}}})();
if(!Array.isArray(st.images))st.images=[];
if(!st.prompts||typeof st.prompts!=='object')st.prompts={};
if(!st.iter||typeof st.iter!=='object')st.iter={};
if(!Array.isArray(st.log))st.log=[];
for(const pid in st.prompts){const a=st.prompts[pid];if(!Array.isArray(a)){delete st.prompts[pid];continue}
  if(a.some(e=>!e.v))a.slice().reverse().forEach((e,i)=>{e.v=i+2})}
for(const im of st.images)if(!im.pv)im.pv=1;
const fmtV=v=>'v'+String(v).padStart(3,'0');
const maxV=pid=>Math.max(1,...(st.prompts[pid]||[]).map(e=>e.v));
for(const p of P){const it=st.iter[p.id];if(!it)st.iter[p.id]={active:1,approved:null};else if(!it.active)it.active=maxV(p.id)}
function allFailed(pid,v){const c=st.images.filter(i=>i.prompt===pid&&i.pv===v);return c.length>0&&c.every(i=>i.failed||(i.analysis&&qc(i).fail))}
for(const p of P){const it=st.iter[p.id];let o=Math.max(it.opened||0,it.active||0);
  for(const l of st.log)if(l.pid===p.id){const m=String(l.text).match(/(?:opened|Wrote prompt) v(\d{3})/);if(m)o=Math.max(o,+m[1])}
  it.opened=Math.min(o,maxV(p.id))}
function visV(pid){const out=[1];for(let v=2;v<=maxV(pid);v++){const has=st.images.some(i=>i.prompt===pid&&i.pv===v);if(has||v<=(st.iter[pid].opened||0)||(out[out.length-1]===v-1&&allFailed(pid,v-1)))out.push(v);else break}return out}
function syncIter(){for(const p of P){const it=st.iter[p.id],V=visV(p.id),a=V[V.length-1];it.opened=Math.max(it.opened||0,a);if(it.active!==a){if(it._seen&&a>it.active){it.view=a;log(p.id,`Every image in ${fmtV(it.active)} failed QC: opened ${fmtV(a)}`);runAdd(`${p.id}: every image in ${fmtV(it.active)} failed QC, so the prepared ${fmtV(a)} prompt is now open. Generate new images with it.`,'prompt',vText(p.id,a))}it.active=a}it._seen=1;if(!V.includes(it.view))it.view=it.active}}
const pad3=n=>String(n).padStart(3,'0');
function autoName(im){if(!im.prompt){im.name=im.orig||im.name;im.take=null;return}
  const used=st.images.filter(i=>i!==im&&i.prompt===im.prompt&&i.pv===im.pv).map(i=>+String(i.take||'').replace(/\D/g,'')||0);
  im.take='t'+pad3(Math.max(0,...used)+1);im.name=`EN-01_${im.prompt}_${fmtV(im.pv)}_${im.take}.jpg`}
for(const im of st.images){if(!im.orig)im.orig=im.name;if(im.prompt&&!/^EN-01_P\d\d_v\d{3}_t\d{3}\.jpg$/.test(im.name))autoName(im)}
if(!st.seg||typeof st.seg!=='object')st.seg={};
if(!st.sam3d||typeof st.sam3d!=='object')st.sam3d={};if(!st.comfy||typeof st.comfy!=='object')st.comfy={};
if(!st.llm||typeof st.llm!=='object')st.llm={};
st.llm=Object.assign({claudeModel:'claude-sonnet-5-5',ctx:'claude',qc:'claude',url:'http://localhost:11434',textModel:'qwen3-vl:8b',visionModel:'qwen3-vl:8b'},st.llm);
const LOCAL=!!window.__LOCAL_EDITION__;
const provName=k=>st.llm[k]==='ollama'?`Ollama ${k==='qc'?st.llm.visionModel:st.llm.textModel}`:LOCAL?`Claude (${st.llm.claudeModel.replace('claude-','')})`:'Claude';
function canRun(k){if(st.llm[k]==='ollama')return true;return !!sampleFn}
function whyCant(k){return st.llm[k]==='ollama'?'':LOCAL?'Claude needs an Anthropic API key: set ANTHROPIC_API_KEY on your PC, restart serve.py and reload, or choose Ollama in Models.':'Claude is not available in this view. Open the board on claude.ai.'}
const b64=b=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(',')[1]);r.onerror=rej;r.readAsDataURL(b)});
// ---- Cost meter
if(!Array.isArray(st.costs))st.costs=[];
if(!st.budget||typeof st.budget!=='object')st.budget={run:0,total:0};
const PRICE={'claude-opus-5-5':[4,20],'claude-sonnet-5-5':[2,10],'claude-haiku-5-5':[0.10,0.50]}; // USD per million tokens, Claude Platform list prices (Dec 2026)
function priceOf(model,inp,out){const p=PRICE[model];if(!p)return 0;let [a,b]=p;if(model==='claude-haiku-5-5'&&inp>100000){a=0.50;b=2.50}return(inp*a+out*b)/1e6}
const estTok=(q,imgs)=>Math.round(String(q).length/4)+(imgs||0)*1500;
let RUNCOST=0;
function spent(){return st.costs.reduce((s,c)=>s+(c.usd||0),0)}
function costGuard(){const b=st.budget;if(b.total>0&&spent()>=b.total)throw{code:'budget',message:`the total budget of $${b.total} is used up (Cost meter)`};if(b.run>0&&RUNCOST>=b.run)throw{code:'budget',message:`this run reached its budget of $${b.run} (Cost meter)`}}
function costAdd(c){c.id=Date.now().toString(36)+Math.random().toString(36).slice(2,6);c.at=now();st.costs.push(c);if(st.costs.length>3000)st.costs.splice(0,st.costs.length-3000);RUNCOST+=c.usd||0;const b=document.getElementById('costb');if(b)b.textContent=costLabel()}
function costLabel(){const s=spent(),api=st.costs.some(c=>c.prov==='claude-api');return api?`Cost: $${s<10?s.toFixed(2):s.toFixed(0)}`:`Cost: ${fmtTok(st.costs.reduce((x,c)=>x+(c.in||0)+(c.out||0),0))} tokens`}
const fmtTok=n=>n>=1e6?(n/1e6).toFixed(1)+'M':n>=1e3?Math.round(n/1e3)+'k':String(n);
function renderCost(){const box=document.getElementById('costbody');if(!box)return;const C=st.costs,sum=(L)=>L.reduce((a,c)=>({n:a.n+1,i:a.i+(c.in||0),o:a.o+(c.out||0),u:a.u+(c.usd||0),s:a.s+(c.secs||0),e:a.e||!!c.est}),{n:0,i:0,o:0,u:0,s:0,e:false});
  const grp=(key)=>{const G={};for(const c of C)(G[key(c)]=G[key(c)]||[]).push(c);return Object.entries(G).map(([k,L])=>[k,sum(L)]).sort((a,b)=>b[1].u-a[1].u||b[1].i-a[1].i)};
  const PN={'claude-api':'Claude API (billed)','claude-hosted':'Claude on claude.ai (in your plan)','ollama':'Ollama (local, free)'},JN={qc:'Image QC',ctx:'Prompt writing',seg:'Object lists'};
  const row=(k,t)=>`<tr><td>${esc(k)}</td><td class="n">${t.n}</td><td class="n">${t.e?'~':''}${fmtTok(t.i)}</td><td class="n">${t.e?'~':''}${fmtTok(t.o)}</td><td class="n">${t.u?'$'+t.u.toFixed(t.u<1?3:2):'–'}</td><td class="n">${Math.round(t.s)} s</td></tr>`;
  const tbl=(title,rows)=>`<h4>${title}</h4><div class="scroll"><table class="pt ct"><thead><tr><th>${title.replace('By ','').replace(/^./,c=>c.toUpperCase())}</th><th>Calls</th><th>Tokens in</th><th>Tokens out</th><th>Cost</th><th>Time</th></tr></thead><tbody>${rows||'<tr><td colspan="6">No calls yet.</td></tr>'}</tbody></table></div>`;
  const T=sum(C);
  box.innerHTML=`<div class="cbig"><div><b>$${T.u.toFixed(2)}</b><span>billed API spend</span></div><div><b>${fmtTok(T.i+T.o)}</b><span>tokens, all models${T.e?' (some estimated)':''}</span></div><div><b>${T.n}</b><span>model calls</span></div><div><b>$${RUNCOST.toFixed(2)}</b><span>this session's run</span></div></div>
  <p class="why">Billed spend counts only Claude calls made through your API key (local board, list prices: Opus 5.5 $4 / $20, Sonnet 5.5 $2 / $10, Haiku 5.5 $0.10 / $0.50 per million input / output tokens). Claude calls on claude.ai are part of your plan; their tokens are estimated (~). Ollama is free; its tokens come from Ollama.</p>
  ${tbl('By model',grp(c=>`${PN[c.prov]||c.prov} · ${c.model||''}`).map(([k,t])=>row(k,t)).join(''))}
  ${tbl('By job',grp(c=>JN[c.job]||c.job).map(([k,t])=>row(k,t)).join(''))}
  ${tbl('By shot',grp(c=>c.pid||'none').slice(0,16).map(([k,t])=>row(k,t)).join(''))}
  <h4>Budget</h4><div class="bmf"><label>Stop a run at ($)<input type="number" min="0" step="0.5" data-bud="run" value="${st.budget.run||''}" placeholder="no limit"><small>Analyze stops when one run's billed spend reaches this</small></label><label>Total budget ($)<input type="number" min="0" step="1" data-bud="total" value="${st.budget.total||''}" placeholder="no limit"><small>No billed calls once total spend reaches this</small></label></div>
  <div class="segfoot"><button id="costcsv">Copy the call log (CSV)</button><button id="costreset">Clear the call log</button></div>`;
  box.querySelectorAll('[data-bud]').forEach(i=>i.onchange=()=>{st.budget[i.dataset.bud]=Math.max(0,+i.value||0);save()});
  document.getElementById('costcsv').onclick=e=>copy(['at,shot,job,provider,model,tokens_in,tokens_out,estimated,usd,seconds',...C.map(c=>[c.at,c.pid||'',c.job,c.prov,c.model||'',c.in||0,c.out||0,c.est?1:0,(c.usd||0).toFixed(5),c.secs||0].join(','))].join('\n'),e.currentTarget);
  document.getElementById('costreset').onclick=()=>{st.costs=[];RUNCOST=0;renderCost();const b=document.getElementById('costb');if(b)b.textContent=costLabel();save()}}

async function ollama(q,o,model){
  if(!LOCAL)throw{code:'local_only',message:'Local models only work in the local edition of this board (serve.py on your PC). The hosted board cannot reach your computer.'};
  const m={role:'user',content:q};if(o.images&&o.images.length)m.images=await Promise.all(o.images.map(b64));
  const r=await fetch('/ollama/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},signal:o.signal,body:JSON.stringify({model,messages:[m],stream:false,format:'json',options:{temperature:0.2,num_ctx:16384}})});
  if(!r.ok){let t='';try{t=await r.text()}catch(e){}throw{code:'local_error',message:`Ollama answered ${r.status}: ${t.slice(0,200)}`}}
  const j=await r.json();if(o.onText)o.onText({text:'x'});return{text:(j.message&&j.message.content)||'',usage:{input_tokens:j.prompt_eval_count||0,output_tokens:j.eval_count||0}}}
async function llm(k,q,o){o=o||{};costGuard();const meta=o.meta||{};const t0=Date.now(),loc=st.llm[k]==='ollama';let r;
  if(loc)r=await ollama(q,o,k==='qc'?st.llm.visionModel:st.llm.textModel);else{if(!sampleFn)throw{code:'no_claude',message:whyCant(k)};const oo={...o};delete oo.meta;r=await sampleFn(q,LOCAL?{...oo,model:st.llm.claudeModel}:oo)}
  const secs=Math.round((Date.now()-t0)/1000),u=r.usage;const prov=loc?'ollama':LOCAL?'claude-api':'claude-hosted',model=loc?(k==='qc'?st.llm.visionModel:st.llm.textModel):LOCAL?(r.modelApplied||st.llm.claudeModel):'claude.ai';
  const inp=u?u.input_tokens||0:estTok(q,(o.images||[]).length),out=u?u.output_tokens||0:Math.round(String(r.text||'').length/4);
  costAdd({pid:meta.pid||null,job:meta.job||k,prov,model,in:inp,out,est:!u,secs,usd:prov==='claude-api'?priceOf(model,inp,out):0});return r}
const local=new Map();let assets=null,art=null,sampleFn=null,ctl=null,cur=null,busy=new Set(),genBusy=new Set(),F='all',Q='';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const say=t=>{$('#status').textContent=t};
const num=v=>{v=Number(v);return isFinite(v)?Math.max(0,Math.min(10,v)):0};
const score=a=>a?((num(a.prompt_match)+num(a.story_fit)+num(a.modelling_use))/3).toFixed(1):'';
const vcls=a=>a&&['use','fix','reject'].includes(a.verdict)?'v-'+a.verdict:'';
const VL={use:'Use as reference',fix:'Usable after a fix',reject:'Do not use'};
const SL={'needs-images':'Needs images','to-check':'To check','needs-prompt':'Needs a new prompt','to-approve':'Pick the reference','approved':'Approved'};
const srcOf=im=>im.local||(im.asset?'/_blob/'+encodeURIComponent(im.asset):'');
const parseName=n=>{n=String(n);const m=n.match(/(?:^|[^a-z0-9])P(\d{1,2})(?![0-9])/i);let pid=null;if(m){const id='P'+String(+m[1]).padStart(2,'0');if(P.some(p=>p.id===id))pid=id}
  const v=n.match(/[_\- ]v(\d{1,3})(?![0-9])/i),t=n.match(/[_\- ]v\d{1,3}[_\- ]([a-z0-9]{1,4})(?=\.[a-z0-9]+$|$)/i);return{pid,v:v?+v[1]:null,take:t?t[1]:null}};
const matchP=n=>{const m=String(n).match(/(?:^|[^a-z0-9])P(\d{1,2})(?!\d)/i);if(!m)return null;const id='P'+String(+m[1]).padStart(2,'0');return P.some(p=>p.id===id)?id:null};
const now=()=>new Date().toISOString().slice(0,16).replace('T',' ');
function log(pid,text){st.log.push({at:now(),pid,text});if(st.log.length>500)st.log.splice(0,st.log.length-500)}
function vers(pid){const p=P.find(x=>x.id===pid);return [{v:1,text:p.text,changes:['Original prompt from E01_midjourney_prompts.md'],on:'',orig:true},...(st.prompts[pid]||[]).slice().sort((a,b)=>a.v-b.v)]}
const vText=(pid,v)=>{const x=vers(pid).find(e=>e.v===v);return x?x.text:P.find(p=>p.id===pid).text};
const best=list=>{let b=null;for(const i of list)if(i.analysis&&(!b||+score(i.analysis)>+score(b.analysis)))b=i;return b};
const DEFB={pm:7,sf:7,mu:6,ov:7,fb:0,mj:1,checks:['No Greek, Roman, Mughal or Gothic forms','No text, signature or watermark','No Krishna or Vishnu figure (no blue-skinned deity, no face)']};
if(!st.bench||!st.bench.global)st.bench={global:JSON.parse(JSON.stringify(DEFB)),per:{}};if(!st.bench.per)st.bench.per={};
const TNAME={A:'Key view',B:'Callout',C:'Detail'};
const TDEF={A:{sf:7,checks:['Scale reads: a figure or the elephant shows how big the space is','Light matches the story state (radiant: warm high light; drained: flat grey)']},
 B:{mu:7,checks:['Truly orthographic: no perspective or vanishing lines','Even neutral light on a plain background','Whole object in frame with clear edges, ready for segmentation']},
 C:{mu:6,checks:['Material reads clearly: surface, colour and wear','One subject without clutter, ready for segmentation']}};
const SC={P01:['The elephant is white with four tusks','Celestial trees grow inside the hall','The throne seats two (Indra and Sachi)','Gold and pillars read as radiant, not ruined'],
 P02:['Gold has turned to lead grey','Trees are withered and garlands wilted','One crushed garland lies on the aisle','No people'],
 P03:['The elephant is white with four tusks','The garland is of pale celestial flowers, not marigold','The garland lies on the ground before the elephant','The sage Durvasa is present'],
 P04:['The shaft is faceted (octagonal, then sixteen-sided), not fluted','Indian kumbha capital and flower bracket, not a Greek capital'],
 P05:['The bracket is a yali with an elephant trunk','The yali rears from the pillar on its hind legs'],
 P06:['Lion face with an elephant trunk','Polished stone with gold, not ruined (radiant state)'],
 P07:['Square frames step inward and rotate (corbelled), not a dome or vault','Closed by a hanging lotus'],
 P08:['Curved kapota cornice with small kudu arches','No Greek entablature'],
 P09:['Opening is big enough for an elephant with a rider','Makara ends on the arched beam'],
 P10:['The throne seats two','Canopy has a stepped roof with a kalasha, not a dome'],
 P11:['Panels show gods in procession','Frontal view with readable relief'],
 P12:['Stepped lotus pool with carved stone coping','Round lotus fountain basin'],
 P13:['White marble with a gold lotus inlay band','Top-down with no perspective'],
 P14:['The garland is of pale celestial flowers, not marigold','Shows the garland both fresh and crushed'],
 P15:['Reads as a wish-fulfilling celestial tree (jewel fruits, streamers)','Stands in a carved stone planter'],
 P16:['Brass lamp pillar with tiers of oil lamps','No candles or electric light']};
if(!st.bench.type)st.bench.type=JSON.parse(JSON.stringify(TDEF));
const BK=[['pm','Matches the prompt','min','How closely the image shows what the prompt asked for'],['sf','Fits the story','min','How well it agrees with the Mahabharata and Purana texts and the film choices'],['mu','Use for modelling','min','How much a modeller can build from it: shapes, parts, proportions'],['ov','Overall score','min','The average of the three scores'],['fb','Avoided elements allowed','max','Greek or Mughal forms, domes, text, deity figures and the like'],['mj','Failed checks allowed','max','How many image-type, story or extra checks may fail before the image fails. Studio checks always fail the image. Details too small to judge never count.']];
const storyOf=pid=>{const o=st.bench.per[pid];return o&&Array.isArray(o.story)?o.story:(SC[pid]||[])};
const has=v=>v!==undefined&&v!==null&&v!=='';
function bench(pid){const g=st.bench.global,p=P.find(x=>x.id===pid),t=p?(st.bench.type[p.type]||{}):{},o=pid&&st.bench.per[pid];
  const b={src:{},own:!!(o&&o.on)};
  for(const [k] of BK){b[k]=+(has(g[k])?g[k]:DEFB[k]);b.src[k]='studio';if(p&&has(t[k])){b[k]=+t[k];b.src[k]=TNAME[p.type].toLowerCase()}if(b.own&&has(o[k])){b[k]=+o[k];b.src[k]='this shot'}}
  b.layers=[['Studio rules',g.checks||[]]];if(p)b.layers.push([TNAME[p.type]+' rules',t.checks||[]],['Story checks',storyOf(pid)],['Extra checks',(o&&o.checks)||[]]);
  b.checks=[...new Set(b.layers.flatMap(l=>l[1]))];return b}
const checksFor=im=>bench(im.prompt).checks;
function bmNums(key,o,ph){return `<div class="bmf">${BK.map(([k,l,mm,h])=>`<label title="${esc(h)}">${l} (${mm})<input type="number" min="0" max="10" step="0.5" data-bf="${key}:${k}" value="${esc(o[k]??'')}" placeholder="${ph?esc(ph[k]):''}"><small>${esc(h)}</small></label>`).join('')}</div>`}
function chkArea(attr,label,list){return `<label class="bml">${label}<textarea ${attr}>${esc((list||[]).join('\n'))}</textarea></label>`}
function bmHtml(pid){const p=P.find(x=>x.id===pid),o=st.bench.per[pid]||{},b=bench(pid),t=TNAME[p.type].toLowerCase();
  return `<details data-k="bm-${pid}"><summary>QC rules for this shot</summary><p class="why">Analyze checks every ${pid} image against three layers of rules: the studio rules for all EN-01 images, the ${t} rules for this kind of image, and the story checks below, taken from the texts. Change the first two in Benchmarks.</p><p class="why">Pass marks now: prompt ${b.pm}, story ${b.sf}, modelling ${b.mu}, overall ${b.ov}, avoided elements allowed ${b.fb}.</p>${chkArea(`data-bs="${pid}"`,'Story checks for this shot, one per line',storyOf(pid))}${chkArea(`data-bc="${pid}"`,'Extra checks (optional)',o.checks)}<label class="chk"><input type="checkbox" data-bon="${pid}"${o.on?' checked':''}> Use different pass marks for this shot</label>${o.on?bmNums(pid,o,b):''}</details>`}
function qc(im){const a=im.analysis;if(!a)return null;const b=bench(im.prompt),R=[],fbn=Array.isArray(a.forbidden)?a.forbidden.filter(Boolean).length:0;
  const SC_='Scores';R.push({layer:SC_,k:'Matches the prompt',ok:num(a.prompt_match)>=b.pm,val:`${num(a.prompt_match)}, needs ${b.pm}, ${b.src.pm} mark`});
  R.push({layer:SC_,k:'Fits the story',ok:num(a.story_fit)>=b.sf,val:`${num(a.story_fit)}, needs ${b.sf}, ${b.src.sf} mark`});
  R.push({layer:SC_,k:'Use for modelling',ok:num(a.modelling_use)>=b.mu,val:`${num(a.modelling_use)}, needs ${b.mu}, ${b.src.mu} mark`});
  R.push({layer:SC_,k:'Overall score',ok:+score(a)>=b.ov,val:`${score(a)}, needs ${b.ov}, ${b.src.ov} mark`});
  R.push({layer:SC_,k:'Avoided elements seen',ok:fbn<=b.fb,val:`${fbn}, allowed ${b.fb}, ${b.src.fb} mark`});
  const asked=Array.isArray(a.asked)?a.asked:[],res=Array.isArray(a.checks)?a.checks:[];
  const UNSEEN=/cannot (?:be )?(?:confirm|verif|see|tell|establish|judge|count|read)|can't (?:be )?(?:confirm|see|tell)|too (?:small|distant|far)|not (?:visible|readable|legible|established|clear enough)|hidden|cropped|out of frame|unclear at this/i;
  let majors=0;
  for(const [ln,list] of b.layers){const blocker=ln==='Studio rules';for(const c of list){const i=asked.indexOf(c),r=i>=0?res[i]:null;
    let unseen=false,ok=false;if(r){if(r.visible===false)unseen=true;else if(r.pass===true)ok=true;else if(a.fmt!==2&&UNSEEN.test(String(r.note||'')))unseen=true}
    const sev=blocker?'blocker':'major';if(r&&!ok&&!unseen&&!blocker)majors++;
    R.push({layer:ln,k:c,ok:ok||unseen,unseen,sev,val:r?String(r.note||''):'not checked yet: check this image again',miss:!r,chk:true,blk:blocker})}}
  for(const r of R)if(r.chk&&!r.ok&&!r.miss&&!r.blk&&majors<=b.mj)r.tol=true;
  R.push({layer:SC_,k:'Failed checks',ok:majors<=b.mj,val:`${majors}, allowed ${b.mj}, ${b.src.mj} mark`});
  const hard=r=>!r.ok&&!r.miss&&!r.tol,fail=R.some(hard),miss=R.some(r=>r.miss);
  return{pass:!fail&&!miss,fail,pending:!fail&&miss,R,miss,own:b.own,majors,unseen:R.filter(r=>r.unseen).length}}
const qcPass=im=>{const q=qc(im);return!!(q&&q.pass)};
function status(pid){
  const it=st.iter[pid];if(it.approved&&st.images.some(i=>i.id===it.approved))return'approved';
  const c=st.images.filter(i=>i.prompt===pid&&i.pv===it.active);
  if(!c.length)return'needs-images';
  if(c.some(i=>(!i.analysis&&!i.failed)||(i.analysis&&qc(i).pending)))return'to-check';
  if(c.some(qcPass))return'to-approve';
  return'needs-prompt';
}
function visible(p){
  if(F!=='all'&&status(p.id)!==F)return false;if(!Q)return true;
  const q=Q.toLowerCase();return (p.id+' '+p.title).toLowerCase().includes(q)||st.images.some(i=>i.prompt===p.id&&(i.name+' '+(i.orig||'')).toLowerCase().includes(q));
}
function shotHtml(im,isBest,pid){const a=im.analysis,ap=pid&&st.iter[pid].approved===im.id;return `<figure class="shot"><button data-open="${esc(im.id)}" class="${busy.has(im.id)?'busy':''}" aria-label="Open ${esc(im.name)}"><img loading="lazy" src="${esc(srcOf(im))}" alt="${esc(im.name)}">${(()=>{const r=failReasons(im);return r.length?`<span class="wf"><b>${im.failed?'Check failed':qc(im).fail?'Failed QC':'Still to check'}</b>${r.slice(0,5).map(x=>`<span>${esc(x)}</span>`).join('')}${r.length>5?`<span>and ${r.length-5} more</span>`:''}</span>`:''})()}${isBest?'<span class="best">Best</span>':''}${ap?'<span class="ok">Reference</span>':''}</button><figcaption>${a?`<span class="pill ${qc(im).pending?'':qcPass(im)?'v-use':'v-reject'}">${score(a)} ${qc(im).pending?'re-check':'QC '+(qcPass(im)?'pass':'fail')}</span>`:im.failed?'<span class="pill v-reject">failed</span>':'<span class="pill">new</span>'}<span>${esc(im.name)}</span></figcaption></figure>`}
function npHtml(p,it,mine){
  if(status(p.id)!=='needs-prompt')return'';
  const c=mine.filter(i=>i.pv===it.active),weak=c.filter(i=>i.failed||(i.analysis&&!qcPass(i))).length;
  return `<details class="np" data-k="np-${p.id}"><summary>Write ${fmtV(maxV(p.id)+1)} by hand</summary>${weak&&st.auto===false?`<p class="hint">${weak} image${weak===1?' in this iteration is':'s in this iteration are'} not good enough or failed the check. A new prompt will fix what the checks found.</p>`:''}<label for="nt-${p.id}" class="why">What to change (optional)</label><textarea id="nt-${p.id}" placeholder="For example: more space between pillars, no figures, stronger gold bands"></textarea><button class="small" data-gen="${p.id}" ${genBusy.has(p.id)?'disabled':''}>${genBusy.has(p.id)?'Writing…':'Write a new prompt'}</button></details>`;
}
function segHtml(pid){const sg=st.seg[pid],it=st.iter[pid];if(!it.approved)return'';const im=st.images.find(i=>i.id===it.approved);if(!im)return'';
  const done=sg&&sg.img===im.id,o=done?(sg.objects||[]):[],mi=done?(sg.missing||[]).length:0,busy=segBusy.has(pid);
  return `<div class="segcard"><div><b>Stage 4 · SAM 3D</b><span>${busy?'Breaking the reference down…':done?`${o.length} object${o.length===1?'':'s'}${mi?` · ${mi} missing from image`:''}`:'Reference approved, not broken down yet'}</span></div><div class="ovbtn">${done||LOCAL?`<button class="small${LOCAL?' go':''}" data-segopen="${pid}">${LOCAL?'Open SAM 3D':'Open'}</button>`:''}${done?'':`<button class="small${LOCAL?'':' go'}" data-segrun="${pid}"${busy?' disabled':''}>${busy?'Working…':'List objects'}</button>`}</div></div>`}
let segCur=null,segSel=-1;
function segOpen(pid){segCur=pid;segSel=-1;renderSeg();const o=document.getElementById('segov');o.hidden=false;document.getElementById('segx').focus()}
function segClose(){const o=document.getElementById('segov');if(!o||o.hidden)return;o.hidden=true;segCur=null;if(dirty){dirty=false;save()}}
// ---- SAM 3D through ComfyUI (local edition: serve.py proxies /comfy/* to ComfyUI)
const isImg=n=>/\.(png|jpe?g|webp)$/i.test(n),is3d=n=>/\.(glb|gltf|ply|obj|fbx|splat|usdz?)$/i.test(n);
function wfInfo(wf){const R={imgs:[],prompts:[],perObj:false};if(!wf)return R;
  for(const [nid,n] of Object.entries(wf))for(const [k,v] of Object.entries((n&&n.inputs)||{}))if(typeof v==='string'){if(v.includes('{{IMAGE}}'))R.imgs.push([nid,k]);if(v.includes('{{PROMPT}}')){R.prompts.push([nid,k]);R.perObj=true}if(v.includes('{{PROMPTS}}'))R.prompts.push([nid,k])}
  if(!R.imgs.length)for(const [nid,n] of Object.entries(wf))if(n&&n.class_type==='LoadImage')R.imgs.push([nid,'image']);
  if(!R.prompts.length)for(const [nid,n] of Object.entries(wf))if(n&&/sam/i.test(n.class_type||''))for(const k of ['prompt','text','text_prompt','prompts','caption'])if(typeof (n.inputs||{})[k]==='string')R.prompts.push([nid,k]);
  return R}
function comfyJobs(pid){return (st.sam3d[pid]=st.sam3d[pid]||[])}
async function comfyRun(pid,objIdx){
  if(!LOCAL){say('SAM 3D runs in ComfyUI on your PC: use the local edition of the board.');return}
  const wf=st.comfy.workflow;if(!wf){say('Load your SAM 3D workflow first (ComfyUI: Workflow → Export (API)).');return}
  const sg=st.seg[pid],im=st.images.find(i=>i.id===(sg?sg.img:st.iter[pid].approved));if(!im)return;
  const info=wfInfo(wf);if(!info.imgs.length){say('The workflow has no image input: add a Load Image node or put {{IMAGE}} in one.');return}
  const objs=sg&&sg.objects||[];const targets=info.prompts.length&&objIdx==null&&info.perObj?objs.map((o,k)=>k):[objIdx];
  try{const fd=new FormData();fd.append('image',await blobOf(im),im.name);fd.append('overwrite','true');
    const up=await (await fetch('/comfy/upload/image',{method:'POST',body:fd})).json();const imgName=(up.subfolder?up.subfolder+'/':'')+up.name;
    for(const k of targets){const w=JSON.parse(JSON.stringify(wf));const text=k==null?objs.map(o=>o.sam_prompt).join(', '):objs[k].sam_prompt;
      for(const [nid,key] of info.imgs)w[nid].inputs[key]=String(w[nid].inputs[key]).includes('{{IMAGE}}')?String(w[nid].inputs[key]).replace('{{IMAGE}}',imgName):imgName;
      for(const [nid,key] of info.prompts){const v=String(w[nid].inputs[key]);if(!text&&!v.includes('{{'))continue;w[nid].inputs[key]=v.includes('{{PROMPT}}')?v.replace('{{PROMPT}}',text):v.includes('{{PROMPTS}}')?v.replace('{{PROMPTS}}',objs.map(o=>o.sam_prompt).join(', ')):text}
      const r=await fetch('/comfy/prompt',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prompt:w,client_id:'en01-board'})});const j=await r.json();
      if(!r.ok||!j.prompt_id)throw{message:(j.error&&j.error.message)||JSON.stringify(j.node_errors||j).slice(0,200)};
      const job={id:j.prompt_id,obj:k,prompt:text,img:im.name,status:'queued',on:now(),outputs:[]};comfyJobs(pid).push(job);
      runAdd(`${pid}: SAM 3D queued in ComfyUI for ${k==null?'the whole image':objs[k].name} (${text})`);comfyPoll(pid,job)}
    log(pid,`Sent ${im.name} to SAM 3D (${targets.length} job${targets.length===1?'':'s'})`);renderSeg();
  }catch(e){runAdd(`${pid}: SAM 3D could not start: ${e&&e.message?e.message:'is ComfyUI running?'}`,'err');say('SAM 3D could not start. Is ComfyUI running, and does serve.py point at it?')}}
async function comfyPoll(pid,job){const t0=Date.now();
  while(Date.now()-t0<45*60*1000){await new Promise(r=>setTimeout(r,2500));
    let h;try{h=(await (await fetch('/comfy/history/'+encodeURIComponent(job.id))).json())[job.id]}catch(e){continue}
    if(!h){if(job.status!=='running'){job.status='running';renderSeg()}continue}
    const ss=h.status||{};if(ss.status_str==='error'){job.status='error';const m=(ss.messages||[]).find(x=>x[0]==='execution_error');job.err=m?String(m[1].exception_message||'').slice(0,200):'ComfyUI reported an error';break}
    if(ss.completed===false)continue;
    for(const out of Object.values(h.outputs||{}))for(const arr of Object.values(out))if(Array.isArray(arr))for(const f of arr){if(!f||!f.filename)continue;
      try{const r=await (await fetch('/api/comfy-save',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({filename:f.filename,subfolder:f.subfolder||'',type:f.type||'output',shot:pid})})).json();
        job.outputs.push({name:f.filename,url:r.url,kind:isImg(f.filename)?'image':is3d(f.filename)?'3d':'file'})}catch(e){}}
    job.status='done';break}
  if(job.status!=='done'&&job.status!=='error'){job.status='error';job.err='timed out after 45 minutes'}
  runAdd(`${pid}: SAM 3D ${job.status==='done'?`finished: ${job.outputs.length} file${job.outputs.length===1?'':'s'}`:'failed: '+job.err}${job.obj!=null&&st.seg[pid]?` (${(st.seg[pid].objects[job.obj]||{}).name||''})`:''}`,job.status==='done'?'prompt':'err');
  log(pid,`SAM 3D ${job.status} for ${job.prompt}`);renderSeg();dirty=true;save()}
function jobsHtml(list){return list.length?`<div class="jobs">${list.map(j=>`<div class="job"><p class="sm"><b class="js-${j.status}">${j.status==='done'?'SAM 3D done':j.status==='error'?'SAM 3D failed':'SAM 3D '+j.status+'…'}</b> · ${esc(j.on)}${j.err?' · '+esc(j.err):''}</p>${j.outputs.length?`<div class="outs">${j.outputs.map(o=>o.kind==='image'?`<a href="${esc(o.url)}" target="_blank" rel="noopener"><img src="${esc(o.url)}" alt="${esc(o.name)}"></a>`:`<a class="of" href="${esc(o.url)}" target="_blank" rel="noopener">${o.kind==='3d'?'3D · ':''}${esc(o.name)}</a>`).join('')}</div>`:''}</div>`).join('')}</div>`:''}
function comfyBar(pid){const sg=st.seg[pid];
  if(!LOCAL)return `<div class="cbar"><p><b>SAM 3D</b> runs in ComfyUI on your PC, so it works from the local edition of this board (E:\\PROJECTS\\VFX\\en01_reference_board, run serve.py). Here you can copy the job for it.</p></div>`;
  const wf=st.comfy.workflow,info=wfInfo(wf),n=sg?(sg.objects||[]).length:0;
  return `<div class="cbar"><p><b>SAM 3D</b> · ${wf?`${esc(st.comfy.name||'workflow')} · image into node ${info.imgs.map(x=>x[0]).join(', ')||'none'} · ${info.prompts.length?`prompts into node ${info.prompts.map(x=>x[0]).join(', ')}${info.perObj?' (one run per object)':''}`:'no text prompt input (the workflow does its own masking)'}`:'no workflow loaded yet'}</p>
  <div class="ovbtn"><label class="btn small">${wf?'Change workflow':'Load workflow (API JSON)'}<input type="file" accept=".json,application/json" hidden id="wfin"></label><button class="small" id="cftest">Test ComfyUI</button>${wf?`<button class="small go" data-crun="${pid}">${info.prompts.length&&info.perObj?`Run SAM 3D on all ${n} objects`:'Run SAM 3D on the image'}</button>`:''}</div><p class="status" id="cfstat"></p></div>`}

function renderSeg(){const pid=segCur;if(!pid)return;let sg=st.seg[pid];const box=document.getElementById('segbody');const apv=st.iter[pid].approved;if(!apv){segClose();return}if(!sg||sg.img!==apv)sg={img:apv,objects:[],missing:[],empty:true};
  const im=st.images.find(i=>i.id===sg.img),p=P.find(x=>x.id===pid),o=sg.objects||[];
  document.getElementById('segh').textContent=`${pid} ${p.title}: SAM 3D`;
  const J=comfyJobs(pid),jo=k=>J.filter(j=>j.obj===k),info=wfInfo(st.comfy.workflow),canObj=LOCAL&&st.comfy.workflow&&info.prompts.length;
  box.innerHTML=comfyBar(pid)+`<p class="segmeta">${esc(im?im.name:'')} · ${sg.empty?`no object list yet. It is optional: it only gives SAM 3D text prompts. <button class="small" data-segrun="${pid}">Make the object list</button>`:`${o.length} objects · listed by ${esc(sg.by||'')} on ${esc(sg.on||'')}`}</p>
  <div class="seggrid"><div class="segimg"><span class="imgw2"><img src="${esc(im?srcOf(im):'')}" alt="${esc(im?im.name:'')}">${o.map((x,k)=>x.box?`<span class="sbx${k===segSel?' on':''}" data-sk="${k}" style="left:${x.box[0]*100}%;top:${x.box[1]*100}%;width:${Math.max(1,(x.box[2]-x.box[0])*100)}%;height:${Math.max(1,(x.box[3]-x.box[1])*100)}%"><i>${k+1}</i></span>`:'').join('')}</span><p class="why">Boxes mark one clear instance of each object. Hover a box or a list item to match them.</p></div>
  <div class="seglist"><ol>${o.map((x,k)=>`<li class="${k===segSel?'on':''}" data-sk="${k}" tabindex="0"><span class="sn">${k+1}</span><div class="sb"><p class="st"><b>${esc(x.name)}</b>${x.count>1?` <span class="cnt">×${esc(x.count)}</span>`:''}</p><p class="sm">${esc(x.kind)}${x.route?` · ${esc(x.route)}`:''}${x.occluded&&x.occluded!=='none'?` · ${esc(x.occluded)}ly hidden`:''}</p><p class="sp2"><code>${esc(x.sam_prompt)}</code></p>${k===segSel?`<div class="sx">${x.brief_ref?`<p><span>From the brief</span>${esc(x.brief_ref)}</p>`:''}${x.notes?`<p><span>For the modeller</span>${esc(x.notes)}</p>`:''}<div class="ovbtn">${canObj?`<button class="small" data-crun1="${pid}:${k}">Run SAM 3D on this object</button>`:''}<button class="small" data-segdel="${pid}:${k}">Remove from list</button></div>${jobsHtml(jo(k))}</div>`:(()=>{const l=jo(k),last=l[l.length-1];return last?`<p class="sm"><b class="js-${last.status}">SAM 3D ${last.status}</b>${last.outputs.length?` · ${last.outputs.length} files`:''}</p>`:''})()}</div></li>`).join('')}</ol>
  ${(sg.missing||[]).length?`<details class="segmiss"><summary>${sg.missing.length} in the brief but not in the image</summary><ul>${sg.missing.map(m=>`<li>${esc(m)}</li>`).join('')}</ul><p class="why">Model these from the brief and the texts, not from this image.</p></details>`:''}</div></div>
  ${J.filter(j=>j.obj==null).length?`<div class="wholejobs"><p class="gh"><b>SAM 3D on the whole image</b></p>${jobsHtml(J.filter(j=>j.obj==null))}</div>`:''}<div class="segfoot"${sg.empty?' hidden':''}><button class="go" data-segcsv="${pid}">Copy SAM 3 prompts</button><button data-segjob="${pid}">Copy ComfyUI job</button><button data-segrun="${pid}"${segBusy.has(pid)?' disabled':''}>${segBusy.has(pid)?'Working…':'Break down again'}</button></div>`;bindComfy()}
function bindComfy(){const fi=document.getElementById('wfin');if(fi)fi.onchange=async()=>{const f=fi.files[0];if(!f)return;try{const j=JSON.parse(await f.text());if(j.nodes&&!Object.values(j).some(n=>n&&n.class_type)){say('That is the normal workflow file. In ComfyUI use Workflow → Export (API) and load that file.');return}st.comfy.workflow=j;st.comfy.name=f.name;log(null,`Loaded SAM 3D workflow ${f.name}`);renderSeg();dirty=true}catch(e){say('Could not read that workflow file.')}};
  const t=document.getElementById('cftest');if(t)t.onclick=async()=>{const s=document.getElementById('cfstat');s.textContent='Asking ComfyUI…';try{const j=await (await fetch('/comfy/system_stats')).json();s.textContent=`ComfyUI is running (${(j.system&&j.system.comfyui_version)||'version unknown'}${j.devices&&j.devices[0]?', '+j.devices[0].name:''}).`}catch(e){s.textContent='ComfyUI is not reachable. Start it, and run serve.py with --comfy if it is not on 127.0.0.1:8188.'}}}
function segPick(k){segSel=segSel===k?-1:k;renderSeg()}
function segHover(k){document.querySelectorAll('#segbody [data-sk]').forEach(n=>n.classList.toggle('hl',+n.dataset.sk===k))}
function segJob(pid){const sg=st.seg[pid],im=st.images.find(i=>i.id===sg.img);return JSON.stringify({set:'EN-01',shot:pid,image:im?im.name:null,image_original:im?im.orig:null,stage:'segmentation',sam3_prompts:(sg.objects||[]).map(o=>o.sam_prompt),objects:(sg.objects||[]).map((o,k)=>({n:k+1,...o})),missing_from_image:sg.missing||[],made_on:sg.on,made_by:sg.by},null,1)}
async function segRun(pid){const it=st.iter[pid],im=st.images.find(i=>i.id===it.approved);if(!im||segBusy.has(pid))return;if(!canRun('qc')){say(whyCant('qc'));return}
  const p=P.find(x=>x.id===pid),a=im.analysis||{};
  const q=CTX+`\n\nThis approved Midjourney image is the modelling reference for EN-01 ${pid} (${p.title}), type ${p.type} (${TYPE[p.type]}).\nPrompt it was made from: ${vText(pid,im.pv)}\nWhy the shot exists: ${p.why}\nStory checks: ${storyOf(pid).join('; ')}\n${(a.modelling_notes||[]).length?'Modelling notes from QC: '+a.modelling_notes.join('; '):''}\n\nYou are the CG supervisor breaking this image down for the 3D team before segmentation. List every distinct physical object or repeated element they must build, in order of importance. Group identical repeats into one entry with a count. Leave out sky, haze and light. Then list what the brief asks for but the image does not show.\nReturn only JSON: {"objects":[{"name":"short name","kind":"hero|kit piece|repeat|set dressing|background|vegetation|water|prop","count":1,"brief_ref":"the prompt phrase or story fact it comes from, or 'not in brief'","sam_prompt":"a 1-5 word noun phrase that a text-prompted segmentation model (SAM 3) can find in the image, for example 'crystal pillar'","box":[x0,y0,x1,y1],"occluded":"none|partial|heavy","route":"model by hand|modular kit|scatter instance|sculpt|image-to-3D candidate|matte painting","notes":"what the modeller must know: shape, parts, material"}],"missing":["..."]}. box is one clear instance, as fractions 0-1 of image width and height, top-left origin.`;
  segBusy.add(pid);render();say(`Breaking ${im.name} down into objects…`);runAdd(`${pid}: breaking ${im.name} down into objects with ${provName('qc')}…`);
  try{const b=await blobOf(im);const r=await llm('qc',q,{meta:{pid,job:'seg'},images:[b],modelTier:'default'});const t=r.text||'';const j=JSON.parse(t.slice(t.indexOf('{'),t.lastIndexOf('}')+1));
    const cl=v=>Math.max(0,Math.min(1,+v||0));const objs=(Array.isArray(j.objects)?j.objects:[]).map(o=>({name:String(o.name||'object'),kind:String(o.kind||''),count:Math.max(1,parseInt(o.count)||1),brief_ref:String(o.brief_ref||''),sam_prompt:String(o.sam_prompt||o.name||'').split(/\s+/).slice(0,6).join(' '),box:Array.isArray(o.box)&&o.box.length===4?o.box.map(cl):null,occluded:String(o.occluded||'none'),route:String(o.route||''),notes:String(o.notes||'')}));
    st.seg[pid]={img:im.id,on:new Date().toISOString().slice(0,10),by:provName('qc'),objects:objs,missing:(Array.isArray(j.missing)?j.missing:[]).map(String)};
    log(pid,`Broke ${im.name} into ${objs.length} objects for segmentation`);runAdd(`${pid}: ${objs.length} objects listed for segmentation${st.seg[pid].missing.length?`; ${st.seg[pid].missing.length} brief items are not in the image`:''}.`,'prompt',objs.map((o,k)=>`${k+1}. ${o.name} (${o.sam_prompt}) x${o.count}: ${o.route}`).join('\n'));
    say(`${pid}: ${objs.length} objects ready.`);
  }catch(e){runAdd(`${pid}: the object breakdown failed${e&&e.message?': '+e.message:''}.`,'err');say('The object breakdown failed; try again.')}
  segBusy.delete(pid);render();if(segCur===pid)renderSeg();else if(st.seg[pid]&&st.seg[pid].img===(st.iter[pid]||{}).approved)segOpen(pid);save()}
function rowHtml(p){
  const it=st.iter[p.id],VV=visV(p.id),vs=vers(p.id).filter(v=>VV.includes(v.v)),av=vs.find(v=>v.v===it.view)||vs[vs.length-1],mine=st.images.filter(i=>i.prompt===p.id);
  const cnt=v=>mine.filter(i=>i.pv===v).length,s=status(p.id);
  const chips=vs.length?`<label class="vsel">Version <select data-vsel="${p.id}">${vs.slice().reverse().map(v=>`<option value="${v.v}"${v.v===av.v?' selected':''}>${fmtV(v.v)}${v.v===it.active?' (latest)':''} · ${cnt(v.v)} image${cnt(v.v)===1?'':'s'}</option>`).join('')}</select></label>`:'';
  const groups=[av].map(v=>{const g=mine.filter(i=>i.pv===v.v),b=best(g);
    return `<div class="grp"><p class="gh"><b>${fmtV(v.v)}</b>${v.v===it.active?' · latest iteration':' · earlier iteration'} · ${g.length} image${g.length===1?'':'s'}${b?` · best ${score(b.analysis)}`:''}</p>${g.length?`<div class="shots" tabindex="0" aria-label="${p.id} ${fmtV(v.v)} images">${g.map(i=>shotHtml(i,b===i&&g.length>1,p.id)).join('')}</div>`:`<p class="empty">No images in ${fmtV(v.v)} yet. Run its prompt in Midjourney, then add the images here.</p>`}${(()=>{const ck=g.filter(i=>i.analysis&&!qc(i).pending),ps=ck.filter(qcPass).length,fl=g.filter(i=>i.failed).length;
      const res=!g.length?'not used yet':!ck.length&&!fl?'not checked yet':`${ps} of ${ck.length+fl} checked image${ck.length+fl===1?'':'s'} passed QC`+(g.length>ck.length+fl?`, ${g.length-ck.length-fl} still to check`:'');
      return `<div class="used"><p class="gh"><b>Prompt used for ${fmtV(v.v)}</b> · ${res}${v.orig?' · original prompt':v.from?` · written from ${fmtV(v.from)}${v.by?' by '+esc(v.by):''}`:''}</p><pre>${esc(v.text)}</pre>${!v.orig&&v.changes&&v.changes.length?`<p class="gh">What changed from the version before</p><ul class="hist">${v.changes.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>`:''}<button class="small" data-copy="${p.id}:${v.v}">Copy prompt</button></div>`})()}</div>`}).join('');
  const hist=st.log.filter(l=>l.pid===p.id).slice(-30).reverse();
  return `<section class="row" id="${p.id.toLowerCase()}"><div class="pcard"><p class="pmeta"><b>EN-01 ${p.id}</b><span class="t ${p.type==='B'?'tB':''}">${p.type} · ${TYPE[p.type].split(':')[0]}</span><span class="sp st-${s}">${SL[s]}</span></p><h3>${esc(p.title)}</h3>
  ${chips}
  <details data-k="pr-${p.id}"><summary>Prompt ${fmtV(av.v)}${av.orig?' (original)':''}</summary><p class="why">${esc(p.why)}</p><pre>${esc(av.text)}</pre>${!av.orig&&av.changes&&av.changes.length?`<ul class="hist">${av.changes.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>`:''}<div class="ovbtn"><button class="small" data-copy="${p.id}:${av.v}">Copy prompt</button>${!av.orig&&!cnt(av.v)?`<button class="small" data-vdel="${p.id}:${av.v}">Delete ${fmtV(av.v)}</button>`:''}</div></details>
  <label class="btn small">Add images<input type="file" accept="image/*" multiple hidden data-for="${p.id}"></label>${npHtml(p,it,mine)}
  ${segHtml(p.id)}${bmHtml(p.id)}
  ${hist.length?`<details data-k="hi-${p.id}"><summary>History (${hist.length})</summary><ul class="hist">${hist.map(h=>`<li>${esc(h.at)} · ${esc(h.text)}</li>`).join('')}</ul></details>`:''}</div>
  <div>${groups}</div></section>`;
}
function render(){
  syncIter();renderOverview();
  const fa=document.activeElement,fsel=fa&&fa.dataset?(fa.dataset.bf?`[data-bf="${fa.dataset.bf}"]`:fa.dataset.bc?`[data-bc="${fa.dataset.bc}"]`:fa.dataset.bon?`[data-bon="${fa.dataset.bon}"]`:null):null;const keepO=new Set([...document.querySelectorAll('details[data-k][open]')].map(d=>d.dataset.k));const keepT={};document.querySelectorAll('.np textarea').forEach(t=>{if(t.value)keepT[t.id]=t.value});
  const ims=st.images,done=ims.filter(i=>i.analysis),c=k=>done.filter(i=>i.analysis.verdict===k).length,S=P.map(p=>status(p.id));
  $('#counts').innerHTML=`<span><b>${ims.length}</b> images</span><span><b>${done.length}</b> analysed</span><span><b>${c('use')}</b> use</span><span><b>${c('fix')}</b> fix</span><span><b>${c('reject')}</b> reject</span><span><b>${S.filter(x=>x==='approved').length}</b> of 16 prompts approved</span>`;
  $('#filters').innerHTML=[['all','All',16],...Object.keys(SL).map(k=>[k,SL[k],S.filter(x=>x===k).length])].map(([k,l,n])=>`<button data-f="${k}" aria-pressed="${F===k}">${l} · ${n}</button>`).join('');
  const vis=P.filter(visible);
  $('#pt').innerHTML=vis.length?vis.map(p=>{const it=st.iter[p.id],mine=ims.filter(i=>i.prompt===p.id),b=best(mine),s=status(p.id),ap=ims.find(i=>i.id===it.approved);
    return `<tr><td><a href="#${p.id.toLowerCase()}">${p.id}</a> ${esc(p.title)}</td><td class="n">${fmtV(it.active)}</td><td class="n">${mine.filter(i=>i.pv===it.active).length} now · ${mine.length} all</td><td class="n">${b?score(b.analysis):'none'}${mine.some(i=>i.analysis&&i.pv===it.active)?` · ${mine.filter(i=>i.pv===it.active&&qcPass(i)).length} of ${mine.filter(i=>i.pv===it.active&&i.analysis).length} pass QC`:''}</td><td><span class="sp st-${s}">${SL[s]}</span></td><td>${ap?esc(ap.name):'none'}</td></tr>`}).join(''):'<tr><td colspan="6">No prompts match.</td></tr>';
  const un=ims.filter(i=>!i.prompt);
  $('#unsorted').innerHTML=un.length?`<section class="row"><div class="pcard"><p class="pmeta"><b>Unsorted</b></p><h3>Images without a prompt id</h3><p class="why">Open one and choose its prompt, or rename the file with P01 to P16 before importing.</p></div><div class="shots">${un.map(i=>shotHtml(i,false,null)).join('')}</div></section>`:'';
  $('#rows').innerHTML=vis.map(rowHtml).join('');
  for(const k in keepT){const t=document.getElementById(k);if(t)t.value=keepT[k]}
  document.querySelectorAll('details[data-k]').forEach(d=>{if(keepO.has(d.dataset.k))d.open=true});
  if(fsel&&!document.getElementById('bmov')?.contains(fa)){const n=document.querySelector('#rows '+fsel);if(n)n.focus()}
  if(cur)fillOv();
}
async function shrink(file){
  const url=URL.createObjectURL(file);const img=new Image();img.src=url;await img.decode();
  const k=Math.min(1,1600/Math.max(img.naturalWidth,img.naturalHeight));const c=document.createElement('canvas');
  c.width=Math.round(img.naturalWidth*k);c.height=Math.round(img.naturalHeight*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);
  const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.88));return{blob,w:c.width,h:c.height};
}
async function importFiles(files,forced,fv){
  files=[...files].filter(f=>f.type.startsWith('image/'));if(!files.length)return;
  let n=0,failed=0;const per={},bad=[];
  for(const f of files){
    say(`Importing ${++n} of ${files.length}: ${f.name}`);
    try{const {blob,w,h}=await shrink(f);const nm=parseName(f.name),pid=forced||nm.pid;
      let pv=pid?(fv&&forced?fv:forced?st.iter[pid].view:st.iter[pid].active):1;if(pid&&nm.v&&(!forced||!nm.pid||nm.pid===forced)){if(visV(pid).includes(nm.v))pv=nm.v;else bad.push(f.name)}
      const im={id:Date.now().toString(36)+Math.random().toString(36).slice(2,7),name:f.name,prompt:pid,pv,take:nm.take,w,h,added:new Date().toISOString().slice(0,10),analysis:null};
      if(assets){try{const r=await assets.upload(blob);im.asset=r.id}catch(e){failed++}}
      im.orig=f.name;if(pid)autoName(im);local.set(im.id,blob);im.local=URL.createObjectURL(blob);st.images.push(im);if(pid)per[pid]=(per[pid]||0)+1;render();
    }catch(e){failed++}
  }
  for(const pid in per)log(pid,`Imported ${per[pid]} image${per[pid]===1?'':'s'}`);
  say(`Imported ${files.length-failed} image${files.length===1?'':'s'}.${bad.length?` ${bad.length} named an iteration that does not exist yet and went into the current one: ${bad.join(', ')}.`:''}${failed?` ${failed} could not be stored and stay only until you close the page.`:''}${assets?'':' This view cannot store images, so they stay only until you close the page.'}`);
  render();save();
}
async function blobOf(im){if(local.has(im.id))return local.get(im.id);const r=await fetch(srcOf(im));const b=await r.blob();local.set(im.id,b);return b}
function ask(im){
  const p=P.find(x=>x.id===im.prompt);
  return CTX+"\n\n"+(p?`The attached image was generated in Midjourney from prompt EN-01 ${p.id}, iteration ${fmtV(im.pv)}, type ${p.type} (${TYPE[p.type]}).\nPrompt: ${vText(p.id,im.pv)}\nWhy this prompt exists: ${p.why}`:"The attached image has no prompt id; judge it against the set as a whole and name the closest of prompts P01 to P16 in prompt_fix.")+
  "\n\nYou are the art director checking this image as a 3D modelling reference. Judge only what you can see. For type B, also judge whether it is truly orthographic, evenly lit and readable as construction. Midjourney often adds Greek or Mughal forms, domes, text or watermarks: name any you see.\nScore scale for every score: 9-10 production-ready; 7-8 usable as a reference with small fixes; 5-6 major problems; 0-4 wrong subject or unusable. Score what is there; do not mark down for details the framing cannot show.\n\nQC checks: answer each one in this order. Set visible to false when the detail is too small, hidden, cropped or otherwise impossible to judge at this framing; then pass does not matter. Otherwise set pass to true or false. Add a short note.\n"+checksFor(im).map((c,i)=>(i+1)+'. '+c).join('\n')+"\nReturn only JSON, no prose, with these keys: checks (array, one {\"check\":\"...\",\"visible\":true,\"pass\":true,\"note\":\"...\"} per QC check, same order), prompt_match (0-10), story_fit (0-10, against the texts and film choices above), modelling_use (0-10), verdict (\"use\", \"fix\" or \"reject\"), summary (one sentence), matches (array of short strings), problems (array of short strings), forbidden (array of avoided elements seen; empty if none), modelling_notes (array: proportions, part counts, mouldings, materials a modeller can take), prompt_fix (a revised Midjourney prompt that fixes the problems, or an empty string).";
}
let RUN=null;const segBusy=new Set();
function renderOverview(){const el=document.getElementById('ovw');if(!el)return;const ims=st.images;if(!ims.length){el.hidden=true;return}el.hidden=false;
  const cat=i=>i.failed?'error':!i.analysis?'new':qcPass(i)?'pass':qc(i).fail?'fail':'re';const N={pass:0,fail:0,re:0,new:0,error:0};for(const i of ims)N[cat(i)]++;
  const L=[['pass','QC pass'],['fail','QC fail'],['re','Re-check'],['new','Not checked'],['error','Check failed']].filter(([k])=>N[k]);
  const why={};for(const i of ims)if(i.analysis&&qc(i).fail)for(const r of qc(i).R)if(!r.ok&&!r.miss)why[r.k]=(why[r.k]||0)+1;
  const top=Object.entries(why).sort((a,b)=>b[1]-a[1]).slice(0,6),mx=top.length?top[0][1]:1,nf=N.fail;
  el.innerHTML=`<div class="ow1"><h4>All ${ims.length} images</h4><div class="seg">${L.map(([k,l])=>`<i class="s-${k}" style="flex:${N[k]}" title="${l}: ${N[k]}"></i>`).join('')}</div><p class="lg">${L.map(([k,l])=>`<span><i class="s-${k}"></i>${l} <b>${N[k]}</b></span>`).join('')}</p></div>${top.length?`<div class="ow2"><h4>Why images fail QC (${nf} failed)</h4>${top.map(([k,n])=>`<div class="wb"><span>${esc(k)}</span><i><b style="width:${Math.round(n/mx*100)}%"></b></i><span class="n">${n}</span></div>`).join('')}</div>`:''}`}
function failReasons(im){if(im.failed)return['The check could not run: try again'];const q=qc(im);if(!q||q.pass)return[];return q.R.filter(r=>!r.ok&&!r.tol&&(!r.miss||!q.fail)).map(r=>r.miss?r.k+' (not checked yet)':r.layer==='Scores'?`${r.k} (${String(r.val).replace(/, [a-z ]+ mark$/,'')})`:r.k)}
function runAdd(t,kind,extra){if(!RUN)RUN={live:false,start:Date.now(),total:0,open:true,items:[]};if(kind==='prompt')RUN.open=true;RUN.items.push({t,kind:kind||'note',extra});renderRun()}
function renderRun(){const el=document.getElementById('runp');if(!el||!RUN)return;el.hidden=false;
  const done=RUN.items.filter(x=>x.img&&x.state!=='wait'&&x.state!=='busy').length,tot=RUN.total,pct=tot?Math.round(done/tot*100):0;
  const el_t=(Date.now()-RUN.start)/1000,per=done?el_t/done:0,left=RUN.live&&done?Math.round(per*(tot-done)):null;
  const c=k=>RUN.items.filter(x=>x.state===k).length;
  el.innerHTML=`<div class="rh"><b>${RUN.live?'Analysing':RUN.total?'Analysis finished':'Prompt log'}</b><span>${done} of ${tot} images · ${c('pass')} pass · ${c('fail')} fail${c('error')?` · ${c('error')} could not run`:''}${RUNCOST>0?` · $${RUNCOST.toFixed(3)}`:''}${(()=>{const np=RUN.items.filter(x=>x.kind==='prompt').length;return np?` · ${np} new prompt${np===1?'':'s'}`:''})()}${left!==null?` · about ${left<60?left+' s':Math.round(left/60)+' min'} left`:''}</span>${RUN.live?'':'<button class="small" id="runx">Hide</button>'}</div>
  <div class="rbar" role="progressbar" aria-valuemin="0" aria-valuemax="${tot}" aria-valuenow="${done}"><i style="width:${pct}%"></i></div>
  <details class="rlog"${RUN.open?' open':''}><summary>Run log (${RUN.items.length})</summary><ol>${RUN.items.slice().reverse().map(x=>x.img?`<li class="r-${x.state}"><b>${esc(x.name)}</b> · ${esc(x.pid||'unsorted')} ${x.v?fmtV(x.v):''} · ${x.state==='wait'?'waiting':x.state==='busy'?esc(x.phase||'Claude is looking at it…'):x.state==='pass'?`QC pass ${x.score}`:x.state==='fail'?`QC fail ${x.score}: ${esc(x.reasons.slice(0,3).join('; '))}${x.reasons.length>3?` and ${x.reasons.length-3} more`:''}`:x.state==='re-check'?`${x.score}, some checks still to run`:esc(x.err||'could not run')}${x.secs?` · ${x.secs} s`:''}</li>`:`<li class="r-${x.kind}">${esc(x.t)}${x.extra?`<details><summary>See the new prompt</summary><pre>${esc(x.extra)}</pre></details>`:''}</li>`).join('')}</ol></details>`;
  const d=el.querySelector('details');d.ontoggle=()=>{RUN.open=d.open};const x=document.getElementById('runx');if(x)x.onclick=()=>{el.hidden=true}}
async function analyze(list){
  if(!canRun('qc')){say(whyCant('qc'));return}
  if(st.llm.qc!=='ollama')try{const lim=await sampleFn.limits();if(lim&&lim.images===false){say('Image analysis is not available for this account.');return}}catch(e){}
  if(!list.length){say('Nothing to analyse: every image already has a result. Open an image to check it again.');return}
  ctl=new AbortController();$('#stop').hidden=false;$('#an').disabled=true;let n=0,ok=0;
  RUNCOST=0;RUN={live:true,start:Date.now(),total:list.length,open:RUN?RUN.open:false,items:list.map(im=>({img:true,id:im.id,name:im.name,pid:im.prompt,v:im.pv,state:'wait'}))};renderRun();
  for(const im of list){
    if(ctl.signal.aborted)break;const it=RUN.items.find(x=>x.id===im.id),t0=Date.now();it.state='busy';
    say(`Analysing ${++n} of ${list.length}: ${im.name}`);busy.add(im.id);render();renderRun();
    try{const b=await blobOf(im);it.phase='Claude is looking at it…';renderRun();
      const r=await llm('qc',ask(im),{meta:{pid:im.prompt,job:'qc'},images:[b],signal:ctl.signal,modelTier:'default',onText:({text})=>{if(text&&it.phase!=='Writing the result…'){it.phase='Writing the result…';renderRun()}}});
      const t=r.text||'';const j=JSON.parse(t.slice(t.indexOf('{'),t.lastIndexOf('}')+1));
      j.on=new Date().toISOString().slice(0,10);j.asked=checksFor(im);j.fmt=2;j.by=provName('qc');im.analysis=j;delete im.failed;ok++;
      const q=qc(im);it.score=score(j);it.state=q.pass?'pass':q.fail?'fail':'re-check';it.reasons=failReasons(im);
      if(im.prompt)log(im.prompt,`Checked ${im.name}: QC ${q.pass?'pass':'fail'} ${score(j)}`);
    }catch(e){busy.delete(im.id);it.state='error';
      if(e&&e.code==='not_granted'){it.err='not allowed';say('Analysis was not allowed. Allow Claude access when asked, then press Analyze again.');break}
      if(e&&e.code==='budget'){it.err=e.message;it.state='error';say('Stopped: '+e.message);break}
      if(e&&e.code==='rate_limited'){it.err='too many requests';say('Too many requests for now. Wait a minute, then press Analyze again; finished results are kept.');break}
      if(ctl.signal.aborted){it.state='wait';break}
      it.err='the check could not run'+(e&&e.message?': '+e.message:'');im.failed=true;if(im.prompt)log(im.prompt,`Check failed for ${im.name}`);say(`Could not check ${im.name}.`);}
    it.secs=Math.round((Date.now()-t0)/1000);busy.delete(im.id);render();renderRun();
  }
  $('#stop').hidden=true;$('#an').disabled=false;const stopped=ctl.signal.aborted;ctl=null;
  if(stopped)runAdd('Stopped by you. Finished results are kept.');
  await autoVersion();
  RUN.live=false;renderRun();
  if(ok){const np=P.filter(p=>status(p.id)==='needs-prompt').map(p=>p.id);say(`Analysed ${ok} image${ok===1?'':'s'}.${np.length?` Needs a new prompt: ${np.join(', ')}.`:''}`);}
  save();
}
async function autoVersion(){
  const before={};for(const p of P)before[p.id]=st.iter[p.id].active;syncIter();
  for(const p of P){const a=st.iter[p.id].active;if(a>before[p.id]){st.iter[p.id].view=a;log(p.id,`Every image in ${fmtV(before[p.id])} failed QC: opened ${fmtV(a)}`);runAdd(`${p.id}: every image in ${fmtV(before[p.id])} failed QC, so ${fmtV(a)} is open`)}}
  if(st.auto===false||!canRun('ctx'))return;
  syncIter();for(const p of P){const it=st.iter[p.id];if(status(p.id)!=='needs-prompt'||it.autoFrom===it.active||maxV(p.id)>it.active)continue;
    const c=st.images.filter(i=>i.prompt===p.id&&i.pv===it.active).length;it.autoFrom=it.active;
    log(p.id,`All ${c} image${c===1?'':'s'} in ${fmtV(it.active)} failed QC: writing the next iteration automatically`);runAdd(`${p.id}: all ${c} image${c===1?'':'s'} in ${fmtV(it.active)} failed QC, writing ${fmtV(maxV(p.id)+1)}…`);
    await genPrompt(p.id,'Every image in this iteration failed QC.')}}
async function genPrompt(pid,extra){
  if(!canRun('ctx')){say(whyCant('ctx'));return}
  const p=P.find(x=>x.id===pid);if(!p||genBusy.has(pid))return;
  const it=st.iter[pid],base=vText(pid,it.active);
  const ta=document.getElementById('nt-'+pid);const note=(extra||'')+(ta&&ta.value.trim()?'\nThe user asks: '+ta.value.trim():'');
  const found=st.images.filter(i=>i.prompt===pid).map(i=>i.failed?`- ${fmtV(i.pv)} ${i.name}: the check failed (no result).`:i.analysis?`- ${fmtV(i.pv)} ${i.name}: ${i.analysis.verdict} ${score(i.analysis)}/10. Problems: ${(i.analysis.problems||[]).join('; ')||'none'}. Avoided elements seen: ${(i.analysis.forbidden||[]).join('; ')||'none'}.`:'').filter(Boolean).join('\n');
  const q=CTX+`\n\nYou write Midjourney prompts for 3D modelling references for this set. Current prompt EN-01 ${p.id} ${fmtV(it.active)}, type ${p.type} (${TYPE[p.type]}):\n${base}\nWhy it exists: ${p.why}\n\nWhat images from this prompt's iterations showed:\n${found||'- no images checked yet.'}${note?'\n'+note:''}\n\nWrite one new Midjourney prompt for the same subject and image type that keeps the story facts above and fixes the problems, keeping what already worked. Rules: subject first, then the concrete facts from the texts, then the Indian building tradition, materials, light, camera; parameters last (--ar, --style raw, --s low for callouts, --no with the avoid list plus anything the images got wrong). Name only historical traditions and public-domain painters, never living artists. Never ask for Krishna or Vishnu as a figure. Return only JSON: {"prompt": "...", "changes": ["short reason for each change"]}.`;
  genBusy.add(pid);render();say(`Writing a new prompt for ${pid}…`);if(!extra||!/failed QC/.test(extra))runAdd(`${pid}: writing ${fmtV(maxV(pid)+1)} by hand…`);
  try{const r=await llm('ctx',q,{meta:{pid,job:'ctx'},modelTier:'default'});const t=r.text||'';const j=JSON.parse(t.slice(t.indexOf('{'),t.lastIndexOf('}')+1));
    if(!j.prompt)throw 0;const v=maxV(pid)+1,from=it.active;
    (st.prompts[pid]=st.prompts[pid]||[]).push({v,by:provName('ctx'),text:String(j.prompt),changes:Array.isArray(j.changes)?j.changes.map(String):[],on:new Date().toISOString().slice(0,10),from});
    it.active=v;it.view=v;it.approved=null;log(pid,`Wrote prompt ${fmtV(v)} from ${fmtV(from)} with ${provName('ctx')}`);const chg=(Array.isArray(j.changes)?j.changes:[]).map(String);runAdd(`${pid}: new prompt ${fmtV(v)} written from ${fmtV(from)} and opened.${chg.length?' What changed: '+chg.join('; ')+'.':''} Generate new images with it.`,'prompt',String(j.prompt));if(ta)ta.value='';
    genBusy.delete(pid);render();say(`${pid} ${fmtV(v)} is ready and is now the current iteration. Copy it, run it in Midjourney, and add the new images.`);save();
  }catch(e){genBusy.delete(pid);render();runAdd(`${pid}: the new prompt could not be written${e&&e.message?': '+e.message:e&&e.code?' ('+e.code+')':''}. Use Write by hand on its row, or Analyze again later.`,'err');
    say(e&&e.code==='not_granted'?'Writing was not allowed. Allow Claude access when asked, then try again.':e&&e.code==='rate_limited'?'Too many requests for now. Wait a minute, then try again.':`Could not write a prompt for ${pid}; try again.`)}
}
function qcHtml(im){const q=qc(im);if(!q)return'';const G={};for(const r of q.R)(G[r.layer]=G[r.layer]||[]).push(r);const lab=r=>r.unseen?'Not visible':r.ok?'Pass':r.miss?'Not checked':r.tol?'Fail (allowed)':'Fail';const cls=r=>r.unseen||r.miss?'qun':r.ok?'qok':r.tol?'qtol':'qno';
  return `<h4>QC: ${q.pass?'pass':q.fail?'fail':'still to check'}${im.human?` · ${esc(im.human.by==='you'?'approved by you':'')}`:''}</h4><p class="why">Studio checks always fail an image. Up to ${bench(im.prompt).mj} other check${bench(im.prompt).mj===1?'':'s'} may fail. Details too small or hidden to judge count as not visible, never as a fail.</p>${Object.entries(G).map(([l,rs])=>`<p class="ql">${esc(l)}</p><ul class="qcl">${rs.map(r=>`<li class="${cls(r)}">${lab(r)} · ${esc(r.k)}${r.val?` · ${esc(r.val)}`:''}</li>`).join('')}</ul>`).join('')}${q.pass?'<p class="status">Passes QC: approve it to send it on to segmentation (the next stage).</p>':''}`}
function meter(l,v){v=num(v);return `<div class="meter"><span>${l}</span><i><b style="width:${v*10}%"></b></i><span>${v}</span></div>`}
function lst(h,a,c){a=Array.isArray(a)?a.filter(Boolean):[];return a.length?`<h4>${h}</h4><ul class="${c||''}">${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
function fillOv(){
  const im=st.images.find(i=>i.id===cur);if(!im){closeOv();return}const a=im.analysis;
  $('#ovimg').src=srcOf(im);$('#ovimg').alt=im.name;$('#ovt').textContent=im.name+(im.orig&&im.orig!==im.name?' (uploaded as '+im.orig+')':'');
  $('#ovsel').innerHTML='<option value="">Unsorted</option>'+P.map(p=>`<option value="${p.id}"${p.id===im.prompt?' selected':''}>${p.id} · ${esc(p.title)}</option>`).join('');
  $('#ovver').innerHTML=im.prompt?vers(im.prompt).filter(v=>visV(im.prompt).includes(v.v)||v.v===im.pv).map(v=>`<option value="${v.v}"${v.v===im.pv?' selected':''}>${fmtV(v.v)}${v.orig?' original':''}</option>`).join(''):'<option>Choose a prompt first</option>';
  $('#ovver').disabled=!im.prompt;
  $('#ovres').innerHTML=busy.has(im.id)?'<p class="status">Checking this image…</p>':a?`<p class="vd ${vcls(a)}">${esc(VL[a.verdict]||a.verdict)} · ${score(a)} / 10</p><p>${esc(a.summary)}</p>${qcHtml(im)}${meter('Matches the prompt',a.prompt_match)}${meter('Fits the texts',a.story_fit)}${meter('Use for modelling',a.modelling_use)}${lst('Agrees',a.matches)}${lst('Disagrees',a.problems)}${lst('Avoided elements seen',a.forbidden,'bad')}${lst('For the modeller',a.modelling_notes)}${a.prompt_fix?`<h4>Revised prompt</h4><pre>${esc(a.prompt_fix)}</pre><button class="small" data-fix="${esc(im.id)}">Copy revised prompt</button>`:''}<p class="status">Checked ${esc(a.on||'')}${a.by?' by '+esc(a.by):''}</p>`:im.failed?'<p class="status">The check failed for this image. Try again, or write a new prompt.</p>':'<p class="status">Not analysed yet.</p>';
  $('#ovgen').hidden=!im.prompt||!(im.failed||(a&&!qcPass(im)));
  const ap=im.prompt&&st.iter[im.prompt].approved===im.id;
  $('#ovok').hidden=!im.prompt;$('#ovok').textContent=ap?'Remove approval':qcPass(im)?'Approve as modelling reference':'Approve anyway (override QC)';
  $('#ovan').textContent=a?'Check again':'Analyze this image';
}
let lastFocus=null,dirty=false,saveT=null;
function openOv(id){lastFocus=document.activeElement;cur=id;$('#ov').hidden=false;fillOv();$('#ovx').focus()}
function closeOv(){if($('#ov').hidden)return;$('#ov').hidden=true;cur=null;if(dirty){dirty=false;save()}if(lastFocus&&document.contains(lastFocus))lastFocus.focus()}
function save(){clearTimeout(saveT);saveT=setTimeout(doSave,1200)}
async function doSave(){
  if(!art)return;if(ctl||genBusy.size||!$('#ov').hidden){dirty=true;return}
  const keep=st.images.filter(i=>i.asset).map(({local:_l,...r})=>r);
  let html='';try{const r=await fetch('index.html',{cache:'no-store'});html=await r.text()}catch(e){}
  if(!/^\s*<!DOCTYPE html>/i.test(html)||!html.includes('id="state"')){say('Could not save this time; your images are still here.');return}
  const json=JSON.stringify({images:keep,prompts:st.prompts,iter:st.iter,log:st.log,auto:st.auto,bench:st.bench,llm:st.llm,seg:st.seg,sam3d:st.sam3d,comfy:st.comfy,ap:st.ap,costs:st.costs,budget:st.budget,sync:st.sync}).replace(/</g,'\\u003c');
  html=html.replace(/(<script type="application\/json" id="state">)[\s\S]*?(<\/script>)/,(m,a,b)=>a+json+b);
  try{await art.publish(html)}catch(e){if(e&&(e.code==='not_granted'||e.code==='not_writer'))say('You can view this board but not save to it.');else if(!(e&&e.code==='conflict'))say('Could not save this time; your images are still here.')}
}
function copy(t,btn){const done=()=>{const o=btn.textContent;btn.textContent='Copied';setTimeout(()=>btn.textContent=o,1400)};try{navigator.clipboard.writeText(t).then(done,()=>say('Copy was blocked; select the text and copy it by hand.'))}catch(e){say('Copy was blocked; select the text and copy it by hand.')}}
function notes(){
  const L=['# EN-01 reference review',''];
  for(const p of P){const it=st.iter[p.id],mine=st.images.filter(i=>i.prompt===p.id),g=st.prompts[p.id]||[];if(!mine.length&&!g.length)continue;
    const ap=mine.find(i=>i.id===it.approved);
    L.push(`## ${p.id} ${p.title}`,`Status: ${SL[status(p.id)]}. Current iteration ${fmtV(it.active)}.${ap?` Reference: ${ap.name}.`:''}`);
    for(const v of vers(p.id)){const gi=mine.filter(i=>i.pv===v.v&&i.analysis).sort((a,b)=>score(b.analysis)-score(a.analysis));if(!gi.length&&v.orig)continue;
      L.push(`### ${fmtV(v.v)}${v.orig?' (original)':''}`);if(!v.orig)L.push('Prompt: '+v.text);
      for(const i of gi){const a=i.analysis;L.push(`- ${i.name}: QC ${qcPass(i)?'pass':'fail'}, ${a.verdict} ${score(a)}/10. ${a.summary||''}`);{const fl=qc(i).R.filter(r=>!r.ok).map(r=>r.k);if(fl.length)L.push(`  - QC failed on: ${fl.join('; ')}`)}
        if((a.modelling_notes||[]).length)L.push(`  - For the modeller: ${a.modelling_notes.join('; ')}`);if((a.problems||[]).length)L.push(`  - Problems: ${a.problems.join('; ')}`);if((a.forbidden||[]).length)L.push(`  - Avoided elements seen: ${a.forbidden.join('; ')}`);}}
    L.push('');}
  return L.length>2?L.join('\n'):'';
}
function pipeData(){
  return JSON.stringify({set:'EN-01',exported:now(),prompts:P.map(p=>{const it=st.iter[p.id];return{id:p.id,title:p.title,type:p.type,status:status(p.id),current:it.active,
    reference:(st.images.find(i=>i.id===it.approved)||{}).name||null,approved_by:(st.images.find(i=>i.id===it.approved)||{}).human||null,segmentation:st.seg[p.id]||null,sam3d:st.sam3d[p.id]||[],benchmark:bench(p.id),
    versions:vers(p.id).map(v=>({v:v.v,open:visV(p.id).includes(v.v),from:v.from||null,on:v.on||null,prompt:v.text,changes:v.orig?[]:v.changes||[]})),
    images:st.images.filter(i=>i.prompt===p.id).map(i=>({name:i.name,v:i.pv,verdict:i.analysis?i.analysis.verdict:(i.failed?'failed':'unchecked'),score:i.analysis?+score(i.analysis):null,take:i.take||null,qc:i.analysis?(qcPass(i)?'pass':'fail'):null,qc_failed:i.analysis?qc(i).R.filter(r=>!r.ok).map(r=>r.k):[],summary:i.analysis?i.analysis.summary:null,problems:i.analysis?i.analysis.problems:[]})),
    history:st.log.filter(l=>l.pid===p.id)}})},null,1);
}
document.addEventListener('click',e=>{
  const t=e.target.closest('button');if(!t)return;const d=t.dataset;
  if(d.open)openOv(d.open);
  else if(d.f){F=d.f;render()}
  else if(d.copy){const [pid,v]=d.copy.split(':');copy(vText(pid,+v),t)}
  else if(d.act){const [pid,v]=d.act.split(':');st.iter[pid].view=+v;render()}
  else if(d.vdel){const [pid,v]=d.vdel.split(':');if(st.images.some(i=>i.prompt===pid&&i.pv===+v))return;st.prompts[pid]=(st.prompts[pid]||[]).filter(x=>x.v!==+v);st.iter[pid].active=maxV(pid);if(st.iter[pid].view===+v)st.iter[pid].view=st.iter[pid].active;log(pid,`Deleted prompt ${fmtV(v)}`);render();save()}
  else if(d.gen)genPrompt(d.gen);
  else if(d.segrun)segRun(d.segrun);
  else if(d.segopen)segOpen(d.segopen);
  else if(d.crun)comfyRun(d.crun,null);
  else if(d.crun1){const [pid,k]=d.crun1.split(':');comfyRun(pid,+k)}
  else if(d.segjob)copy(segJob(d.segjob),t);
  else if(d.segcsv)copy((st.seg[d.segcsv].objects||[]).map(o=>o.sam_prompt).join(', '),t);
  else if(d.segdel){const [pid,k]=d.segdel.split(':');const rm=st.seg[pid].objects.splice(+k,1)[0];log(pid,`Removed ${rm?rm.name:'an object'} from the segmentation list`);segSel=-1;render();renderSeg();dirty=true}
  else if(d.fix){const im=st.images.find(i=>i.id===d.fix);if(im)copy(im.analysis.prompt_fix,t)}
});
document.addEventListener('change',e=>{const i=e.target,d=i.dataset;
  if(d.vsel){st.iter[d.vsel].view=+i.value;render();return}
  if(d.bon){const o=st.bench.per[d.bon]=st.bench.per[d.bon]||{};o.on=i.checked;log(d.bon,i.checked?'Uses its own pass marks':'Back to the studio and type pass marks');render();bStat();save();return}
  if(d.bf){const [key,k]=d.bf.split(':'),o=bObj(key);const v=i.value.trim();
    if(v===''&&key!=='global')delete o[k];else{let x=Math.max(0,Math.min(10,+v||0));o[k]=x}if(/^P\d\d$/.test(key))log(key,'Changed its pass marks');render();bStat();save();return}
  if(d.bs){const o=bObj(d.bs);o.story=i.value.split('\n').map(x=>x.trim()).filter(Boolean);log(d.bs,'Changed its story checks');render();bStat();save();return}
  if(d.bc){const o=bObj(d.bc);o.checks=i.value.split('\n').map(x=>x.trim()).filter(Boolean);render();bStat();save();return}
if(i.type==='file'){importFiles(i.files,i.dataset.for||null);i.value=''}});
$('#q').addEventListener('input',e=>{Q=e.target.value.trim();render()});
$('#an').onclick=()=>analyze(st.images.filter(i=>!i.analysis||qc(i).miss));
$('#stop').onclick=()=>{if(ctl)ctl.abort();say('Stopped. Finished results are kept.')};
$('#notes').onclick=e=>{const t=notes();if(!t){say('No results yet: analyse some images first.');return}copy(t,e.currentTarget)};
$('#pjson').onclick=e=>copy(pipeData(),e.currentTarget);
$('#ovx').onclick=closeOv;
$('#ov').addEventListener('click',e=>{if(e.target.id==='ov')closeOv()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeOv()});
$('#ovsel').onchange=e=>{const im=st.images.find(i=>i.id===cur);if(!im)return;if(im.prompt&&st.iter[im.prompt].approved===im.id)st.iter[im.prompt].approved=null;im.prompt=e.target.value||null;im.pv=im.prompt?st.iter[im.prompt].active:1;im.analysis=null;delete im.failed;autoName(im);dirty=true;render()};
$('#ovver').onchange=e=>{const im=st.images.find(i=>i.id===cur);if(!im||!im.prompt)return;im.pv=+e.target.value;im.analysis=null;delete im.failed;autoName(im);dirty=true;render()};
$('#ovok').onclick=()=>{const im=st.images.find(i=>i.id===cur);if(!im||!im.prompt)return;const it=st.iter[im.prompt];
  if(it.approved===im.id){it.approved=null;delete im.human;log(im.prompt,`Removed approval of ${im.name}`)}else{const ov=!qcPass(im);it.approved=im.id;im.human={by:'you',on:new Date().toISOString().slice(0,10),override:ov,qc:im.analysis?(ov?'fail':'pass'):'unchecked'};log(im.prompt,`Approved ${im.name} (${fmtV(im.pv)}) as the modelling reference${ov?` by your decision, overriding QC${failReasons(im).length?': '+failReasons(im).slice(0,3).join('; '):''}`:''}`)}dirty=true;render()};
$('#ovgen').onclick=()=>{const im=st.images.find(i=>i.id===cur);if(!im||!im.prompt)return;const pid=im.prompt;closeOv();genPrompt(pid,`Focus on fixing image ${im.name}.`);const row=document.getElementById(pid.toLowerCase());if(row)row.scrollIntoView({block:'start'})};
$('#ovan').onclick=()=>{const im=st.images.find(i=>i.id===cur);if(im)analyze([im])};
$('#ovrm').onclick=async()=>{const im=st.images.find(i=>i.id===cur);if(!im)return;
  st.images=st.images.filter(i=>i!==im);if(im.prompt){if(st.iter[im.prompt].approved===im.id)st.iter[im.prompt].approved=null;log(im.prompt,`Removed ${im.name}`)}
  if(im.asset&&assets){try{await assets.delete(im.asset)}catch(e){}}dirty=true;closeOv();render();say(`Removed ${im.name}.`)};
document.addEventListener('dragover',e=>{e.preventDefault();document.body.classList.add('drop')});
document.addEventListener('dragleave',e=>{if(!e.relatedTarget)document.body.classList.remove('drop')});
document.addEventListener('drop',e=>{e.preventDefault();document.body.classList.remove('drop');const row=e.target.closest('.row[id]');importFiles(e.dataTransfer.files,row&&/^p\d\d$/.test(row.id)?row.id.toUpperCase():null)});
render();
function init(){if(!(window.claude&&window.claude.use))return false;
  claude.use('assets').then(a=>{assets=a}).catch(()=>{});
  claude.use('artifact').then(a=>{art=a}).catch(()=>{});
  claude.use('sample').then(s=>{sampleFn=s;updRun()}).catch(()=>{});return true}
if(!init())window.addEventListener('load',()=>{if(!init())updRun()});updRun();
function bStat(){const el=document.getElementById('bmstat');if(!el)return;const all=st.images.filter(i=>i.analysis),ps=all.filter(qcPass).length,mi=all.filter(i=>qc(i).miss).length;
  el.textContent=`${ps} of ${all.length} checked images pass QC.${mi?` ${mi} have not been checked against every QC check yet.`:''}`;const re=document.getElementById('bmre');re.hidden=!mi;re.textContent=`Check those ${mi} again`}
function bObj(key){if(key==='global')return st.bench.global;if(key.startsWith('type-'))return st.bench.type[key.slice(5)]=st.bench.type[key.slice(5)]||{};return st.bench.per[key]=st.bench.per[key]||{}}
function renderB(){const box=document.getElementById('bmbody');if(!box)return;
  const g=st.bench.global;
  box.innerHTML=`<p class="why">QC is step 3 of the pipeline. Before an image goes on to segmentation and 3D modelling, it must pass two kinds of test: scores (does it show what the prompt asked, does it agree with the texts, can a modeller build from it) and yes/no checks. The rules stack: studio rules apply to every image, image-type rules add what a key view, callout or detail needs, and each shot adds its own story checks (open "QC rules for this shot" on its row).</p><label class="chk"><input type="checkbox" id="autov"${st.auto!==false?' checked':''}> Auto versioning: when every image in a version fails QC, write the next version's prompt and open it</label>
  <h4>Studio rules: every EN-01 image</h4>${bmNums('global',g,null)}${chkArea('data-bc="global"','Checks for every image, one per line',g.checks)}
  ${['A','B','C'].map(t=>{const o=st.bench.type[t]||{};return `<details data-k="bt-${t}"><summary>${TNAME[t]} rules (${P.filter(p=>p.type===t).map(p=>p.id).join(', ')})</summary><p class="why">${esc(TYPE[t])}. Blank boxes use the studio pass mark.</p>${bmNums('type-'+t,o,g)}${chkArea(`data-bc="type-${t}"`,'Checks for this kind of image, one per line',o.checks)}</details>`}).join('')}
  <p class="status" id="bmstat"></p><div class="ovbtn"><button class="go" id="bmre" hidden></button><button id="bmdef">Restore default rules</button></div>`;
  document.getElementById('autov').onchange=e=>{st.auto=e.target.checked;render();save()};bStat();document.getElementById('bmre').onclick=()=>{closeB();analyze(st.images.filter(i=>i.analysis&&qc(i).miss))};
  document.getElementById('bmdef').onclick=()=>{st.bench.global=JSON.parse(JSON.stringify(DEFB));st.bench.type=JSON.parse(JSON.stringify(TDEF));render();renderB();save()}}
const bo=document.createElement('div');bo.className='ov';bo.id='bmov';bo.hidden=true;bo.setAttribute('role','dialog');bo.setAttribute('aria-modal','true');bo.setAttribute('aria-labelledby','bmh');
bo.innerHTML='<div class="pipe pbox"><div class="phead"><h2 class="h2" id="bmh">Benchmarks: how images are judged</h2><button id="bmx">Close</button></div><div id="bmbody"></div></div>';document.body.appendChild(bo);
const bb=document.createElement('button');bb.id='bmb';bb.textContent='Benchmarks';const pj=document.getElementById('pjson');pj.parentNode.insertBefore(bb,pj);
let bf=null;function closeB(){if(bo.hidden)return;bo.hidden=true;if(bf&&document.contains(bf))bf.focus()}
bb.onclick=()=>{bf=document.activeElement;renderB();bo.hidden=false;document.getElementById('bmx').focus()};
document.getElementById('bmx').onclick=closeB;bo.addEventListener('click',e=>{if(e.target===bo)closeB()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeB()});
{const lead=document.querySelector('.lead');if(lead){const fl=document.createElement('ol');fl.className='flow';fl.setAttribute('aria-label','Pipeline stages');
  fl.innerHTML=[['Prompt','written from the texts',1],['Midjourney','you generate the images',1],['QC','Analyze checks them',1],['Segment','pick objects out (next)',0],['3D in ComfyUI','model from them (later)',0]].map(([b,t,on],i)=>`<li class="${on?'on':''}"><b>${i+1} ${b}</b><span>${t}</span></li>`).join('');lead.after(fl)}}
const go=document.createElement('div');go.className='ov';go.id='guide';go.hidden=true;go.setAttribute('role','dialog');go.setAttribute('aria-modal','true');go.setAttribute('aria-labelledby','gh');
go.innerHTML=`<div class="pipe pbox"><div class="phead"><h2 class="h2" id="gh">How this board works</h2><button id="gx">Close</button></div><p class="why">This board is the first stage of building the film's environments. It turns the story into Midjourney images that are good enough to model from. Each row is one EN-01 asset, called a shot here (P01 to P16).</p><ol class="steps"><li><b>Read the shot.</b> Open Prompt on a row: it shows the prompt and why the texts ask for it.</li><li><b>Generate.</b> Copy the prompt, run it in Midjourney, and press Add images on that row (or Import images at the top). Any file name works: images are renamed for you, for example EN-01_P01_v001_t001.jpg.</li><li><b>Check.</b> Press Analyze. Every image is scored against its prompt and the story, and given yes/no checks: this is QC. Open an image to see what passed and what failed.</li><li><b>Iterate.</b> If every image in a version fails, the next version's prompt is written for you from what failed, and opens as v002, v003 and so on. Generate again with it.</li><li><b>Approve.</b> When an image passes, open it and press Approve as modelling reference. Approved images go on to segmentation (next stage) and 3D modelling in ComfyUI (later).</li><li><b>Track.</b> Pipeline shows where every shot stands. Benchmarks sets how strict QC is. Copy pipeline data gives Claude the full record.</li></ol></div>`;document.body.appendChild(go);
const gb=document.createElement('button');gb.id='gb';gb.textContent='How it works';document.querySelector('.bar').appendChild(gb);
let gf=null;const closeG=()=>{if(go.hidden)return;go.hidden=true;try{localStorage.setItem('en01-guide-seen','1')}catch(e){}if(gf&&document.contains(gf))gf.focus()};
const openG=()=>{gf=document.activeElement;go.hidden=false;document.getElementById('gx').focus()};
gb.onclick=openG;document.getElementById('gx').onclick=closeG;go.addEventListener('click',e=>{if(e.target===go)closeG()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeG()});
try{if(!localStorage.getItem('en01-guide-seen'))openG()}catch(e){}
{const bar=document.querySelector('.bar');const rp=document.createElement('div');rp.id='runp';rp.className='runp';rp.hidden=true;rp.setAttribute('aria-live','polite');bar.after(rp);const ow=document.createElement('div');ow.id='ovw';ow.className='ovwb';ow.hidden=true;rp.after(ow);renderOverview()}
// ---- Autopilot: generate → import → analyze → new version, shot by shot (local edition)
if(!st.ap||typeof st.ap!=='object')st.ap={};
st.ap=Object.assign({gen:'comfy',per:4,maxv:4,autoApprove:false,sel:null,seen:[]},st.ap);
let AP={on:false,stop:false,pid:null,msg:'',mj:null};
function mjToGen(t){t=String(t);const i=t.search(/\s--[a-z]/i),pos=(i<0?t:t.slice(0,i)).trim(),par=i<0?'':t.slice(i);
  const no=par.match(/--no\s+(.*?)(?=\s+--[a-z]|$)/i),ar=par.match(/--ar\s+(\d+)\s*:\s*(\d+)/i);let w=1024,h=1024;
  if(ar){const r=+ar[1]/+ar[2],A=1024*1024;w=Math.round(Math.sqrt(A*r)/64)*64;h=Math.round(Math.sqrt(A/r)/64)*64}
  return{pos,neg:no?no[1].trim():'',w,h}}
function chaseText(wf,ref){const out=[];let id=Array.isArray(ref)?String(ref[0]):null;
  for(let g=0;g<8&&id&&wf[id];g++){const inp=wf[id].inputs||{};const ks=['text','clip_l','t5xxl','text_g','text_l'].filter(k=>typeof inp[k]==='string');if(ks.length){ks.forEach(k=>out.push([id,k]));break}
    const nx=inp.conditioning||inp.positive||inp.conditioning_1;id=Array.isArray(nx)?String(nx[0]):null}return out}
function genInfo(wf){const R={pos:[],neg:[],lat:[],seed:[],ph:false};if(!wf)return R;
  for(const [id,n] of Object.entries(wf))for(const [k,v] of Object.entries((n&&n.inputs)||{}))if(typeof v==='string'&&v.includes('{{')){R.ph=true;if(v.includes('{{PROMPT}}'))R.pos.push([id,k]);if(v.includes('{{NEGATIVE}}'))R.neg.push([id,k])}
  for(const [id,n] of Object.entries(wf)){const inp=(n&&n.inputs)||{};
    if(!R.pos.length&&inp.positive)R.pos.push(...chaseText(wf,inp.positive));
    if(!R.neg.length&&inp.negative)R.neg.push(...chaseText(wf,inp.negative));
    if(!R.pos.length&&/BasicGuider/.test(n.class_type||'')&&inp.conditioning)R.pos.push(...chaseText(wf,inp.conditioning));
    if(typeof inp.width!=='undefined'&&typeof inp.height!=='undefined'&&/latent/i.test(n.class_type||''))R.lat.push(id);
    for(const k of ['seed','noise_seed'])if(typeof inp[k]==='number'||inp[k]==='{{SEED}}')R.seed.push([id,k])}
  R.pos=R.pos.filter((x,i,a)=>a.findIndex(y=>y[0]===x[0]&&y[1]===x[1])===i);R.neg=R.neg.filter(x=>!R.pos.some(y=>y[0]===x[0]));return R}
async function comfyWait(id,stopCheck){const t0=Date.now();while(Date.now()-t0<60*60*1000){await new Promise(r=>setTimeout(r,2500));if(stopCheck&&stopCheck())return null;
  let h;try{h=(await (await fetch('/comfy/history/'+encodeURIComponent(id))).json())[id]}catch(e){continue}if(!h)continue;const ss=h.status||{};
  if(ss.status_str==='error'){const m=(ss.messages||[]).find(x=>x[0]==='execution_error');throw{message:m?String(m[1].exception_message||'').slice(0,200):'ComfyUI reported an error'}}
  if(ss.completed===false)continue;return h}throw{message:'timed out'}}
async function genComfy(pid,v,n){const wf=st.ap.genwf;if(!wf){runAdd(`${pid}: no image workflow loaded in Autopilot`,'err');return false}
  const info=genInfo(wf);if(!info.pos.length){runAdd(`${pid}: the image workflow has no prompt input I can find. Put {{PROMPT}} in its positive text.`,'err');return false}
  const g=mjToGen(vText(pid,v));const files=[];let left=n,job=0;
  while(left>0&&!AP.stop){const w=JSON.parse(JSON.stringify(wf)),batch=info.lat.length?Math.min(left,4):1;
    for(const [id,k] of info.pos){const cur=String(w[id].inputs[k]);w[id].inputs[k]=cur.includes('{{PROMPT}}')?cur.replace('{{PROMPT}}',g.pos):g.pos}
    for(const [id,k] of info.neg){const cur=String(w[id].inputs[k]);w[id].inputs[k]=cur.includes('{{NEGATIVE}}')?cur.replace('{{NEGATIVE}}',g.neg):g.neg}
    for(const id of info.lat){w[id].inputs.width=g.w;w[id].inputs.height=g.h;if('batch_size' in w[id].inputs)w[id].inputs.batch_size=batch}
    for(const [id,k] of info.seed)w[id].inputs[k]=Math.floor(Math.random()*2**31);
    AP.msg=`${pid} ${fmtV(v)}: generating ${n-left+1}${batch>1?`–${n-left+batch}`:''} of ${n} in ComfyUI (${g.w}×${g.h})`;renderAP();
    try{const r=await fetch('/comfy/prompt',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prompt:w,client_id:'en01-autopilot'})});const j=await r.json();
      if(!r.ok||!j.prompt_id)throw{message:(j.error&&j.error.message)||JSON.stringify(j.node_errors||j).slice(0,200)};
      const h=await comfyWait(j.prompt_id,()=>AP.stop);if(!h)break;
      for(const out of Object.values(h.outputs||{}))for(const f of (out.images||[]))if(f.type!=='temp'&&isImg(f.filename)){const b=await (await fetch('/comfy/view?'+new URLSearchParams({filename:f.filename,subfolder:f.subfolder||'',type:f.type||'output'}))).blob();files.push(new File([b],`comfy_${pid}_${f.filename}`,{type:b.type||'image/png'}))}
    }catch(e){runAdd(`${pid}: ComfyUI generation failed: ${e&&e.message?e.message:'is ComfyUI running?'}`,'err');return false}
    left-=batch;job++}
  if(!files.length)return false;await importFiles(files,pid,v);runAdd(`${pid} ${fmtV(v)}: ${files.length} image${files.length===1?'':'s'} generated in ComfyUI and imported`);return true}
async function mjStep(pid,v,n){const text=vText(pid,v);AP.mj={pid,v,text,need:n,got:0,since:Date.now()-2000,done:false};AP.msg=`${pid} ${fmtV(v)}: waiting for ${n} Midjourney images in your downloads folder`;renderAP();
  runAdd(`${pid} ${fmtV(v)}: Midjourney step. Copy the prompt, generate, and download ${n} images.`);
  const seen=new Set(st.ap.seen||[]);
  while(!AP.stop&&!AP.mj.done&&AP.mj.got<n){await new Promise(r=>setTimeout(r,3000));
    let list=[];try{list=(await (await fetch('/api/inbox?since='+AP.mj.since)).json()).files||[]}catch(e){continue}
    const fresh=list.filter(f=>!seen.has(f.name+'|'+f.mtime));if(!fresh.length)continue;const files=[];
    for(const f of fresh.slice(0,n-AP.mj.got)){seen.add(f.name+'|'+f.mtime);const b=await (await fetch('/api/inbox/file?'+new URLSearchParams({name:f.name}))).blob();files.push(new File([b],f.name,{type:b.type||'image/png'}))}
    st.ap.seen=[...seen].slice(-500);await importFiles(files,pid,v);AP.mj.got+=files.length;AP.msg=`${pid} ${fmtV(v)}: ${AP.mj.got} of ${n} Midjourney images received`;renderAP()}
  const got=AP.mj.got;AP.mj=null;renderAP();return got>0}
function bestPass(pid,v){let b=null;for(const i of st.images)if(i.prompt===pid&&i.pv===v&&qcPass(i)&&(!b||+score(i.analysis)>+score(b.analysis)))b=i;return b}
async function apShot(pid){for(let g=0;g<40&&!AP.stop;g++){syncIter();const it=st.iter[pid],s=status(pid);AP.pid=pid;
  if(s==='approved'){runAdd(`${pid}: done (approved)`);return}
  if(s==='to-approve'){if(st.ap.autoApprove){const b=bestPass(pid,it.active);if(b){it.approved=b.id;b.human={by:'autopilot',on:new Date().toISOString().slice(0,10),override:false,qc:'pass'};log(pid,`Autopilot approved ${b.name} (best QC pass)`);runAdd(`${pid}: autopilot approved ${b.name}`,'prompt');render();return}}runAdd(`${pid}: an image passes QC. It is waiting for you to approve it.`);return}
  if(s==='needs-images'){const ok=st.ap.gen==='comfy'?await genComfy(pid,it.active,st.ap.per):await mjStep(pid,it.active,st.ap.per);if(!ok){if(!AP.stop)runAdd(`${pid}: no images arrived; moving on`,'err');return}continue}
  if(s==='to-check'){AP.msg=`${pid} ${fmtV(it.active)}: checking images`;renderAP();const L=st.images.filter(i=>i.prompt===pid&&i.pv===it.active&&(!i.analysis||qc(i).miss));if(!L.length)return;await analyze(L);continue}
  if(s==='needs-prompt'){if(it.active>=st.ap.maxv){runAdd(`${pid}: every image failed up to ${fmtV(it.active)}, the autopilot limit. It needs you: check the failure reasons or approve one by hand.`,'err');return}
    const a0=it.active;AP.msg=`${pid}: writing ${fmtV(a0+1)}`;renderAP();await autoVersion();syncIter();if(st.iter[pid].active===a0){await genPrompt(pid,'Every image in this iteration failed QC.');syncIter()}
    if(st.iter[pid].active===a0){runAdd(`${pid}: could not open the next version; stopping this shot`,'err');return}continue}
  return}}
async function apRun(){if(AP.on)return;if(!LOCAL){say('Autopilot needs the local edition (it drives ComfyUI and reads your downloads folder).');return}
  if(!canRun('qc')){say(whyCant('qc'));return}if(st.ap.gen==='comfy'&&!st.ap.genwf){say('Load your ComfyUI image workflow in Autopilot first.');openAPpop();return}
  const sel=st.ap.sel||P.filter(p=>!['approved'].includes(status(p.id))).map(p=>p.id);const q=P.filter(p=>sel.includes(p.id));
  AP={on:true,stop:false,pid:null,msg:'Starting',mj:null};renderAP();runAdd(`Autopilot started: ${q.length} shot${q.length===1?'':'s'}, ${st.ap.gen==='comfy'?'ComfyUI':'Midjourney'}, ${st.ap.per} images per version, up to ${fmtV(st.ap.maxv)}`);
  for(const p of q){if(AP.stop)break;try{await apShot(p.id)}catch(e){runAdd(`${p.id}: autopilot error: ${e&&e.message?e.message:e}`,'err')}save()}
  runAdd(AP.stop?'Autopilot stopped by you.':'Autopilot finished.');AP.on=false;AP.mj=null;AP.msg='';renderAP();render();save()}
function renderAP(){const el=document.getElementById('apbar');if(!el)return;const b=document.getElementById('apb');if(b)b.textContent=AP.on?'Autopilot: on':'Autopilot';
  if(!AP.on){el.hidden=true;return}el.hidden=false;const m=AP.mj;
  el.innerHTML=`<div class="rh"><b>Autopilot</b><span>${esc(AP.msg||'')}</span><button class="small" id="apstop">Stop</button></div>${m?`<div class="mjstep"><p class="gh"><b>Midjourney step · ${esc(m.pid)} ${fmtV(m.v)}</b> · ${m.got} of ${m.need} images received</p><pre>${esc(m.text)}</pre><div class="ovbtn"><button class="go" id="mjcopy">Copy prompt</button><a class="btn" href="https://www.midjourney.com/imagine" target="_blank" rel="noopener">Open Midjourney</a><button id="mjdone">Done with this shot</button></div><p class="why">Paste the prompt in Midjourney, then download the images you want to check. They are picked up from your downloads folder and analysed automatically.</p></div>`:''}`;
  document.getElementById('apstop').onclick=()=>{AP.stop=true;if(ctl)ctl.abort();AP.msg='Stopping…';renderAP()};
  if(m){document.getElementById('mjcopy').onclick=e=>copy(m.text,e.currentTarget);document.getElementById('mjdone').onclick=()=>{if(AP.mj)AP.mj.done=true}}}
function openAPpop(){const box=document.getElementById('apbody');const A=st.ap,gi=genInfo(A.genwf),sel=A.sel||P.filter(p=>status(p.id)!=='approved').map(p=>p.id);
  box.innerHTML=`<p class="why">Autopilot runs the whole loop for each chosen shot: generate images from the current prompt version, import them, check them, and when every image fails, write the next version and go again. It stops a shot when an image passes QC (or approves the best one, if you allow it), or when it reaches the version limit.</p>${LOCAL?'':'<p class="hint">Autopilot needs the local edition: it drives ComfyUI and reads your downloads folder on your PC.</p>'}
  <h4>Where images come from</h4><label class="chk"><input type="radio" name="apgen" value="comfy"${A.gen==='comfy'?' checked':''}> ComfyUI text-to-image workflow (fully automatic)</label><label class="chk"><input type="radio" name="apgen" value="mj"${A.gen==='mj'?' checked':''}> Midjourney: you paste the prompt and download; the board does the rest</label>
  ${A.gen==='comfy'?`<p class="why">${A.genwf?`${esc(A.genName||'workflow')} · prompt into ${gi.pos.map(x=>'node '+x[0]).join(', ')||'nothing found'}${gi.neg.length?` · negative into node ${gi.neg.map(x=>x[0]).join(', ')}`:''}${gi.lat.length?` · size and batch into node ${gi.lat.join(', ')}`:''}`:'No image workflow loaded. In ComfyUI open a text-to-image workflow (for example Flux) and use Workflow → Export (API).'} The Midjourney prompt is converted: its text becomes the prompt, --no becomes the negative, --ar sets the size.</p><div class="ovbtn"><label class="btn small">${A.genwf?'Change image workflow':'Load image workflow (API JSON)'}<input type="file" accept=".json" hidden id="apwf"></label></div>`:`<p class="why" id="inboxst">Checking the downloads folder…</p>`}
  <div class="bmf"><label>Images per version<input type="number" min="1" max="12" data-ap="per" value="${A.per}"></label><label>Stop at version<input type="number" min="1" max="20" data-ap="maxv" value="${A.maxv}"><small>A shot that fails up to this version is handed back to you</small></label></div>
  <label class="chk"><input type="checkbox" data-ap="autoApprove"${A.autoApprove?' checked':''}> Approve the best passing image automatically</label>
  <h4>Shots</h4><div class="apsel">${P.map(p=>`<label class="chk"><input type="checkbox" data-aps="${p.id}"${sel.includes(p.id)?' checked':''}> ${p.id} ${esc(p.title)} <small>${SL[status(p.id)]}</small></label>`).join('')}</div>
  <div class="segfoot"><button class="go" id="apgo"${AP.on||!LOCAL?' disabled':''}>Start autopilot</button></div>`;
  box.querySelectorAll('input[name=apgen]').forEach(r=>r.onchange=()=>{A.gen=r.value;openAPpop();save()});
  box.querySelectorAll('[data-ap]').forEach(i=>i.onchange=()=>{const k=i.dataset.ap;A[k]=i.type==='checkbox'?i.checked:Math.max(1,parseInt(i.value)||1);save()});
  box.querySelectorAll('[data-aps]').forEach(i=>i.onchange=()=>{A.sel=[...box.querySelectorAll('[data-aps]:checked')].map(x=>x.dataset.aps);save()});
  const wi=document.getElementById('apwf');if(wi)wi.onchange=async()=>{try{const j=JSON.parse(await wi.files[0].text());if(j.nodes&&!Object.values(j).some(n=>n&&n.class_type)){say('That is the normal workflow file. Use Workflow → Export (API).');return}A.genwf=j;A.genName=wi.files[0].name;openAPpop();save()}catch(e){say('Could not read that workflow.')}};
  const ib=document.getElementById('inboxst');if(ib&&LOCAL)fetch('/api/inbox/status').then(r=>r.json()).then(j=>{ib.textContent=j.exists?`Downloads folder: ${j.dir}. New images there are imported into the shot being worked on.`:`The downloads folder ${j.dir} does not exist. Start serve.py with --watch "folder".`}).catch(()=>{ib.textContent='Could not reach serve.py.'});
  document.getElementById('apgo').onclick=()=>{document.getElementById('apov').hidden=true;apRun()}}

// ---- Sync between the hosted board and the local board (export file → import file)
if(!st.sync||typeof st.sync!=='object')st.sync={};
const b2u8=b=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(',')[1]);r.onerror=rej;r.readAsDataURL(b)});
async function syncExport(withImgs){const out={kind:'en01-board-sync',v:1,from:LOCAL?'local':'hosted',exported:new Date().toISOString(),state:JSON.parse(JSON.stringify({images:st.images.map(({local:_l,...r})=>r),prompts:st.prompts,iter:st.iter,log:st.log,bench:st.bench,seg:st.seg,sam3d:st.sam3d,costs:st.costs})),images:{}};
  if(withImgs){let n=0;for(const im of st.images){try{const b=await blobOf(im);out.images[im.id]=await b2u8(b);n++;setSyncMsg(`Packing images: ${n} of ${st.images.length}`)}catch(e){}}}
  const name=`EN-01_board_${out.from}_${out.exported.slice(0,16).replace(/[:T]/g,'-')}.json`,blob=new Blob([JSON.stringify(out)],{type:'application/json'});
  try{if(LOCAL){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove()}else{const d=await claude.use('downloads');if(!d)throw{message:'downloads are not available in this view'};await d.save({filename:name,data:blob})}
    st.sync.lastExport={at:now(),images:Object.keys(out.images).length};setSyncMsg(`Exported ${name} (${st.images.length} images${withImgs?'':', records only'}). Import it on the ${LOCAL?'online':'local'} board.`);save()}
  catch(e){setSyncMsg(e&&e.code==='declined'?'Export cancelled.':'Export failed: '+(e&&e.message?e.message:''))}}
async function syncImport(file,takeRules){let inc;try{inc=JSON.parse(await file.text())}catch(e){setSyncMsg('That file is not a board export.');return}
  if(!inc||inc.kind!=='en01-board-sync'||!inc.state){setSyncMsg('That file is not an EN-01 board export.');return}
  const S=inc.state,R={img:0,upd:0,ver:0,appr:0,seg:0,conf:[]},map={};
  for(const ii of S.images||[]){const m=st.images.find(i=>i.id===ii.id)||st.images.find(i=>i.orig&&i.orig===ii.orig&&i.prompt===ii.prompt&&i.w===ii.w&&i.h===ii.h);
    if(m){map[ii.id]=m.id;if(ii.analysis&&(!m.analysis||(ii.analysis.on||'')>(m.analysis.on||''))){m.analysis=ii.analysis;delete m.failed;R.upd++}if(ii.human&&!m.human)m.human=ii.human;continue}
    const b64=(inc.images||{})[ii.id];const rec={...ii};delete rec.asset;delete rec.local;
    if(b64){const bin=atob(b64),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);const blob=new Blob([u],{type:'image/jpeg'});
      if(assets){try{const r=await assets.upload(blob);rec.asset=r.id}catch(e){}}local.set(rec.id,blob);rec.local=URL.createObjectURL(blob)}
    else if(ii.asset&&inc.from===(LOCAL?'local':'hosted'))rec.asset=ii.asset;
    if(!rec.asset&&!rec.local){R.conf.push(`${ii.name}: no image data in the file (export with images), skipped`);continue}
    st.images.push(rec);map[ii.id]=rec.id;R.img++;setSyncMsg(`Importing images: ${R.img}`)}
  for(const [pid,list] of Object.entries(S.prompts||{}))for(const e of list||[]){const L=st.prompts[pid]=st.prompts[pid]||[],ex=L.find(x=>x.v===e.v);if(!ex){L.push(e);R.ver++}else if(ex.text!==e.text)R.conf.push(`${pid} ${fmtV(e.v)}: the two boards have different prompt text; kept this board's`)}
  for(const [pid,b] of Object.entries(S.iter||{})){const a=st.iter[pid];if(!a||!b)continue;a.opened=Math.max(a.opened||0,b.opened||0,b.active||0);
    const bap=b.approved?map[b.approved]||b.approved:null;if(bap&&!a.approved&&st.images.some(i=>i.id===bap)){a.approved=bap;R.appr++}else if(bap&&a.approved&&bap!==a.approved)R.conf.push(`${pid}: approved a different image on each board; kept this board's`)}
  const key=l=>l.at+'|'+l.pid+'|'+l.text,have=new Set(st.log.map(key));for(const l of S.log||[])if(!have.has(key(l)))st.log.push(l);st.log.sort((x,y)=>String(x.at).localeCompare(String(y.at)));if(st.log.length>500)st.log.splice(0,st.log.length-500);
  for(const [pid,sg] of Object.entries(S.seg||{})){if(!st.seg[pid]&&sg){st.seg[pid]={...sg,img:map[sg.img]||sg.img};R.seg++}}
  for(const [pid,jobs] of Object.entries(S.sam3d||{})){const L=st.sam3d[pid]=st.sam3d[pid]||[];for(const j of jobs||[])if(!L.some(x=>x.id===j.id))L.push(j)}
  const ck=new Set(st.costs.map(c=>c.id));for(const c of S.costs||[])if(c.id&&!ck.has(c.id))st.costs.push(c);
  if(takeRules&&S.bench)st.bench=S.bench;
  st.sync.lastImport={at:now(),from:inc.from,exported:inc.exported,...R,conf:R.conf.length};log(null,`Imported from the ${inc.from} board (${inc.exported.slice(0,16)}): ${R.img} images, ${R.upd} newer results, ${R.ver} versions, ${R.appr} approvals`);
  render();setSyncMsg(`Imported from the ${inc.from} board: ${R.img} new images, ${R.upd} newer QC results, ${R.ver} prompt versions, ${R.appr} approvals, ${R.seg} object lists.${R.conf.length?' Kept this board where they differ: '+R.conf.join('; ')+'.':''}`);dirty=true;save()}
function setSyncMsg(t){const e=document.getElementById('syncmsg');if(e)e.textContent=t}
function renderSync(){const box=document.getElementById('syncbody'),S=st.sync;
  box.innerHTML=`<p class="why">The online board (claude.ai) and the local board (serve.py on your PC) keep separate records. To bring them together, export from one and import into the other. Importing merges: new images, prompt versions, approvals and history are added; where both boards have a result for the same image, the newer one wins; where they disagree (a different approved image or prompt text), this board is kept and the difference is listed.</p>
  <h4>1. Export this ${LOCAL?'local':'online'} board</h4><label class="chk"><input type="checkbox" id="syimg" checked> Include the images (needed the first time; larger file)</label><div class="ovbtn"><button class="go" id="syexp">Export</button></div>
  <h4>2. Import from the ${LOCAL?'online':'local'} board</h4><label class="chk"><input type="checkbox" id="syrules"> Also take the other board's QC rules (benchmarks)</label><div class="ovbtn"><label class="btn">Choose an export file<input type="file" accept=".json,application/json" hidden id="syfile"></label></div>
  <p class="status" id="syncmsg">${S.lastImport?`Last import: ${esc(S.lastImport.at)} from the ${esc(S.lastImport.from)} board, ${S.lastImport.img} images, ${S.lastImport.ver} versions.`:''}${S.lastExport?` Last export: ${esc(S.lastExport.at)}.`:''}</p>`;
  document.getElementById('syexp').onclick=()=>syncExport(document.getElementById('syimg').checked);
  const f=document.getElementById('syfile');f.onchange=()=>{if(f.files[0])syncImport(f.files[0],document.getElementById('syrules').checked);f.value=''}}

function updRun(){const b=document.getElementById('an');if(b&&!ctl)b.disabled=!canRun('qc');const m=document.getElementById('mdb');if(m)m.textContent=`Models: ${st.llm.ctx==='ollama'||st.llm.qc==='ollama'?'local':'Claude'}`}
const mo=document.createElement('div');mo.className='ov';mo.id='mdov';mo.hidden=true;mo.setAttribute('role','dialog');mo.setAttribute('aria-modal','true');mo.setAttribute('aria-labelledby','mdh');
mo.innerHTML='<div class="pipe pbox"><div class="phead"><h2 class="h2" id="mdh">Models</h2><button id="mdx">Close</button></div><div id="mdbody"></div></div>';document.body.appendChild(mo);
function renderM(){const L=st.llm,box=document.getElementById('mdbody');const sel=(k)=>`<select data-llm="${k}"><option value="claude"${L[k]==='claude'?' selected':''}>Claude${sampleFn?'':LOCAL?' (needs an API key)':' (not available here)'}</option><option value="ollama"${L[k]==='ollama'?' selected':''}>Local model (Ollama)${LOCAL?'':' (local edition only)'}</option></select>`;
  box.innerHTML=`<p class="why">Two jobs use a model. <b>Context building</b> writes the Midjourney prompts from the story (new versions, hand-written versions). <b>Image QC</b> looks at each image and scores it. You can run either on Claude or on a local model through Ollama, for example Qwen. Every result records which model made it, so you can compare them.</p>${LOCAL?`<p class="${sampleFn?'why':'hint'}">${sampleFn?'Claude is connected through the Anthropic API with the key on your PC. API use is billed to your Anthropic Console account, separately from your Claude plan.':'Claude is not connected: set the ANTHROPIC_API_KEY environment variable on your PC, restart serve.py and reload this page.'}</p>`:''}${LOCAL?'':'<p class="hint">This is the hosted board: it cannot reach programs on your PC, so local models work only in the local edition (run serve.py from the VFX folder and open http://localhost:8765).</p>'}
  <div class="bmf"><label>Context building (prompts)${sel('ctx')}</label><label>Image QC (needs a vision model)${sel('qc')}</label></div>
  ${LOCAL?`<div class="bmf"><label>Claude model (local edition)<select data-llmv="claudeModel">${[['claude-haiku-5-5','Haiku 5.5: fastest, cheapest'],['claude-sonnet-5-5','Sonnet 5.5: balanced'],['claude-opus-5-5','Opus 5.5: strongest, slowest']].map(([v,l])=>`<option value="${v}"${L.claudeModel===v?' selected':''}>${l}</option>`).join('')}</select></label></div>`:''}<div class="bmf"><label>Local text model<input data-llmv="textModel" list="olm" value="${esc(L.textModel)}"><small>Writes prompts, for example qwen3-vl:8b or a Qwen text model</small></label><label>Local vision model<input data-llmv="visionModel" list="olm" value="${esc(L.visionModel)}"><small>Must read images, for example qwen3-vl:8b</small></label></div><datalist id="olm"></datalist>
  <div class="ovbtn"><button id="mdtest"${LOCAL?'':' disabled'}>Test the Ollama connection</button></div><p class="status" id="mdstat"></p>`;
  const t=document.getElementById('mdtest');t.onclick=async()=>{const s=document.getElementById('mdstat');s.textContent='Asking Ollama for its models…';try{const r=await fetch('/ollama/api/tags');const j=await r.json();const ms=(j.models||[]).map(m=>m.name);document.getElementById('olm').innerHTML=ms.map(m=>`<option value="${esc(m)}">`).join('');s.textContent=ms.length?`Connected. Installed: ${ms.join(', ')}`:'Connected, but no models are installed. Run: ollama pull qwen3-vl:8b'}catch(e){s.textContent='Could not reach Ollama. Is it running (ollama serve) and is serve.py running?'}}}
const mb=document.createElement('button');mb.id='mdb';document.getElementById('an').after(mb);updRun();
function mkPop(id,title,bodyId){const o=document.createElement('div');o.className='ov';o.id=id;o.hidden=true;o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-labelledby',id+'h');
  o.innerHTML=`<div class="pipe pbox"><div class="phead"><h2 class="h2" id="${id}h">${title}</h2><button id="${id}x">Close</button></div><div id="${bodyId}"></div></div>`;document.body.appendChild(o);
  const close=()=>{o.hidden=true};document.getElementById(id+'x').onclick=close;o.addEventListener('click',e=>{if(e.target===o)close()});document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});return o}
{const sp=mkPop('syov','Sync with the '+(LOCAL?'online':'local')+' board','syncbody');const sb=document.createElement('button');sb.id='syb';sb.textContent='Sync';const pj=document.getElementById('pjson');pj.parentNode.insertBefore(sb,pj);sb.onclick=()=>{renderSync();sp.hidden=false;document.getElementById('syovx').focus()};
 const cp=mkPop('costov','Cost meter','costbody');const cb=document.createElement('button');cb.id='costb';cb.className='costb';cb.textContent=costLabel();document.querySelector('.bar').appendChild(cb);cb.onclick=()=>{renderCost();cp.hidden=false;document.getElementById('costovx').focus()}}
const AUTOPILOT_ON=false; // on hold until the board is complete; flip to true to bring the Autopilot button back
if(AUTOPILOT_ON){const ab=document.createElement('button');ab.id='apb';ab.textContent='Autopilot';mb.after(ab);const ao=document.createElement('div');ao.className='ov';ao.id='apov';ao.hidden=true;ao.setAttribute('role','dialog');ao.setAttribute('aria-modal','true');ao.setAttribute('aria-labelledby','aph');
 ao.innerHTML='<div class="pipe pbox"><div class="phead"><h2 class="h2" id="aph">Autopilot</h2><button id="apx">Close</button></div><div id="apbody"></div></div>';document.body.appendChild(ao);
 ab.onclick=()=>{openAPpop();ao.hidden=false;document.getElementById('apx').focus()};document.getElementById('apx').onclick=()=>{ao.hidden=true};ao.addEventListener('click',e=>{if(e.target===ao)ao.hidden=true});document.addEventListener('keydown',e=>{if(e.key==='Escape')ao.hidden=true});
 const bar=document.createElement('div');bar.id='apbar';bar.className='runp apbar';bar.hidden=true;bar.setAttribute('aria-live','polite');document.querySelector('.bar').after(bar)}
let mf=null;const closeM=()=>{if(mo.hidden)return;mo.hidden=true;if(mf&&document.contains(mf))mf.focus()};
mb.onclick=()=>{mf=document.activeElement;renderM();mo.hidden=false;document.getElementById('mdx').focus()};
document.getElementById('mdx').onclick=closeM;mo.addEventListener('click',e=>{if(e.target===mo)closeM()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeM()});
mo.addEventListener('change',e=>{const d=e.target.dataset;if(d.llm){st.llm[d.llm]=e.target.value;log(null,`Set ${d.llm==='ctx'?'context building':'image QC'} to ${provName(d.llm)}`)}else if(d.llmv){st.llm[d.llmv]=e.target.value.trim()}else return;updRun();save()});
{const so=document.createElement('div');so.className='ov';so.id='segov';so.hidden=true;so.setAttribute('role','dialog');so.setAttribute('aria-modal','true');so.setAttribute('aria-labelledby','segh');
so.innerHTML='<div class="pipe pbox segwide"><div class="phead"><h2 class="h2" id="segh">Objects</h2><button id="segx">Close</button></div><div id="segbody"></div></div>';document.body.appendChild(so);
document.getElementById('segx').onclick=segClose;so.addEventListener('click',e=>{if(e.target===so){segClose();return}const n=e.target.closest('[data-sk]');if(n&&!e.target.closest('button'))segPick(+n.dataset.sk)});
so.addEventListener('mouseover',e=>{const n=e.target.closest('[data-sk]');segHover(n?+n.dataset.sk:-1)});so.addEventListener('focusin',e=>{const n=e.target.closest('[data-sk]');if(n)segHover(+n.dataset.sk)});
so.addEventListener('keydown',e=>{const n=e.target.closest('li[data-sk]');if(n&&(e.key==='Enter'||e.key===' ')){e.preventDefault();segPick(+n.dataset.sk)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')segClose()})}
const cs=document.createElement('style');cs.textContent='.costb{margin-left:auto;font-variant-numeric:tabular-nums}.cbig{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-bottom:10px}.cbig div{background:var(--panel);border-radius:8px;padding:10px 12px}.cbig b{display:block;font-size:24px;font-family:Marcellus,Georgia,serif;font-weight:400}.cbig span{font-size:13px;color:var(--quiet)}.ct td,.ct th{font-size:13.5px}@media(max-width:700px){.cbig{grid-template-columns:repeat(2,minmax(0,1fr))}}.apbar{border-color:var(--red)}.mjstep{margin-top:10px}.mjstep pre{max-height:140px;overflow:auto}.apsel{columns:2;column-gap:20px}.apsel .chk{break-inside:avoid;font-size:14px}.apsel small{color:var(--quiet)}@media(max-width:700px){.apsel{columns:1}}.cbar{background:var(--panel);border-radius:8px;padding:10px 12px;margin:0 0 12px;font-size:14px}.cbar p{margin:0 0 6px}.jobs{margin-top:8px}.job{margin-top:6px}.outs{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}.outs img{height:64px;border-radius:4px;display:block;background:#000}.outs .of{font-size:13px;padding:4px 8px;border:1px solid var(--rule);border-radius:4px;color:var(--ink);text-decoration:none}.js-done{color:var(--use)}.js-error{color:var(--rej)}.js-queued,.js-running{color:var(--blue)}.wholejobs{margin-top:14px}.qun{color:var(--quiet)}.qtol{color:var(--fix)}.segcard{margin-top:12px;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:8px;background:var(--panel);border-left:3px solid var(--use)}.segcard b{display:block;font-size:14px}.segcard span{font-size:13.5px;color:var(--quiet)}.segwide{width:min(1240px,100%)}.segmeta{color:var(--quiet);font-size:13.5px;margin:0 0 10px}.seggrid{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:20px;align-items:start}.segimg{position:sticky;top:0}.imgw2{position:relative;display:block;line-height:0;border-radius:6px;overflow:hidden;background:#000}.imgw2 img{width:100%;display:block}.sbx{position:absolute;border:1.5px solid rgba(255,255,255,.55);border-radius:3px;cursor:pointer;transition:border-color .12s,background .12s}.sbx i{position:absolute;left:-1px;top:-1px;background:rgba(0,0,0,.6);color:#fff;font:600 11px/1 system-ui;font-style:normal;padding:3px 5px;border-radius:3px 0 3px 0}.sbx.hl,.sbx.on{border:2px solid #7fe0a0;background:rgba(127,224,160,.16)}.sbx.on i,.sbx.hl i{background:#7fe0a0;color:#08140c}.seglist ol{list-style:none;margin:0;padding:0;max-height:62vh;overflow-y:auto}.seglist li{display:flex;gap:10px;padding:9px 8px;border-bottom:1px solid var(--rule);cursor:pointer;border-radius:6px}.seglist li.hl,.seglist li:focus-visible{background:var(--panel);outline:none}.seglist li.on{background:var(--panel);box-shadow:inset 3px 0 0 var(--use)}.sn{flex:none;width:24px;height:24px;border-radius:50%;background:var(--ink);color:var(--bg);font-size:12px;font-weight:600;display:flex;align-items:center;justify-content:center}.sb{min-width:0;flex:1}.sb p{margin:0}.st{font-size:14.5px}.cnt{color:var(--quiet);font-weight:400}.sm{font-size:13px;color:var(--quiet)}.sp2 code{display:inline-block;margin-top:4px;font-size:12px;background:var(--panel);border:1px solid var(--rule);border-radius:4px;padding:1px 6px}.sx{margin-top:8px;font-size:13.5px}.sx p{margin:0 0 6px}.sx span{display:block;font-size:12px;color:var(--quiet);font-weight:600}.segmiss{margin-top:12px;font-size:13.5px}.segmiss ul{padding-left:18px;margin:6px 0}.segfoot{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px;padding-top:12px;border-top:1px solid var(--rule)}@media(max-width:820px){.seggrid{grid-template-columns:minmax(0,1fr)}.segimg{position:static}.seglist ol{max-height:none}}.r-prompt{color:var(--ink)!important;font-style:normal!important;border-left:3px solid var(--blue);padding-left:8px!important}.r-err{color:var(--rej)}.rlog pre{font-size:12.5px;margin:4px 0}.runp{margin-top:14px;border:1px solid var(--rule);border-radius:8px;padding:12px 14px;background:var(--panel)}.rh{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;font-size:14.5px}.rh span{color:var(--quiet)}.rh button{margin-left:auto}.rbar{height:8px;border-radius:4px;background:var(--rule);margin:8px 0;overflow:hidden}.rbar i{display:block;height:100%;background:var(--blue);transition:width .3s}.rlog summary{font-size:14px}.rlog ol{list-style:none;padding:0;margin:6px 0 0;max-height:220px;overflow-y:auto;font-size:13.5px}.rlog li{padding:3px 0;border-bottom:1px solid var(--rule)}.r-pass b{color:var(--use)}.r-fail b,.r-error b{color:var(--rej)}.r-busy b{color:var(--blue)}.r-note{color:var(--quiet);font-style:italic}.ovwb{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:24px;margin-top:16px}.seg{display:flex;height:14px;border-radius:7px;overflow:hidden;background:var(--rule)}.seg i{display:block;min-width:4px}.s-pass{background:var(--use)}.s-fail{background:var(--rej)}.s-re{background:var(--fix)}.s-new{background:var(--quiet);opacity:.45}.s-error{background:#555}.lg{display:flex;flex-wrap:wrap;gap:4px 14px;font-size:13.5px;color:var(--quiet);margin-top:6px}.lg i{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:5px;vertical-align:-1px}.lg b{color:var(--ink)}.wb{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr) 2em;gap:8px;align-items:center;font-size:13.5px;margin:3px 0}.wb i{display:block;height:8px;border-radius:4px;background:var(--rule)}.wb i b{display:block;height:100%;background:var(--rej);border-radius:4px}.wb .n{text-align:right;font-variant-numeric:tabular-nums}.wf{position:absolute;inset:0;background:rgba(24,12,8,.86);color:#fff;font-size:12.5px;line-height:1.3;padding:8px 10px;opacity:0;transition:opacity .15s;text-align:left;display:flex;flex-direction:column;gap:3px;overflow:hidden}.wf b{font-size:13px}.shot button:hover .wf,.shot button:focus-visible .wf{opacity:1}.shot button:hover .best,.shot button:hover .ok,.shot button:focus-visible .best{opacity:0}@media(max-width:700px){.ovwb{grid-template-columns:minmax(0,1fr)}}@media(prefers-reduced-motion:reduce){.wf,.rbar i{transition:none}}.used{margin-top:10px;padding:10px 12px;border-left:3px solid var(--blue);background:var(--panel);border-radius:0 6px 6px 0}.used pre{background:var(--bg);margin:6px 0 8px}.flow{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;list-style:none;padding:0;margin:18px 0 0;max-width:900px}.flow li{border:1px solid var(--rule);border-radius:6px;padding:8px 10px;font-size:13.5px;color:var(--quiet);line-height:1.3}.flow li b{display:block;color:var(--quiet);font-weight:600}.flow li.on{border-color:var(--red)}.flow li.on b{color:var(--ink)}.steps{padding-left:20px;font-size:15.5px}.steps li{margin:6px 0}.ql{font-weight:600;font-size:13.5px;margin:10px 0 2px}.bmf small{display:block;font-size:12.5px;line-height:1.3;margin-top:3px}@media(max-width:600px){.flow{grid-template-columns:repeat(2,minmax(0,1fr))}}.vsel{display:flex;align-items:center;gap:8px;font-size:14px;color:var(--quiet);margin:8px 0}.vsel select{width:auto;margin:0}#notes,#counts,.ctx{display:none!important}details.np{margin-top:10px;border-top:1px dashed var(--rule);padding-top:6px}.bmf{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:8px;margin:8px 0}.bmf label,.bml{display:block;font-size:13.5px;color:var(--quiet)}.bmf input{font:inherit;font-size:16px;width:100%;min-height:44px;padding:0 8px;margin-top:3px;border:1px solid var(--rule);border-radius:6px;background:var(--bg);color:var(--ink)}.bml textarea{font:inherit;font-size:16px;width:100%;min-height:84px;padding:8px 10px;margin-top:3px;border:1px solid var(--rule);border-radius:6px;background:var(--bg);color:var(--ink)}.chk{display:flex;gap:8px;align-items:center;font-size:14.5px;min-height:36px}.chk input{width:20px;height:20px}.qcl{list-style:none;padding:0;font-size:14px}.qok{color:var(--use)}.qno{color:var(--rej)}.bmf input:focus-visible,.bml textarea:focus-visible{outline:2px solid var(--blue)}';document.head.appendChild(cs);
say('Import any images: they are renamed for you (EN-01_P01_v001_t001.jpg). Images added on a prompt row go into the iteration shown there; others go into the latest one.');
}
{
const po=document.getElementById('pipeov');let pf=null;
const openP=()=>{pf=document.activeElement;po.hidden=false;document.getElementById('pipex').focus()};
const closeP=()=>{if(po.hidden)return;po.hidden=true;if(pf&&document.contains(pf))pf.focus()};
document.getElementById('pipeb').onclick=openP;
document.getElementById('pipex').onclick=closeP;
po.addEventListener('click',e=>{if(e.target===po||e.target.closest('#pt a'))closeP()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeP()});
}
