{
const D=window.OJ;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const L=id=>D.listings.find(x=>x.id===id);
const C=id=>D.cats.find(x=>x.id===id);
const RG=id=>D.regions.find(x=>x.id===id);

// ---------- state ----------
const freshF=(o={})=>Object.assign({q:'',regions:[],types:[],am:[],budget:'any',int:'all',ints:[],sort:'rec'},o);
const fresh=()=>({saved:[],plan:{stay:null,d:[[],[],[],[],[]]},trip:'My Jamaica trip',trips:[],user:null,prof:{int:[],regions:[],market:'',month:'',accom:'',party:'',dur:'',budget:'',food:[],acts:[]},comms:{news:false,offers:false,sponsor:false},leads:[],clicks:[],src:'site',f:freshF(),q:{arr:'',dep:'',ad:2,ch:0,rooms:1,region:'all',type:'all',budget:'any',tb:'any',ints:[],active:false},m:{searches:0,views:0,saves:0,started:0,completed:0,concierge:0,referrals:0},view:'list',tab:'plan',member:'coral-finch',unlocked:[],port:'mobay',page:0,giveaway:false,guide:false,edition:false,seg:{int:'Weddings & honeymoons',mkt:'United States',win:'Next 6 months'},step:0,inv:false,adclicks:0,consent:null,intent:{searches:[],viewed:[],visits:1},portalM:'lantern-cove',onb:{step:1,d:{}},addDay:null});
let S=fresh();

// ---------- view CSS ----------
document.head.insertAdjacentHTML('beforeend',`<style>
.hero{position:relative;min-height:min(86vh,720px);display:grid;align-items:end;color:var(--cream);background:var(--g)}
.hero>.ph{position:absolute;inset:0}
.hero>.ph::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,30,22,.15) 0%,rgba(8,30,22,.25) 40%,rgba(8,30,22,.88) 100%)}
.hero .in{position:relative;z-index:1;padding-top:120px;padding-bottom:40px;width:100%}
.hero h1{font-size:clamp(46px,7vw,92px);line-height:1}
.hero .sub{font-family:var(--serif);font-size:clamp(19px,2.2vw,26px);color:var(--lime);margin:14px 0 24px;max-width:28em}
.search{display:grid;grid-template-columns:repeat(3,minmax(0,1fr)) auto;gap:8px;background:rgba(248,244,233,.12);border:1px solid rgba(248,244,233,.25);padding:10px;backdrop-filter:blur(6px);max-width:980px}
.search label{display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;color:var(--gold)}
.search select{border:0;background:var(--cream);color:var(--ink)}
.search .btn{align-self:end;min-height:46px}
@media(max-width:760px){.search{grid-template-columns:1fr 1fr}.search .btn{grid-column:1/-1}.search label:first-child{grid-column:1/-1}}
.quick{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}
.quick button{background:rgba(248,244,233,.14);border:1px solid rgba(248,244,233,.35);color:var(--cream);border-radius:20px;min-height:38px;padding:0 14px;font-size:14px;font-weight:600}
.quick button:hover{background:rgba(248,244,233,.25)}
.region{position:relative;border:0;padding:0;text-align:left;color:var(--cream);aspect-ratio:3/4;background:var(--g)}
.region .ph{position:absolute;inset:0}
.region .ph::after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 40%,rgba(8,30,22,.85))}
.region span{position:absolute;left:16px;right:16px;bottom:16px;z-index:1}
.region b{display:block;font-family:var(--serif);font-weight:400;font-size:26px;line-height:1.1}
.region i{font-style:normal;font-size:14px;color:#dfe6da}
.foryou{background:var(--sage);padding:36px 0;margin-top:0}
.foryou .head{display:flex;gap:16px;justify-content:space-between;align-items:end;flex-wrap:wrap;margin-bottom:16px}
.foryou h2{font-size:clamp(28px,3.2vw,38px);color:var(--g)}
.openbar{display:grid;grid-template-columns:auto 1fr auto;gap:18px;align-items:center;background:var(--paper);border:1px solid var(--line);padding:18px 22px;margin-top:40px}
.openbar b.n{font-family:var(--serif);font-weight:400;font-size:44px;color:var(--g);line-height:1}
@media(max-width:640px){.openbar{grid-template-columns:auto 1fr}.openbar .btn{grid-column:1/-1}}
.adunit{margin:44px 0 0;display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);background:#0f3a4a;color:#fff;position:relative;min-height:220px}
.adunit .ph{min-height:200px}
.adunit .t{padding:26px;display:flex;flex-direction:column;gap:12px;justify-content:center}
.adunit h3{font-size:clamp(26px,3vw,36px)}
.adunit .lab{position:absolute;top:-22px;left:0;font-size:11px;color:var(--mute);font-weight:700}
@media(max-width:700px){.adunit{grid-template-columns:1fr}}
.catspon{display:flex;gap:10px;align-items:center;font-size:13px;color:var(--mute);margin:-8px 0 16px}
.logo-ph{display:inline-grid;place-items:center;width:64px;height:26px;border:1px dashed var(--gold);font-size:10px;font-weight:700;color:#8a6d22;flex:none}
.wedband{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);background:var(--g);color:var(--cream);margin-top:56px}
.wedband .ph{min-height:420px}
.wedband .t{padding:clamp(28px,5vw,64px);display:flex;flex-direction:column;gap:16px;justify-content:center}
.wedband h2{font-size:clamp(34px,4.4vw,56px)}
@media(max-width:760px){.wedband{grid-template-columns:1fr}.wedband .ph{min-height:240px}}
.feat3{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);grid-template-rows:auto auto;gap:18px}
.feat3 .card:first-child{grid-row:span 2}
.feat3 .card:first-child .ph,.feat3 .card:first-child .art{aspect-ratio:auto;flex:1;min-height:320px}
.feat3 .card:not(:first-child){display:grid;grid-template-columns:42% 1fr}
.feat3 .card:not(:first-child) .ph,.feat3 .card:not(:first-child) .art{aspect-ratio:auto;height:100%;min-height:170px}
@media(max-width:760px){.feat3{grid-template-columns:1fr}.feat3 .card:first-child{grid-row:auto}.feat3 .card:first-child .ph{min-height:220px}}
.offers{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.offer{background:var(--paper);border:1px solid var(--line);padding:20px;display:flex;flex-direction:column;gap:10px}
.offer h3{font-size:24px;color:var(--g)}
.offer .code{font-family:var(--serif);font-size:20px;letter-spacing:.08em;background:var(--sage);padding:8px 12px;width:max-content;color:var(--g)}
@media(max-width:860px){.offers{grid-template-columns:1fr}}
.itin{position:relative;border:0;padding:0;text-align:left;color:var(--cream);background:var(--g);aspect-ratio:4/5}
.itin .ph{position:absolute;inset:0}
.itin .ph::after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 30%,rgba(8,30,22,.9))}
.itin span{position:absolute;left:18px;right:18px;bottom:18px;z-index:1;display:flex;flex-direction:column;gap:6px}
.itin b{font-family:var(--serif);font-weight:400;font-size:27px;line-height:1.1}
.mag{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:clamp(24px,5vw,72px);align-items:center}
.mag h2{font-size:clamp(34px,4.4vw,52px)}
.cover{background:var(--g);padding:14px 14px 16px;max-width:360px;margin:0 auto;box-shadow:14px 14px 0 var(--g3);border:1px solid rgba(201,162,74,.5);width:100%;text-align:left;color:var(--cream);transition:transform .35s}
.cover:hover{transform:rotate(-1deg) translateY(-4px)}
.cover .mast{font-family:var(--serif);font-size:clamp(32px,4vw,44px);line-height:1;display:block}
.cover .ed{display:block;color:var(--gold);font-size:12px;font-weight:700;margin:6px 0 12px}
.cover .ph{aspect-ratio:3/3.7}
.cover .lines{display:flex;justify-content:space-between;font-size:12px;margin-top:10px;gap:10px}
@media(max-width:760px){.mag{grid-template-columns:1fr}}
.join{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:clamp(24px,5vw,64px);align-items:center}
.join h2{font-size:clamp(34px,4.4vw,54px);color:var(--g)}
@media(max-width:760px){.join{grid-template-columns:1fr}.perks{grid-template-columns:1fr 1fr}}
.perks{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:20px 0}
.perks div{background:var(--paper);border:1px solid var(--line);padding:14px}
.perks b{font-family:var(--serif);font-weight:400;font-size:20px;color:var(--g);display:block}
.perks span{font-size:14px;color:var(--mute)}
.phone{width:min(320px,100%);margin:0 auto;background:var(--g);border-radius:34px;padding:12px;box-shadow:0 30px 60px rgba(11,42,32,.3)}
.phone .scr{background:var(--cream);border-radius:24px;overflow:hidden;min-height:520px}
.give{display:grid;grid-template-columns:auto 1fr auto;gap:18px;align-items:center;background:var(--sand);padding:20px 22px;margin-top:40px;border:1px solid #e3cf9d}
@media(max-width:700px){.give{grid-template-columns:1fr}}
.phead{background:var(--g);color:var(--cream);padding:44px 0 32px}
.phead h1{font-size:clamp(36px,5vw,60px)}
.phead p{color:#cfd8cc;margin-top:10px;max-width:42em}
.filters{position:sticky;top:108px;z-index:5;background:rgba(248,244,233,.97);border-bottom:1px solid var(--line);padding:10px 0}
.frow{display:flex;gap:8px;overflow-x:auto;padding:4px 0;align-items:center;scrollbar-width:none}
.frow>span{font-size:13px;font-weight:700;color:var(--mute);flex:none;width:72px}
.qbox{display:flex;gap:8px;margin-bottom:4px}
.qbox input{max-width:520px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:18px}
.card.wide{grid-column:1/-1;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);background:#fbf3df;border-color:#e3cf9d}
.card.wide .ph,.card.wide .art{aspect-ratio:auto;min-height:240px}
.card.wide .t{padding:24px}.card.wide b{font-size:32px}
@media(max-width:640px){.card.wide{grid-template-columns:1fr}.card.wide .ph,.card.wide .art{min-height:180px}}
.empty{grid-column:1/-1;padding:30px;background:var(--paper);border:1px dashed var(--line);text-align:center;color:var(--mute)}
.mh{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);grid-template-rows:1fr 1fr;gap:10px;height:min(60vh,500px);margin-top:16px}
.mh>*:first-child{grid-row:span 2}
@media(max-width:760px){.mh{grid-template-columns:1fr 1fr;grid-template-rows:240px 120px;height:auto}.mh>*:first-child{grid-column:1/-1;grid-row:auto}}
.mb{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,4fr);gap:clamp(24px,5vw,64px);padding-top:28px}
.mb h1{font-size:clamp(36px,4.6vw,56px);color:var(--g)}
.mb h2{font-size:28px;color:var(--g);margin:32px 0 12px}
.info{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:var(--line);border:1px solid var(--line)}
.info div{background:var(--paper);padding:12px 14px}
.info dt{font-size:12px;font-weight:700;color:var(--g2)}.info dd{margin:2px 0 0}
@media(max-width:480px){.info{grid-template-columns:1fr}}
.exp{list-style:none;padding:0;margin:0;display:grid;gap:8px}
.exp li{background:var(--paper);border:1px solid var(--line);padding:12px 14px;display:flex;gap:10px;align-items:center}
.exp li::before{content:"";width:8px;height:8px;background:var(--gold);flex:none}
.act{background:var(--g);color:var(--cream);padding:24px;position:sticky;top:84px;align-self:start;display:flex;flex-direction:column;gap:10px}
.act h2{font-size:26px;color:var(--cream);margin:0}
.mcta{display:none}@media(max-width:860px){.mcta{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:18px}.mcta .btn:first-child{grid-column:1/-1}}
.offerbox{background:#fbf3df;border:1px solid #e3cf9d;padding:16px 18px;margin:20px 0}
@media(max-width:860px){.mb{grid-template-columns:1fr}.act{position:static}}
.days{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
.day{background:var(--paper);border:1px solid var(--line);padding:16px;min-height:160px}
.day h3{font-size:22px;color:var(--g);margin-bottom:10px}
.day ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.day li{display:flex;justify-content:space-between;gap:8px;align-items:center;background:var(--sage);padding:8px 10px;font-size:15px}
.day li button{background:none;border:0;min-height:32px;color:var(--mute)}
@media(max-width:760px){.days{grid-template-columns:1fr}}
.myhead{background:var(--g);color:var(--cream);padding:40px 0}
.myhead h1{font-size:clamp(38px,5vw,62px)}
.mygrid{display:grid;grid-template-columns:minmax(0,1fr) 360px;gap:28px;padding-top:32px}
@media(max-width:960px){.mygrid{grid-template-columns:1fr}}
.panel{background:var(--paper);border:1px solid var(--line);padding:22px;margin-bottom:18px}
.panel h2{font-size:26px;color:var(--g);margin-bottom:10px}
.meter{height:10px;background:var(--sage);margin:10px 0 6px}.meter i{display:block;height:100%;background:var(--gold)}
.tog{display:flex;justify-content:space-between;gap:12px;align-items:center;padding:12px 0;border-top:1px solid var(--line)}
.tog button[role=switch]{flex:none;width:56px;height:32px;border-radius:16px;border:0;background:#cfc8b6;position:relative}
.tog button[role=switch]::after{content:"";position:absolute;top:4px;left:4px;width:24px;height:24px;border-radius:50%;background:#fff;transition:left .2s}
.tog button[role=switch][aria-checked=true]{background:var(--g)}
.tog button[role=switch][aria-checked=true]::after{left:28px}
.tog small{display:block;color:var(--mute);font-size:13px}
.minicard{display:grid;grid-template-columns:84px 1fr auto;gap:12px;align-items:center;padding:10px 0;border-top:1px solid var(--line)}
.minicard .ph,.minicard .art{height:64px}
.minicard b{font-family:var(--serif);font-weight:400;font-size:19px;color:var(--g);display:block;line-height:1.15}
.minicard select{min-height:38px;font-size:14px;padding:4px 8px;width:auto}
.lead{border-top:1px solid var(--line);padding:10px 0;font-size:15px}
.flip{position:relative;background:var(--g);padding:28px 0 40px}
.book{max-width:1100px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;background:var(--paper);box-shadow:0 30px 80px rgba(0,0,0,.45);position:relative;min-height:520px;perspective:1800px}
.book::after{content:"";position:absolute;top:0;bottom:0;left:50%;width:40px;margin-left:-20px;background:linear-gradient(90deg,transparent,rgba(0,0,0,.12) 48%,rgba(0,0,0,.18) 50%,rgba(0,0,0,.08) 52%,transparent);pointer-events:none}
.pg{padding:clamp(18px,3vw,36px);display:flex;flex-direction:column;gap:12px;position:relative}
.pg.flush{padding:0}
.pg.r{animation:turn .8s cubic-bezier(.2,.7,.2,1) both;transform-origin:left center}
@keyframes turn{from{transform:rotateY(-75deg);opacity:.3}to{transform:none;opacity:1}}
.pg h2{font-size:clamp(26px,2.8vw,38px);color:var(--g)}
.hot{position:absolute;z-index:2;background:var(--gold);color:var(--g);border:0;border-radius:20px;min-height:34px;padding:0 12px;font-size:13px;font-weight:700;box-shadow:0 4px 14px rgba(0,0,0,.25);animation:pulse 2s infinite}
@keyframes pulse{50%{box-shadow:0 0 0 8px rgba(201,162,74,.25)}}
.pager{display:flex;gap:10px;justify-content:center;align-items:center;margin-top:18px;color:var(--cream)}
.pager button{min-width:46px}
.dir{list-style:none;margin:6px 0;padding:0}
.dir li{border-top:1px solid var(--line)}
.dir button{width:100%;display:grid;grid-template-columns:76px 1fr;align-items:center;gap:10px;background:none;border:0;text-align:left;padding:13px 0;min-height:48px}
.dir small{font-size:12px;font-weight:700;color:var(--g2)}.dir b{font-weight:400;font-size:18px}
.dir button:hover b{text-decoration:underline;text-underline-offset:4px}
.scan{margin-top:auto;display:flex;gap:16px;align-items:center;background:var(--g);color:var(--cream);padding:14px;border:0;text-align:left;width:100%;position:relative;overflow:hidden}
.scan svg{width:92px;height:92px;flex:none;background:#fff;padding:5px}
.scan b{font-family:var(--serif);font-weight:400;font-size:20px;display:block}
.scan small{color:var(--gold);font-size:13px}
.scan .beam{position:absolute;left:14px;width:92px;height:3px;background:var(--gold);box-shadow:0 0 14px var(--gold);top:14px;opacity:0}
.scan.go .beam{animation:beam .6s ease-in-out 2}
@keyframes beam{0%{top:14px;opacity:1}100%{top:103px;opacity:1}}
@media(max-width:760px){.book{grid-template-columns:1fr}.book::after{display:none}.pg.r{animation:none}.pg.flush .ph{max-height:260px}}
.shero{position:relative;height:min(64vh,560px);min-height:340px;background:var(--g)}
.shero img{width:100%;height:100%;object-fit:cover;view-transition-name:sc-photo}
.shero .cap{position:absolute;inset:auto 0 0 0;background:linear-gradient(transparent,rgba(8,30,22,.9));color:var(--cream);padding:90px 0 34px}
.shero h1{font-size:clamp(38px,5.6vw,66px)}
.shero .dek{font-family:var(--serif);font-size:clamp(19px,2vw,24px);color:var(--lime);margin-top:12px;max-width:30em}
.arrive{background:var(--g2);color:var(--cream);padding:12px 0;font-size:15px}
.arrive b{color:var(--gold)}
.body{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,4fr);gap:clamp(24px,5vw,64px);padding-top:32px}
.body article p{font-family:var(--serif);font-size:19px;line-height:1.6;max-width:34em;margin:0 0 18px}
.body article h3{font-size:28px;color:var(--g);margin:30px 0 12px}
.inline{display:flex;gap:14px;align-items:center;background:var(--paper);border:1px solid var(--line);padding:10px;margin:6px 0 12px;text-align:left;width:100%;max-width:34em}
.inline .ph{width:110px;height:72px;flex:none}
.inline b{font-family:var(--serif);font-weight:400;font-size:20px;color:var(--g);display:block}
.inline span{font-size:14px;color:var(--mute)}
.plan{position:sticky;top:84px;align-self:start;background:var(--g);color:var(--cream);padding:24px}
.plan h3{font-size:30px;margin-bottom:6px}
.plan ol{list-style:none;padding:0;margin:14px 0}
.plan li{border-top:1px solid rgba(248,244,233,.2)}
.plan li button{display:grid;grid-template-columns:64px 1fr;gap:2px 12px;width:100%;text-align:left;background:none;border:0;padding:13px 0;color:var(--cream)}
.plan li small{color:var(--gold);font-weight:700;font-size:12px;grid-row:span 2;padding-top:4px}
.plan li b{font-family:var(--serif);font-weight:400;font-size:20px}
.plan li span{font-size:14px;color:#cfd8cc}
@media(max-width:860px){.body{grid-template-columns:1fr}.plan{position:static}}
.ways{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:18px}
.way{background:var(--paper);border:1px solid var(--line);padding:14px;text-align:left;display:flex;flex-direction:column;gap:10px}
.way[aria-pressed=true]{border-color:var(--g);box-shadow:0 0 0 2px var(--g)}
.way .mock{height:130px;display:grid;place-items:center;background:var(--sage)}
.way b{font-family:var(--serif);font-weight:400;font-size:20px;color:var(--g)}
@media(max-width:700px){.ways{grid-template-columns:1fr}.way{flex-direction:row;align-items:center}.way .mock{width:42%;flex:none;height:100px}}
.ev{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px}
.evc{background:var(--paper);border:1px solid var(--line);padding:20px;display:flex;flex-direction:column;gap:10px}
.evc h3{font-size:24px;color:var(--g)}
.tt{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);background:var(--g);color:var(--cream);margin:32px 0}
.tt .ph{min-height:360px}
.tt .t{padding:clamp(24px,4vw,52px);display:flex;flex-direction:column;gap:14px;justify-content:center}
.tt h2{font-size:clamp(36px,4.6vw,58px)}
@media(max-width:760px){.tt{grid-template-columns:1fr}.tt .ph{min-height:220px}}
.ports{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px}
.ports .chip{background:transparent;color:var(--cream);border-color:rgba(248,244,233,.4)}
.ports .chip[aria-pressed=true]{background:var(--gold);color:var(--g);border-color:var(--gold)}
.plans{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.planc{background:var(--paper);border:1px solid var(--line);padding:18px}
.planc h3{font-size:24px;color:var(--g);margin-bottom:10px}
.planc ol{margin:0;padding-left:20px}.planc li{margin:6px 0}
.planc li button{background:none;border:0;padding:0;font-weight:600;color:var(--g2);text-decoration:underline;text-underline-offset:3px;text-align:left}
@media(max-width:700px){.plans{grid-template-columns:1fr}}
.tiers{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
.tier{background:var(--paper);border:1px solid var(--line);padding:20px;display:flex;flex-direction:column;gap:8px}
.tier h3{font-size:24px;color:var(--g)}
.tier p{color:var(--mute);font-size:15px}
.tier ul{margin:4px 0 0;padding-left:18px;font-size:15px}
@media(max-width:860px){.tiers{grid-template-columns:1fr}}
.editor{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px;align-items:start}
@media(max-width:760px){.editor{grid-template-columns:1fr}}
.kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:2px;background:var(--line);border:1px solid var(--line)}
.kpi{background:var(--paper);padding:18px 20px}
.kpi b{display:block;font-family:var(--serif);font-weight:400;font-size:clamp(30px,3.6vw,44px);color:var(--g);line-height:1}
.kpi span{font-size:14px;color:var(--mute)}
.kpi em{font-style:normal;font-size:13px;font-weight:700;color:#2d6b3a}
.kpi.big{grid-column:span 2;grid-row:span 2;background:var(--g);color:var(--cream);display:flex;flex-direction:column;justify-content:space-between;gap:10px}
.kpi.big b{color:var(--cream);font-size:clamp(54px,7vw,92px)}
.kpi.big span{color:#cfd8cc;font-size:16px}
.kpi.big em{color:var(--lime)}
@media(max-width:760px){.kpis{grid-template-columns:1fr 1fr}}
.dgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;margin-top:18px}
@media(max-width:860px){.dgrid{grid-template-columns:1fr}}
.box{background:var(--paper);border:1px solid var(--line);padding:20px}
.box h3{font-size:22px;color:var(--g);margin-bottom:12px}
.bar{display:grid;grid-template-columns:140px 1fr 52px;gap:10px;align-items:center;margin:8px 0;font-size:15px}
.bar i{display:block;height:14px;background:var(--g3)}
.bar span:last-child{text-align:right;font-variant-numeric:tabular-nums}
@media(max-width:480px){.bar{grid-template-columns:100px 1fr 44px}}
table{border-collapse:collapse;width:100%;font-size:15px}
th,td{text-align:left;padding:9px 8px;border-bottom:1px solid var(--line)}
th{font-size:13px;color:var(--mute)}
td.n,th.n{text-align:right;font-variant-numeric:tabular-nums}
.subnav{position:sticky;top:64px;z-index:6;background:var(--cream);border-bottom:1px solid var(--line)}
.subnav .wrap{display:flex;gap:4px;overflow-x:auto}
.subnav a{flex:none;padding:12px 12px;font-weight:700;font-size:15px;color:var(--g2);text-decoration:none}
.steps{display:flex;gap:6px;overflow-x:auto;padding-bottom:6px}
.steps button{flex:none;min-height:44px;padding:0 14px;border:1px solid var(--line);background:var(--paper);font-weight:600;font-size:14px;color:var(--g2)}
.steps button[aria-pressed=true]{background:var(--g);color:var(--cream);border-color:var(--g)}
.stage{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:24px;align-items:center;background:var(--paper);border:1px solid var(--line);padding:24px;margin-top:12px;min-height:340px}
.stage h3{font-size:30px;color:var(--g);margin-bottom:8px}
@media(max-width:760px){.stage{grid-template-columns:1fr}}
.tv{aspect-ratio:16/9;background:#111;padding:10px;border-radius:6px;position:relative}
.tv .ph{height:100%}
.tv .cap2{position:absolute;left:24px;bottom:22px;color:#fff;font-family:var(--serif);font-size:clamp(18px,2.4vw,28px);text-shadow:0 2px 12px rgba(0,0,0,.6)}
.tv .pl{position:absolute;inset:0;display:grid;place-items:center}
.tv .pl i{width:62px;height:62px;border-radius:50%;background:rgba(255,255,255,.9);display:grid;place-items:center}
.mphone{width:220px;margin:0 auto;background:#111;border-radius:28px;padding:9px}
.mphone .scr{background:var(--cream);border-radius:20px;overflow:hidden;min-height:380px;font-size:13px}
.uses{display:grid;gap:8px}
.use{display:grid;grid-template-columns:28px 1fr;gap:10px;background:var(--paper);border:1px solid var(--line);padding:12px 14px}
.use i{font-style:normal;width:24px;height:24px;border-radius:50%;background:var(--g);color:var(--gold);display:grid;place-items:center;font-size:14px;font-weight:700}
.use small{display:block;color:var(--mute);font-size:13px}
.wheel{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:2px;background:var(--line)}
.wheel div{background:var(--paper);padding:16px;min-height:130px}
.wheel b{font-family:var(--serif);font-weight:400;font-size:20px;color:var(--g);display:block;margin-bottom:6px}
.wheel div:nth-child(odd){background:var(--sage)}
@media(max-width:860px){.wheel{grid-template-columns:1fr 1fr}}
.live{background:#fbf3df;border:1px solid #e3cf9d;padding:16px 18px;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px;margin-top:18px}
.live b{font-family:var(--serif);font-weight:400;font-size:32px;color:var(--g);display:block;line-height:1}
.live span{font-size:13px;color:var(--mute)}
@media(max-width:700px){.live{grid-template-columns:1fr 1fr}}
.out{width:min(560px,100%);background:var(--paper)}
.urlbar{display:flex;gap:6px;align-items:center;background:#e9e4d6;padding:10px 12px;margin:-28px -28px 20px}
.urlbar i{width:10px;height:10px;border-radius:50%;background:#c9c1ad;flex:none}
.urlbar span{flex:1;margin-left:8px;background:#fff;border-radius:3px;padding:4px 10px;font-size:13px;color:var(--mute);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rec{display:flex;gap:12px;align-items:center;background:var(--sage);padding:12px 14px;margin:14px 0;font-size:15px}
.rec .n{flex:none;font-family:var(--serif);font-size:30px;color:var(--g);line-height:1;animation:pop .6s ease}
@keyframes pop{0%{transform:scale(.6);opacity:0}60%{transform:scale(1.15)}100%{transform:none;opacity:1}}
.view-in{animation:vin .35s ease both}
.adslot{position:relative;margin:40px auto 0}
.adslot .lab{display:flex;justify-content:space-between;gap:10px;font-size:11px;font-weight:700;color:var(--mute);margin:0 auto 4px}
.adslot.c .lab{max-width:970px}.adslot.c.l .lab{max-width:728px}
.ad{position:relative;display:grid;background:var(--bg);color:#fff;text-align:left;border:0;padding:0;width:100%;overflow:hidden;box-shadow:0 1px 0 rgba(0,0,0,.08)}
.ad .ai{position:relative;overflow:hidden;min-height:0}.ad .ai img{width:100%;height:100%;object-fit:cover;display:block}
.ad .at{padding:clamp(10px,2vw,26px);display:flex;flex-direction:column;gap:6px;justify-content:center;min-width:0}
.ad em{font-style:normal;font-weight:700;font-size:12px;color:var(--ac)}
.ad b{font-family:var(--serif);font-weight:400;line-height:1.06}
.ad .as{font-size:14px;color:rgba(255,255,255,.82)}
.ad .acta{display:inline-block;width:max-content;background:var(--ac);color:#111;font-weight:700;font-size:13px;padding:7px 12px;margin-top:4px}
.ad .afic{position:absolute;top:6px;right:6px;font-size:10px;font-weight:700;background:rgba(0,0,0,.5);color:#fff;padding:2px 6px;z-index:1}
.bb{max-width:970px;aspect-ratio:970/250;grid-template-columns:46% 54%;margin:0 auto}.bb b{font-size:clamp(20px,2.8vw,36px)}
.lb{max-width:728px;aspect-ratio:728/90;grid-template-columns:24% 1fr;margin:0 auto}.lb .at{flex-direction:row;align-items:center;gap:14px;padding:0 16px}.lb .as,.lb em{display:none}.lb b{font-size:clamp(14px,1.9vw,21px);flex:1}.lb .acta{margin:0}
.mpu{width:300px;height:250px;grid-template-rows:50% 50%;margin:0 auto}.mpu b{font-size:21px}.mpu .as{font-size:12px}.mpu .at{padding:10px 14px;gap:3px}
.hp{width:300px;height:600px;grid-template-rows:46% 54%;margin:0 auto}.hp b{font-size:34px}.hp .at{justify-content:flex-start;padding:20px}
@media(max-width:760px){.bb,.lb{max-width:320px;aspect-ratio:auto;height:100px;grid-template-columns:34% 66%;grid-template-rows:none}.bb .at,.lb .at{flex-direction:column;align-items:flex-start;gap:3px;padding:6px 10px}.bb b,.lb b{font-size:15px;flex:none}.bb .as,.bb em{display:none}.bb .acta,.lb .acta{font-size:11px;padding:3px 8px;margin:0}.adslot.c .lab{max-width:320px}
 .hp{height:250px;grid-template-rows:50% 50%}.hp b{font-size:21px}.hp .at{padding:10px 14px}}
.invtag{display:none}
body.inv .adslot,body.inv [data-inv]{outline:2px dashed var(--gold);outline-offset:4px}
body.inv .invtag{display:block;position:absolute;left:0;top:-26px;z-index:3;background:var(--gold);color:var(--g);font:700 11px/1.3 var(--sans);font-style:normal;padding:3px 8px;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
body.inv [data-inv]{position:relative}
.invbar{position:fixed;top:72px;right:12px;z-index:55;background:var(--gold);color:var(--g);font-weight:700;font-size:13px;padding:8px 12px;border:0;border-radius:3px;box-shadow:0 6px 18px rgba(0,0,0,.25)}
.takeover{display:grid;grid-template-columns:auto 1fr auto;gap:14px;align-items:center;background:var(--bg);color:#fff;padding:12px 16px;margin:-4px 0 18px;border:0;width:100%;text-align:left}
.takeover .tk{width:74px;height:46px;overflow:hidden}.takeover .tk img{width:100%;height:100%;object-fit:cover}
.takeover b{font-family:var(--serif);font-weight:400;font-size:20px;display:block}
.takeover small{font-size:12px;color:rgba(255,255,255,.78)}
@media(max-width:600px){.takeover{grid-template-columns:auto 1fr}.takeover .acta{display:none}}
.joinband{background:var(--sand);border-bottom:1px solid #e3cf9d}
.joinband .wrap{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:clamp(20px,4vw,56px);align-items:center;padding-top:36px;padding-bottom:36px}
.joinband h2{font-size:clamp(32px,4vw,48px);color:var(--g)}
.joinband form{display:grid;grid-template-columns:1fr auto;gap:8px}
.joinband .ck{grid-column:1/-1;margin:2px 0 0}
.jperks{display:flex;flex-wrap:wrap;gap:8px 16px;margin-top:14px;font-size:15px;font-weight:600;color:var(--g2)}
.jperks span::before{content:"✓ ";color:var(--gold)}
@media(max-width:760px){.joinband .wrap{grid-template-columns:1fr}.joinband form{grid-template-columns:1fr}}
.modal.wide{width:min(780px,100%)}
.wsteps{display:flex;gap:6px;margin:0 0 16px}.wsteps i{flex:1;height:4px;background:var(--sage)}.wsteps i.on{background:var(--gold)}
.rgroup{border:1px solid var(--line);padding:10px 14px;margin:10px 0}
.rgroup h4{margin:0 0 4px;font-size:14px;color:var(--g2)}
.route{display:grid;grid-template-columns:minmax(0,1fr) 40px minmax(0,1.4fr);gap:10px;align-items:center;margin:16px 0}
.route .trav{background:var(--g);color:var(--cream);padding:16px}
.route .arr{text-align:center;font-size:26px;color:var(--gold)}
.route .dest{display:grid;gap:6px}
.route .dest div{background:var(--sage);padding:8px 12px;font-size:14px;display:flex;justify-content:space-between;gap:8px;animation:pop .5s ease both}
@media(max-width:600px){.route{grid-template-columns:1fr}.route .arr{transform:rotate(90deg)}}
.big3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2px;background:var(--line);border:1px solid var(--line)}
.big3>div{background:var(--paper);padding:22px}
.big3 b{display:block;font-family:var(--serif);font-weight:400;font-size:clamp(32px,4vw,48px);color:var(--g);line-height:1}
@media(max-width:760px){.big3{grid-template-columns:1fr}}
.who{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px}
.who div{background:var(--paper);border:1px solid var(--line);padding:14px}
.who b{font-family:var(--serif);font-weight:400;font-size:19px;color:var(--g);display:block;line-height:1.15;margin-bottom:4px}
.who span{font-size:13px;color:var(--mute)}
@media(max-width:1000px){.who{grid-template-columns:repeat(2,minmax(0,1fr))}}
.gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:22px;align-items:start}
.gal figure{margin:0}.gal figcaption{font-size:13px;color:var(--mute);margin-top:6px;text-align:center}
.levels{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:2px;background:var(--line);border:1px solid var(--line)}
.levels div{background:var(--paper);padding:16px;display:flex;flex-direction:column;gap:6px}
.levels div:nth-child(n+3){background:#fbf3df}
.levels b{font-family:var(--serif);font-weight:400;font-size:21px;color:var(--g)}
.levels small{font-weight:700;color:var(--g2);font-size:12px}
.levels ul{margin:0;padding-left:16px;font-size:14px}
@media(max-width:1000px){.levels{grid-template-columns:1fr}}
.nl{max-width:420px;margin:0 auto;background:#fff;border:1px solid var(--line);font-size:14px;box-shadow:0 20px 50px rgba(11,42,32,.15)}
.nl .nh{background:var(--g);color:var(--cream);padding:14px 18px;font-family:var(--serif);font-size:22px}
.nl .nb{padding:16px 18px;display:grid;gap:12px}
.nl .spon{border:1px dashed var(--gold);padding:10px;background:#fbf8ef}
.camp{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px}
.camp>div{background:var(--paper);border:1px solid var(--line);padding:14px;display:flex;flex-direction:column;gap:8px}
.camp b{font-family:var(--serif);font-weight:400;font-size:19px;color:var(--g)}
.camp .ph{height:90px}
@media(max-width:1000px){.camp{grid-template-columns:1fr 1fr}}
@media(max-width:520px){.camp{grid-template-columns:1fr}}

@keyframes vin{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
</style>`);

// ---------- pieces ----------
const ART={photo:['#2b5a46','#f1dfb3'],flower:['#8e3049','#f1c4cf'],resort:['#2f7f86','#c9a24a'],boutique:['#173f31','#d6e7a6'],villa:['#2b5a46','#f1dfb3'],eat:['#b5643c','#f1dfb3'],bar:['#8e3049','#f1dfb3'],tour:['#2b5a46','#d6e7a6'],culture:['#b8405a','#c9a24a'],wellness:['#4f7f6a','#e3eadf'],shop:['#c9a24a','#0b2a20'],wedding:['#0b2a20','#c9a24a'],transport:['#2f7f86','#f8f4e9']};
const motif=(k,a)=>({
 resort:`<circle cx="290" cy="110" r="46" fill="${a}"/><path d="M0 200h400v100H0z" fill="#0b2a20" opacity=".35"/><path d="M0 215c60-14 120 14 200 0s140 14 200 0v85H0z" fill="#f8f4e9" opacity=".18"/><path d="M95 300c8-70 14-120 30-160" stroke="#0b2a20" stroke-width="8" fill="none"/><path d="M125 140c-40-10-70 6-86 26M125 140c10-34 44-48 74-44M125 140c38-6 64 14 74 36M125 140c-22-28-56-30-78-18" stroke="#0b2a20" stroke-width="10" fill="none" stroke-linecap="round"/>`,
 boutique:`<path d="M60 300V160l90-60 90 60v140" fill="none" stroke="${a}" stroke-width="6"/><rect x="128" y="200" width="44" height="100" fill="${a}" opacity=".85"/><path d="M240 300V190h120v110" fill="none" stroke="${a}" stroke-width="6"/><circle cx="320" cy="80" r="26" fill="${a}" opacity=".7"/>`,
 villa:`<path d="M40 170l110-70 110 70" fill="none" stroke="${a}" stroke-width="7"/><rect x="70" y="170" width="160" height="70" fill="none" stroke="${a}" stroke-width="6"/><rect x="40" y="250" width="320" height="34" rx="4" fill="#2f7f86"/><path d="M60 266c20-8 40 8 60 0s40 8 60 0 40 8 60 0 40 8 60 0" stroke="#f8f4e9" stroke-width="3" fill="none" opacity=".7"/>`,
 eat:`<ellipse cx="200" cy="210" rx="120" ry="36" fill="${a}"/><path d="M80 205c0 60 240 60 240 0" fill="${a}" opacity=".85"/><circle cx="170" cy="196" r="16" fill="#0b2a20" opacity=".55"/><circle cx="214" cy="190" r="12" fill="#8e3049" opacity=".7"/><circle cx="246" cy="200" r="10" fill="#2b5a46"/><path d="M160 150c-14-20 14-30 0-50M200 150c-14-20 14-30 0-50M240 150c-14-20 14-30 0-50" stroke="${a}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>`,
 bar:`<path d="M120 110h70l-12 120h-46z" fill="none" stroke="${a}" stroke-width="6"/><path d="M128 160h54l-6 66h-42z" fill="#c9a24a"/><path d="M230 100h60v40c0 30-60 30-60 0z" fill="none" stroke="${a}" stroke-width="6"/><path d="M260 168v62M236 232h48" stroke="${a}" stroke-width="6"/><circle cx="300" cy="80" r="10" fill="#d6e7a6"/>`,
 tour:`<path d="M0 260l90-120 60 70 80-130 170 180z" fill="#0b2a20" opacity=".45"/><path d="M0 300l120-110 70 60 90-90 120 140z" fill="${a}" opacity=".9"/><path d="M180 300c10-30 50-40 60-70s-20-40 0-60" stroke="#f8f4e9" stroke-width="4" stroke-dasharray="8 8" fill="none"/><circle cx="320" cy="70" r="24" fill="#c9a24a"/>`,
 culture:`<circle cx="200" cy="150" r="96" fill="none" stroke="${a}" stroke-width="6"/><circle cx="200" cy="150" r="60" fill="none" stroke="${a}" stroke-width="6" opacity=".7"/><circle cx="200" cy="150" r="22" fill="${a}"/><path d="M20 260c20-30 40 30 60 0s40 30 60 0 40 30 60 0 40 30 60 0 40 30 60 0 40 30 60 0" stroke="#f8f4e9" stroke-width="4" fill="none" opacity=".6"/>`,
 wellness:`<path d="M200 260C110 230 100 120 200 50c100 70 90 180 0 210z" fill="${a}" opacity=".9"/><path d="M200 70v190" stroke="#4f7f6a" stroke-width="5"/><path d="M200 140l-40-30M200 180l46-34M200 215l-44-30" stroke="#4f7f6a" stroke-width="4"/>`,
 shop:`<g stroke="${a}" stroke-width="10" opacity=".85">${[0,1,2,3,4,5,6].map(i=>`<path d="M${40+i*50} 60v200"/>`).join('')}</g><g stroke="#f8f4e9" stroke-width="10" opacity=".55">${[0,1,2,3,4].map(i=>`<path d="M20 ${80+i*40}h360"/>`).join('')}</g>`,
 wedding:`<circle cx="170" cy="160" r="62" fill="none" stroke="${a}" stroke-width="12"/><circle cx="235" cy="160" r="62" fill="none" stroke="${a}" stroke-width="12" opacity=".8"/><circle cx="300" cy="60" r="4" fill="${a}"/><circle cx="90" cy="70" r="3" fill="${a}"/><circle cx="330" cy="240" r="3" fill="${a}"/>`,
 photo:`<rect x="110" y="100" width="180" height="120" rx="10" fill="none" stroke="${a}" stroke-width="8"/><circle cx="200" cy="160" r="38" fill="none" stroke="${a}" stroke-width="8"/><circle cx="200" cy="160" r="16" fill="${a}" opacity=".6"/><rect x="140" y="84" width="40" height="18" fill="${a}"/><circle cx="320" cy="70" r="22" fill="#c9a24a" opacity=".8"/>`,
 flower:`${[0,72,144,216,288].map(d=>`<ellipse cx="200" cy="105" rx="30" ry="56" fill="${a}" opacity=".85" transform="rotate(${d} 200 160)"/>`).join('')}<circle cx="200" cy="160" r="20" fill="#c9a24a"/>`,
 transport:`<path d="M-10 300C120 240 120 160 220 140s140-60 200-80" stroke="#0b2a20" stroke-width="54" fill="none" opacity=".55"/><path d="M-10 300C120 240 120 160 220 140s140-60 200-80" stroke="${a}" stroke-width="4" stroke-dasharray="18 16" fill="none"/><circle cx="320" cy="210" r="30" fill="#c9a24a"/>`
})[k]||'';
const art=k=>{const [bg,a]=ART[k]||ART.boutique;return `<span class="art" aria-hidden="true"><svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="${bg}"/>${motif(k,a)}</svg></span>`};
const pic=(l,tag)=>l.img?`<div class="ph"><img src="img/${l.img}" alt="">${tag?'<span class="tag">Concept image</span>':''}</div>`:art(l.art||l.cat);
const heart=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/></svg>`;
const saved=id=>S.saved.includes(id);
const saveBtn=id=>`<button class="save" data-save="${id}" aria-pressed="${saved(id)}" aria-label="${saved(id)?'Saved to':'Save to'} My Jamaica">${heart}</button>`;
const card=(l,opt={})=>`<div class="card${opt.wide?' wide':''}" data-go="member-${l.id}" role="link" tabindex="0" aria-label="${esc(l.name)}" style="cursor:pointer">${saveBtn(l.id)}${pic(l)}<div class="t">${l.featured&&opt.label!==false?'<span class="badge paid">Featured · paid example</span>':''}<b>${esc(l.name)}</b><span class="meta">${esc(C(l.cat).name)} · ${esc(l.area)}</span><span class="ln">${esc(l.line)}</span><span class="cf">${l.story?'<span class="badge free">In the annual edition</span>':''}<span class="badge open">Open to visitors</span></span></div></div>`;
const qr=(()=>{let r='',seed=7;const rnd=()=>(seed=(seed*9301+49297)%233280)/233280;
 const fp=(x,y)=>`<rect x="${x}" y="${y}" width="7" height="7"/><rect x="${x+1}" y="${y+1}" width="5" height="5" fill="#fff"/><rect x="${x+2}" y="${y+2}" width="3" height="3"/>`;
 for(let y=0;y<25;y++)for(let x=0;x<25;x++){const f=(x<8&&y<8)||(x>16&&y<8)||(x<8&&y>16);if(!f&&rnd()>.52)r+=`<rect x="${x}" y="${y}" width="1" height="1"/>`}
 return `<svg viewBox="0 0 25 25" aria-hidden="true"><rect width="25" height="25" fill="#fff"/><g fill="#0b2a20">${r}${fp(0,0)}${fp(18,0)}${fp(0,18)}</g></svg>`})();
const opt=(list,val,all)=>(all?`<option value="all">${all}</option>`:'')+list.map(([v,t])=>`<option value="${esc(v)}"${v===val?' selected':''}>${esc(t)}</option>`).join('');
const sponsorTag=(who,what='Sponsored')=>`<span class="catspon" data-inv><i class="invtag">Sponsorship · ${esc(what)}</i><span class="badge">${what}</span><span>Presented by <b>${esc(who)}</b></span><span>· fictional advertiser, illustrative</span></span>`;
const ad=(k,size)=>{const a=D.ads[k];return `<button class="ad ${size}" data-ad="${k}" style="--bg:${a.bg};--ac:${a.ac}" aria-label="Advertisement from ${esc(a.adv)}"><span class="ai"><img src="img/${a.img}" alt=""></span><span class="at"><em>${esc(a.adv)}</em><b>${esc(a.head)}</b><span class="as">${esc(a.sub)}</span><span class="acta">${esc(a.cta)}</span></span><span class="afic">${a.ext?'Fictional advertiser':'Member ad · fictional'}</span></button>`};
const SZ={bb:'970×250 · 728×90 · 320×100 mobile',lb:'728×90 · 320×100 mobile',mpu:'300×250',hp:'300×600 · 300×250 mobile'};
const slot=(id,size,k)=>`<div class="adslot${size==='bb'||size==='lb'?' c':''}${size==='lb'?' l':''}" data-slot="${id}"><i class="invtag">${id} · ${SZ[size]} · direct, programmatic or private marketplace</i><div class="lab"><span>Advertisement</span><span>Illustrative ad</span></div>${ad(k,size)}</div>`;
const takeover=(k,label)=>{const a=D.ads[k];return `<button class="takeover" data-ad="${k}" data-inv style="--bg:${a.bg};--ac:${a.ac}"><i class="invtag">Category takeover · ${esc(label)}</i><span class="tk"><img src="img/${a.img}" alt=""></span><span><small>Category sponsor · fictional advertiser</small><b>${esc(label)}, presented by ${esc(a.adv)}</b><small>${esc(a.sub)}</small></span><span class="acta" style="background:var(--ac);color:#111;font-weight:700;font-size:13px;padding:7px 12px">${esc(a.cta)}</span></button>`};

// personalization
const score=l=>{let s=0;S.prof.int.forEach(i=>{if(l.int.includes(i))s+=3});if(S.prof.regions.includes(l.region))s+=2;if(l.featured)s+=.5;return s};
const recs=n=>[...D.listings].sort((a,b)=>score(b)-score(a)).slice(0,n);
const myOffers=()=>{const o=D.offers.filter(x=>S.prof.int.includes(x.int));return o.length?o.concat(D.offers.filter(x=>!o.includes(x))):D.offers};
const isWed=()=>S.prof.int.includes('Weddings & honeymoons');

// ---------- views ----------
const V={};
V.home=()=>{
 const q=S.q;const wed=isWed();const fy=S.prof.int.length||S.prof.regions.length;
 const featStays=D.listings.filter(l=>['resort','boutique','villa'].includes(l.cat)).sort((a,b)=>(b.featured||0)-(a.featured||0)||score(b)-score(a)).slice(0,8);
 const todo=D.listings.filter(l=>['tour','beach','wellness','culture','nightlife'].includes(l.cat)).sort((a,b)=>score(b)-score(a)).slice(0,8);
 const eat=D.listings.filter(l=>l.cat==='eat');
 return `
 <section class="shome"><div class="ph"><img src="img/river.jpg" alt="River running through green Jamaican hills"><span class="tag" style="top:12px;bottom:auto;left:auto;right:12px">Concept image</span></div>
  <div class="wrap in">
   <h1>Plan your Jamaica.</h1>
   <p class="sub">Search stays, tables, beaches and guides across the island, then build the trip day by day. Every booking goes straight to the business.</p>
   <form class="sbox" id="tsearch">
    <label class="w2">Destination<select id="sRegion">${opt(D.regions.map(r=>[r.id,r.name]),q.region,'Anywhere in Jamaica')}</select></label>
    <label>Arrive<input type="date" id="sArr" value="${esc(q.arr)}" min="2026-12-18"></label>
    <label>Depart<input type="date" id="sDep" value="${esc(q.dep)}" min="2026-12-19"></label>
    <label>Adults<select id="sAd">${[1,2,3,4,5,6,7,8,9,10].map(n=>`<option${q.ad==n?' selected':''}>${n}</option>`).join('')}</select></label>
    <label>Children<select id="sCh">${[0,1,2,3,4,5,6].map(n=>`<option${q.ch==n?' selected':''}>${n}</option>`).join('')}</select></label>
    <label>Rooms<select id="sRooms">${[1,2,3,4,5].map(n=>`<option${q.rooms==n?' selected':''}>${n}</option>`).join('')}</select></label>
    <label>Accommodation<select id="sType">${opt([['resort','Resorts and hotels'],['boutique','Boutique and guesthouses'],['villa','Villas']],q.type,'Any stay')}</select></label>
    <label class="w2">Nightly accommodation budget<select id="sBud">${opt(BUD.slice(1),q.budget==='any'?'all':q.budget,'Any nightly budget')}</select></label>
    <label class="w2">Total trip budget<select id="sTb">${opt(TB.slice(1),q.tb==='any'?'all':q.tb,'Any total budget')}</select></label>
    <div class="ints w4"><span>Preferred experiences</span>${D.interests.map(i=>`<button type="button" class="ichip" data-qint="${esc(i)}" aria-pressed="${q.ints.includes(i)}">${esc(i)}</button>`).join('')}</div>
    <p class="w2 note" style="align-self:center;margin:0">Dates help us estimate costs and plan your days. They don't show live availability: you confirm with each business.</p>
    <button class="btn gold go" type="submit">Search Jamaica</button>
   </form>
   <div class="try"><span>Try it:</span><button data-preset="family">A five-night family trip to Negril</button><button data-tpl="five">See a complete five-day plan</button><button data-preset="romance">A romantic week on the cliffs</button><button data-go="day">Ashore for the day</button></div>
  </div></section>

 <section class="magtop"><div class="wrap">
  <button class="cover" data-go="magazine" aria-label="Open the commemorative edition"><span class="mast">Our Jamaica</span><span class="ed">The 65th anniversary commemorative edition</span><div class="ph"><img src="img/cover.jpg" alt="Cliffs and turquoise sea"></div><span class="lines"><span>A weekend on the South Coast</span><span>Concept cover</span></span></button>
  <div><div class="kick" style="color:var(--gold)">Celebrating 65 years of the Jamaica Hotel &amp; Tourist Association</div><h2>The commemorative edition: six decades of Jamaican hospitality, and a planner behind every page.</h2>
   <p style="color:#cfd8cc;margin:12px 0 18px;max-width:36em">Read it in print or online. Every story links to the members in it, and a QR code on each page opens the same guide on your phone.</p>
   ${S.edition?`<div class="give" style="margin:0;background:rgba(248,244,233,.1);border-color:rgba(248,244,233,.3);color:var(--cream)"><span class="badge">Sent · demo</span><p style="font-size:15px">Your digital copy is on its way to ${esc(S.user?.email||'your inbox')}. Nothing was actually sent.</p><button class="btn gold sm" data-go="magazine">Read it now</button></div>`:`<form id="magJoin" class="magform"><input type="email" id="mEmail" required placeholder="you@example.com" aria-label="Email for the digital edition" value="${esc(S.user?.email||'')}"><button class="btn gold" type="submit">Send me the digital copy, free</button><label class="ck"><input type="checkbox" id="mNews"><span>Also send me Our Jamaica travel inspiration and member offers. Optional; unsubscribe any time.</span></label></form><p class="note" style="color:#9fb3a7;margin-top:6px">Prototype: nothing is sent or stored. <button class="lnk" type="button" data-magdemo style="padding:0;min-height:0;font-size:13px;color:var(--lime)">Use demo traveler</button> · <button class="lnk" data-go="magazine" style="padding:0;min-height:0;font-size:13px;color:var(--lime)">Read it online</button></p>`}</div>
 </div></section>

 <section class="wrap catgrid">${CATNAV.map((c,i)=>`<button data-catnav="${i}"><span class="ci">${art(c[2])}</span><b>${esc(c[0])}</b></button>`).join('')}</section>



 ${S.user?'':`<section class="joinband"><div class="wrap"><div><div class="kick">My Jamaica · free</div><h2>Your Jamaica starts here.</h2><p style="color:var(--mute);margin-top:8px;max-width:30em">Save trips, unlock member offers, get the digital edition and recommendations that fit how you travel.</p><div class="jperks"><span>Save and share itineraries</span><span>Exclusive member offers</span><span>The digital edition, free</span></div></div>
  <form id="joinInline"><input type="email" id="jEmail" placeholder="you@example.com" aria-label="Email address" required><button class="btn" type="submit">Join My Jamaica, free</button><label class="ck"><input type="checkbox" id="jNews"><span>Yes, send me travel inspiration and member offers. Optional; unsubscribe any time.</span></label><p class="note" style="grid-column:1/-1">Prototype: nothing is sent or stored. <button class="lnk" type="button" data-joindemo style="padding:0;min-height:0;font-size:13px">Use demo traveler</button></p></form></div></section>`}

 <section class="wrap sec"><div class="sh"><div><h2>Curated trips</h2><p>Start from a plan built by people who live here, then make it yours in the trip planner.</p></div><button class="lnk" data-go="itineraries">All curated trips →</button></div>
  <div class="rail">${D.itins.filter(i=>i.id!=='honeymoon').map(itinCard).join('')}</div></section>

 <section class="wrap">${slot('home-billboard','bb','air')}</section>

 <section class="wrap sec"><div class="sh"><div><h2>${fy?(wed?'Stays for your wedding':'Stays picked for you'):'Where to stay'}</h2><p>Resorts, guesthouses and villas. Prices are illustrative.</p></div><button class="lnk" data-catnav="0">Search all stays →</button></div>
  <div class="rail">${featStays.map(l=>card(l)).join('')}</div></section>

 <section class="wrap sec"><div class="sh"><div><h2>Where to eat and drink</h2></div><button class="lnk" data-catnav="2">All restaurants and bars →</button></div>
  ${takeover('bev','Eat and drink')}
  <div class="rail">${eat.map(l=>card(l)).join('')}</div></section>

 <section class="wrap sec"><div class="sh"><div><h2>Beaches, adventures and nights out</h2></div><button class="lnk" data-catnav="4">All things to do →</button></div>
  <div class="rail">${todo.map(l=>card(l)).join('')}</div></section>

 <section class="band"><div class="wrap"><div class="sh"><div><h2>Offers from members</h2><p>${S.prof.int.length?'Matched to what you told us.':'Unlock with a free My Jamaica account.'}</p></div></div>
  <div class="offers">${myOffers().slice(0,3).map(o=>offerCard(o)).join('')}</div>
  <div class="give" style="margin-top:22px"><span class="badge">Sponsored giveaway · example</span><div><b style="font-family:var(--serif);font-weight:400;font-size:22px;color:var(--g)">Win a South Coast weekend for two</b><p class="note" style="font-size:14px">Presented by Bluewing Air, a fictional advertiser. Illustrative only: no prize, no entries stored.</p></div><button class="btn" data-reg="giveaway">${S.giveaway?'Entered (demo) ✓':'Enter (demo)'}</button></div></div></section>

 <section class="wrap sec"><div class="sh"><div><h2>Explore by region</h2></div></div>
  <div class="rail">${D.regions.map(r=>`<button class="region" data-region="${r.id}"><div class="ph"><img src="img/${r.img}" alt="" style="object-position:${r.pos}"></div><span><b>${esc(r.name)}</b><i>${esc(r.line)}</i></span></button>`).join('')}</div></section>

 <section class="wrap"><div class="openbar"><b class="n">${D.listings.length}</b><div><b style="font-family:var(--serif);font-weight:400;font-size:22px;color:var(--g)">Open and welcoming visitors</b><p class="note" style="font-size:15px">In production, members confirm what they're ready to offer before it's shown. Here, every business is a fictional example.</p></div><button class="btn ghost" data-go="find">See what's open</button></div></section>

 <section class="wrap sec"><div class="concierge"><div><div class="kick" style="color:var(--gold)">Concierge</div><h2>Help me plan my Jamaica</h2><p style="color:#d9e1d6;margin-top:8px;max-width:32em">Tell us your dates, budget and what you love. We'll introduce you to the right members: a place to stay, a driver, guides and tables. You choose who hears from you.</p></div><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn gold" data-lead="concierge">Start planning with us</button><button class="btn line" data-lead="wedding">Planning a wedding?</button><button class="btn line" data-lead="group">Group or retreat?</button></div></div></section>`;
};
const offerCard=(o,dark)=>{const m=L(o.m);const un=S.unlocked.includes(o.id);return `<div class="offer"${dark?'':''}><span class="badge paid">Member offer · sample</span><h3>${esc(o.t)}</h3><p class="note" style="font-size:15px">${esc(o.d)}</p>${un?`<span class="code">OJ-${o.id.toUpperCase()}-DEMO</span><button class="lnk" data-go="member-${m.id}" style="text-align:left">Use it with ${esc(m.name)} →</button>`:`<button class="btn sm" data-unlock="${o.id}">Unlock offer</button>`}</div>`};
const itinCard=i=>`<button class="itin" data-go="${i.go||'itin-'+i.id}"><div class="ph"><img src="img/${i.img}" alt=""></div><span>${i.sp?'<em class="badge">Sponsored itinerary</em>':''}<b>${esc(i.t)}</b><i style="font-style:normal;color:#dfe6da;font-size:14px">${esc(i.d)}</i></span></button>`;
const TB=[['any','Any total budget'],['3','Under US$3,000'],['6','US$3,000–6,000'],['10','US$6,000–10,000'],['99','US$10,000 and up']];
const TBMAX={3:3000,6:6000,10:10000,99:Infinity};
const stayCost=l=>{const n=nights();return STAYS.includes(l.cat)&&l.p&&n?n*l.p*(l.cat==='villa'?1:(S.q.rooms||1)):0};
const party=()=>S.q.ad+S.q.ch;
const fitScore=l=>{const q=S.q;let s=score(l);if(!q.active)return s;if(q.ch>0&&l.am.includes('Family-friendly'))s+=4;if((q.rooms>=3||party()>=6)&&l.cat==='villa')s+=5;if(q.ints.some(i=>l.int.includes(i)))s+=3;const c=stayCost(l);if(c&&q.tb!=='any')s+=c<=TBMAX[q.tb]*.65?3:-3;if(q.region!=='all'&&l.region===q.region)s+=2;return s};
const BUD=[['any','Any budget'],['u150','Under US$150'],['150','US$150–300'],['300','US$300–600'],['600','US$600 and up']];
const budOk=(l,b)=>{if(b==='any'||!['resort','boutique','villa'].includes(l.cat))return true;const p=l.p;return b==='u150'?p<150:b==='150'?p>=150&&p<300:b==='300'?p>=300&&p<600:p>=600};
const STAYS=['resort','boutique','villa'];
const CATNAV=[['Hotels and resorts',{types:['resort','boutique']},'resort'],['Villas and guesthouses',{types:['villa','boutique']},'villa'],['Restaurants and bars',{types:['eat']},'eat'],['Beaches',{types:['beach']},'beach'],['Things to do',{types:['tour','shop']},'tour'],['Wellness',{types:['wellness']},'wellness'],['Family',{int:'Family'},'transport'],['Weddings and honeymoons',{go:'weddings'},'wedding'],['Transportation',{types:['transport']},'transport'],['Culture and nightlife',{types:['culture','nightlife']},'culture'],['Magazine',{go:'magazine'},'photo'],['My Jamaica',{go:'my'},'flower']];
const AMEN=['Beachfront','Pool','Family-friendly','Kids club','Adults only','Spa','Breakfast included','Kitchen','Wedding venue','Airport transfer','Wi-Fi'];
const unit=l=>STAYS.includes(l.cat)?'per night':l.cat==='transport'?(l.id==='island-wheels'?'per day':'per trip'):l.cat==='beach'?'day pass':'per person';
const price=l=>l.p?`<span class="pr">From <b>US$${l.p}</b> ${unit(l)}<i>illustrative</i></span>`:l.cat==='beach'?'<span class="pr"><b>Free</b> public access<i>illustrative</i></span>':'<span class="pr"><b>Enquire</b> for prices</span>';
const nights=()=>{const q=S.q;if(!q.arr||!q.dep)return 0;const n=Math.round((new Date(q.dep+'T12:00')-new Date(q.arr+'T12:00'))/864e5);return n>0?n:0};
const fdate=d=>{if(!d)return '';const x=new Date(d+'T12:00');return x.toLocaleDateString('en-US',{day:'numeric',month:'short'})};
const tripLine=()=>{const q=S.q,n=nights();return [q.region!=='all'&&RG(q.region)?.name,q.arr&&`${fdate(q.arr)}${q.dep?'–'+fdate(q.dep):''}`,n&&`${n} night${n>1?'s':''}`,`${q.ad} adult${q.ad>1?'s':''}${q.ch>0?`, ${q.ch} child${q.ch>1?'ren':''}`:''}`,q.budget!=='any'&&BUD.find(b=>b[0]===q.budget)[1]].filter(Boolean).join(' · ')};
const inTrip=id=>S.plan.stay===id||S.plan.d.some(day=>day.some(x=>x.id===id));
const addBtn=l=>`<button class="addt" data-addtrip="${l.id}" aria-pressed="${inTrip(l.id)}">${inTrip(l.id)?'✓ In your trip':'+ Add to trip'}</button>`;
const filtered=()=>{const f=S.f;const kids=S.q.active&&S.q.ch>0;const tr=l=>l.cat==='transport'&&S.q.active&&['island-drivers','island-wheels'].includes(l.id);return D.listings.filter(l=>(!f.regions.length||f.regions.includes(l.region)||tr(l))&&(!f.types.length||f.types.includes(l.cat))&&(f.int==='all'||l.int.includes(f.int))&&(!f.ints.length||tr(l)||f.ints.some(i=>l.int.includes(i)))&&(!f.am.length||f.am.every(a=>l.am.includes(a)))&&budOk(l,f.budget)&&!(kids&&l.am.includes('Adults only'))&&!(f.tbOnly&&stayCost(l)&&stayCost(l)>TBMAX[S.q.tb]*.65)&&(!f.q||(l.name+' '+l.line+' '+l.area+' '+C(l.cat).name).toLowerCase().includes(f.q.toLowerCase())))};
const sorted=list=>{const s=S.f.sort;const a=[...list];if(s==='plo')a.sort((x,y)=>(x.p||1e9)-(y.p||1e9));else if(s==='phi')a.sort((x,y)=>(y.p||0)-(x.p||0));else if(s==='az')a.sort((x,y)=>x.name.localeCompare(y.name));else a.sort((x,y)=>(y.featured||0)-(x.featured||0)||fitScore(y)-fitScore(x));return a};
const rcard=(l,n)=>`<div class="rc${l.featured?' spon':''}" data-go="member-${l.id}" data-hover="${l.id}" role="link" tabindex="0" aria-label="${esc(l.name)}">${saveBtn(l.id)}<div class="rimg">${pic(l)}${n?`<span class="pin-n">${n}</span>`:''}</div><div class="rt">${l.featured?'<span class="badge paid">Sponsored · featured listing</span>':''}<b>${esc(l.name)}</b><span class="meta">${esc(C(l.cat).name)} · ${esc(l.area)}</span><span class="ln">${esc(l.line)}</span>${l.am.length?`<span class="ams">${l.am.slice(0,4).map(a=>`<i>${esc(a)}</i>`).join('')}</span>`:''}${stayCost(l)?`<span class="est">${nights()} night${nights()>1?'s':''} × ${l.cat==='villa'?'whole villa':S.q.rooms+' room'+(S.q.rooms>1?'s':'')} ≈ <b>US$${stayCost(l).toLocaleString('en-US')}</b>${S.q.tb!=='any'?(stayCost(l)<=TBMAX[S.q.tb]*.65?' · <em class="fit">Fits your trip budget</em>':' · <em class="over">Above your trip budget</em>'):''}</span>`:''}<span class="rf">${price(l)}${addBtn(l)}</span></div></div>`;
// map of Jamaica: approximate outline, illustrative
const JM=[[-78.37,18.27],[-78.34,18.36],[-78.17,18.45],[-78.0,18.46],[-77.92,18.49],[-77.65,18.5],[-77.47,18.48],[-77.33,18.46],[-77.1,18.41],[-76.95,18.4],[-76.89,18.37],[-76.77,18.28],[-76.66,18.24],[-76.45,18.18],[-76.35,18.15],[-76.19,17.92],[-76.33,17.88],[-76.56,17.87],[-76.8,17.95],[-76.88,17.94],[-77.1,17.89],[-77.18,17.72],[-77.35,17.83],[-77.57,17.86],[-77.76,17.88],[-77.85,18.02],[-78.03,18.09],[-78.13,18.21],[-78.33,18.22]];
const mx=lon=>(lon+78.45)*400,my=lat=>(18.6-lat)*400;
const jmap=(list,hl)=>{let vx=0,vy=0,vw=920,vh=380;if(list.length){const xs=list.map(l=>mx(l.ll[1])),ys=list.map(l=>my(l.ll[0]));const cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2;vw=Math.min(920,Math.max(560,(Math.max(...xs)-Math.min(...xs))*1.5+120,((Math.max(...ys)-Math.min(...ys))*1.5+100)*920/380));vh=vw*380/920;vx=Math.max(0,Math.min(920-vw,cx-vw/2));vy=Math.max(0,Math.min(380-vh,cy-vh/2))}const k=vw/920;
 return `<svg class="jmap" viewBox="${vx.toFixed(1)} ${vy.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}" role="img" aria-label="Illustrative map of Jamaica with sample locations"><rect x="-50" y="-50" width="1020" height="480" fill="#cfe3e3"/><path d="M${JM.map(([a,b])=>mx(a).toFixed(1)+' '+my(b).toFixed(1)).join(' L')}Z" fill="#e8efd9" stroke="#9fb39a" stroke-width="${2*k}"/>
 ${[['Negril',-78.35,18.27],['Montego Bay',-77.92,18.47],['Falmouth',-77.65,18.49],['Ocho Rios',-77.1,18.41],['Port Antonio',-76.45,18.18],['Kingston',-76.79,17.99],['Treasure Beach',-77.76,17.88]].map(([t,a,b])=>`<text x="${mx(a)}" y="${my(b)+(b>18.3?-16:24)*k}" text-anchor="middle" font-size="${13*k}" fill="#56665d" font-family="Source Sans 3,Arial">${t}</text>`).join('')}
 ${list.map((l,i)=>`<g class="pin${hl===l.id?' on':''}" data-pin="${l.id}" data-go="member-${l.id}" transform="translate(${mx(l.ll[1]).toFixed(1)} ${my(l.ll[0]).toFixed(1)}) scale(${k.toFixed(3)})" role="link" aria-label="${esc(l.name)}"><circle r="13" fill="${l.featured?'#c9a24a':'#0b2a20'}" stroke="#fff" stroke-width="2"/><text y="4.5" text-anchor="middle" font-size="12" font-weight="700" fill="${l.featured?'#0b2a20':'#fff'}" font-family="Source Sans 3,Arial">${i+1}</text></g>`).join('')}
 <text x="${vx+12*k}" y="${vy+vh-12*k}" font-size="${12*k}" fill="#56665d" font-family="Source Sans 3,Arial">Illustrative map · approximate sample locations</text></svg>`};
V.find=()=>{const f=S.f;const list=sorted(filtered());const trip=S.q.active;
 const groups=trip&&!f.types.length?[['Where to stay',STAYS],['Where to eat',['eat']],['Getting around',['transport']],['Beaches and things to do',['beach','tour','wellness','culture','nightlife','shop']]].map(([t,ts])=>[t,list.filter(l=>ts.includes(l.cat))]).filter(g=>g[1].length):null;
 const sp=f.types.includes('eat')?takeover('bev','Eat and drink'):'';
 const chip=(k,v,t,on)=>`<button class="chip" data-fx="${k}" data-v="${esc(v)}" aria-pressed="${on}">${esc(t)}</button>`;
 const wide=l=>['island-drivers','island-wheels'].includes(l.id)&&!(f.regions.length===0||f.regions.includes(l.region));let n=0;const draw=l=>rcard(l,S.view==='map'&&!wide(l)?++n:0);
 const body=groups?groups.map(([t,ls])=>`<div class="rgrp"><h2>${t} <span class="note">${ls.length}</span></h2><div class="rgrid">${ls.slice(0,6).map(draw).join('')}</div>${ls.length>6?`<button class="lnk" data-fx="types" data-v="${t==='Where to stay'?'stays':t==='Where to eat'?'eat':t==='Getting around'?'transport':'tour'}">See all ${ls.length} →</button>`:''}</div>`).join('')
  :`<div class="rgrid">${list.length?list.map((l,i)=>draw(l)+(i===3?`<div class="adcell">${slot('search-infeed','mpu','exp')}</div>`:'')).join(''):'<div class="empty">Nothing matches all of those yet. Try removing a filter.</div>'}</div>`;
 return `<div class="tripbar"><div class="wrap"><div><div class="kick" style="color:var(--gold)">${trip?'Your search':'Search Jamaica'}</div><b>${trip?esc(tripLine()):'Stays, food, beaches, guides and drivers'}</b></div>
  <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn line sm" data-go="home">${trip?'Edit search':'New search'}</button>${trip?`<button class="btn gold sm" data-buildtrip>Build this trip in the planner</button>`:''}</div></div></div>
 <div class="wrap sres">
  <details class="fpanel" id="fpanel" ${(S.fopen??matchMedia('(min-width: 961px)').matches)?'open':''}><summary>Filters${(f.regions.length+f.types.length+f.am.length+f.ints.length+(f.budget!=='any'))?` (${f.regions.length+f.types.length+f.am.length+f.ints.length+(f.budget!=='any')})`:''}</summary>
   <form id="qform" class="qbox"><input type="text" id="q" placeholder="Search names and places" value="${esc(f.q)}" aria-label="Search"><button class="btn sm" type="submit">Go</button></form>
   <h4>Region</h4><div class="chips">${D.regions.map(r=>chip('regions',r.id,r.name,f.regions.includes(r.id))).join('')}</div>
   <h4>Type</h4><div class="chips">${D.cats.map(c=>chip('types',c.id,c.name,f.types.includes(c.id))).join('')}</div>
   <h4>Nightly accommodation budget</h4><div class="chips">${BUD.map(([v,t])=>chip('budget',v,t,f.budget===v)).join('')}</div>${S.q.active&&S.q.tb!=='any'&&nights()?`<h4>Total trip budget</h4><div class="chips"><button class="chip" data-tbonly aria-pressed="${!!f.tbOnly}">Only stays that fit ${esc(TB.find(t=>t[0]===S.q.tb)[1])}</button></div>`:''}
   <h4>Amenities</h4><div class="chips">${AMEN.map(a=>chip('am',a,a,f.am.includes(a))).join('')}</div>
   <h4>Interests</h4><div class="chips">${D.interests.map(i=>chip('ints',i,i,f.ints.includes(i))).join('')}</div>
   <button class="btn ghost sm" data-clear style="margin-top:14px">Clear all filters</button>
  </details>
  <div class="rmain">
   ${sp}
   ${S.q.active?`<div class="used"><b>How we used your search</b><ul>${[nights()&&`Estimated stay costs for ${nights()} nights and ${S.q.rooms} room${S.q.rooms>1?'s':''}`,S.q.ch>0&&'Family-friendly places first; adults-only stays hidden',(S.q.rooms>=3||party()>=6)&&'Villas suggested for a larger group',S.q.tb!=='any'&&`Stays checked against your total trip budget (${TB.find(t=>t[0]===S.q.tb)[1]}), leaving room for food and activities`,S.q.ints.length&&`Matched to ${S.q.ints.join(', ').toLowerCase()}`].filter(Boolean).map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p class="note">Illustrative prices. Dates don't reflect live availability; you confirm with each business.</p></div>`:''}
   <div class="rtools"><span class="note" style="font-size:15px"><b style="color:var(--ink)">${list.length}</b> ${list.length===1?'place':'places'}${f.regions.length?' in '+esc(f.regions.map(r=>RG(r).name).join(', ')):''}</span>
    <label class="note">Sort <select id="sortSel" data-sort>${[['rec',S.q.active?'Best fit for your trip':'Recommended'],['plo','Price: low to high'],['phi','Price: high to low'],['az','Name A–Z']].map(([v,t])=>`<option value="${v}"${f.sort===v?' selected':''}>${t}</option>`).join('')}</select></label>
    <div class="vt" role="group" aria-label="View"><button data-view="list" aria-pressed="${S.view!=='map'}">List</button><button data-view="map" aria-pressed="${S.view==='map'}">Map</button></div></div>
   ${S.view==='map'?`<div class="mapwrap">${jmap((groups?groups.flatMap(g=>g[1].slice(0,6)):list).filter(l=>!wide(l)))}</div>`:''}
   ${body}
   <p class="note" style="margin-top:22px">All businesses are fictional examples. Prices and availability are illustrative; in Phase One, bookings happen on each member's own site with no commission. Sponsored results are paid placements and always marked.</p>
  </div></div>`;
};
const LEADNAME={concierge:'Concierge introduction',transport:'Transport request',stay:'Hotel enquiry',wedding:'Wedding enquiry',group:'Group travel enquiry',corporate:'Corporate retreat enquiry',tour:'Tour or experience enquiry',table:'Table or group dinner enquiry',event:'Event enquiry'};
V.member=id=>{const l=L(id)||L('coral-finch');if(S.member!==l.id||!S.m._v){S.m.views++;S.m._v=1}S.member=l.id;if(S.consent==='all'&&S.intent.viewed.at(-1)!==l.id)S.intent.viewed.push(l.id);const reg=RG(l.region);
 const about=l.about||[`${l.name} is a fictional example of a member listing. In production, members write and confirm their own description, photos and visitor information.`];
 const info=l.info||[['Category',C(l.cat).name],['Where',l.area+', '+reg.name],['Good for',l.int.join(', ')||'Everyone'],['Getting there','Details from the member']];
 const exp=l.exp||['What the member offers, in their words','Seasonal details and opening times','A direct way to book or ask'];
 const related=D.itins.filter(i=>i.days.some(d=>d[1].includes(l.id)));
 const near=D.listings.filter(x=>x.region===l.region&&x.id!==l.id).slice(0,4);
 const imgs=[l.img?`<div class="ph"><img src="img/${l.img}" alt="${esc(l.name)}"><span class="tag">Concept image</span></div>`:art(l.art||l.cat),`<div class="ph"><img src="img/${reg.img}" alt="" style="object-position:${reg.pos}"></div>`,art(l.cat==='boutique'?'tour':(l.art||l.cat))];
 return `<div class="wrap"><button class="btn ghost sm" data-back style="margin-top:18px">← Back</button>
 <div class="mh">${imgs.join('')}</div>
 <div class="mb"><div>
  <div class="kick">${esc(C(l.cat).name)} · ${esc(l.area)} · ${esc(reg.name)}</div><h1>${esc(l.name)}</h1>
  <p style="font-family:var(--serif);font-size:21px;margin:12px 0 16px">${esc(l.line)}</p>
  <div class="chips"><span class="badge free">${l.featured?'JHTA member':'JHTA member · free basic listing'}</span><span class="badge open">Open to visitors</span>${l.featured?'<span class="badge paid">Featured · paid example</span>':''}</div>
  ${l.story||l.mag?'<button class="featin" data-go="magazine" style="margin-top:12px"><i>Our Jamaica</i> As featured in the commemorative edition</button>':''}
  <div style="margin-top:14px;display:flex;gap:14px;align-items:center;flex-wrap:wrap">${price(l)}${addBtn(l)}</div>
  ${l.am.length?`<div class="ams" style="margin-top:12px">${l.am.map(a=>`<i style="font-size:13px;padding:4px 9px">${esc(a)}</i>`).join('')}</div>`:''}
  <div class="mcta"><button class="btn" data-out="availability">${['eat'].includes(l.cat)?'Reserve':['resort','boutique','villa'].includes(l.cat)?'Check availability':'Book'} on their site</button><button class="btn ghost" data-lead="${l.lead||'stay'}" data-to="${l.id}">Enquire</button><button class="btn ghost" data-save="${l.id}" aria-pressed="${saved(l.id)}">${saved(l.id)?'Saved to My Jamaica ✓':'Save to My Jamaica'}</button></div>
  <h2>About</h2>${about.map(p=>`<p style="margin-bottom:12px;max-width:40em">${esc(p)}</p>`).join('')}
  <h2>Visitor information</h2><dl class="info">${info.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
  <h2>Experiences</h2><ul class="exp">${exp.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
  ${l.offer?`<div class="offerbox"><span class="badge paid">Member offer · sample</span><p style="margin-top:8px">${esc(l.offer)}</p></div>`:''}
  ${l.story?`<h2>In the magazine</h2><button class="inline" data-go="story"><div class="ph"><img src="img/coast-wide.jpg" alt=""></div><div><b>A weekend on Jamaica's South Coast</b><span>The annual edition · Read the story</span></div></button>`:''}
  ${related.length?`<h2>In these itineraries</h2>${related.map(i=>`<button class="inline" data-go="${i.go||'itin-'+i.id}"><div class="ph"><img src="img/${i.img}" alt=""></div><div><b>${esc(i.t)}</b><span>${i.sp?'Sponsored itinerary · ':''}${esc(i.d)}</span></div></button>`).join('')}`:''}
  <h2>Nearby</h2><div class="grid">${near.map(x=>card(x)).join('')}</div>
  <p class="note" style="margin-top:16px">Fictional business shown as an example. Details would be written and confirmed by the member.</p>
 </div>
 <aside class="act"><h2>Book or ask, directly</h2><p style="color:#cfd8cc;font-size:15px">${esc(l.name)} handles its own bookings. Our Jamaica sends you to them and takes no commission.</p>
  <button class="btn light" data-out="availability">${['eat'].includes(l.cat)?'Reserve on their site':['resort','boutique','villa'].includes(l.cat)?'Check availability':'Book on their site'}</button>
  <button class="btn line" data-lead="${l.lead||'stay'}" data-to="${l.id}">Enquire directly</button>
  <button class="btn line" data-out="website">Visit website</button>
  <button class="btn line" data-addtrip="${l.id}">${inTrip(l.id)?'✓ In your trip':'+ Add to my trip'}</button>
  <button class="btn line" data-save="${l.id}" aria-pressed="${saved(l.id)}">${saved(l.id)?'Saved to My Jamaica ✓':'Save to My Jamaica'}</button>
  <p class="note" style="color:#9fb3a7">Enquiries go only to ${esc(l.name)}.</p>
  <div style="background:var(--cream);padding:12px 0 4px;margin:6px -24px -24px">${slot('member-sidebar','mpu',['resort','boutique','villa'].includes(l.cat)?'exp':l.cat==='eat'?'air':'rest')}<p class="note" style="text-align:center;padding:6px 10px 12px">Member pages never carry a competitor's ad.</p></div>
 </aside></div></div>`;
};

V.story=()=>`<div class="shero"><img src="img/coast-wide.jpg" alt="Forested headland above a South Coast beach"><div class="cap"><div class="wrap"><div class="kick" style="color:var(--gold)">The annual edition · South Coast</div><h1>A weekend on Jamaica's South Coast</h1><p class="dek">Treasure Beach moves at the pace of its hosts. These are the places you stop along the way.</p></div></div></div>
 ${S.src!=='site'?`<div class="arrive"><div class="wrap">You arrived from <b>${{qr:'the magazine QR code',social:'an Our Jamaica social post',ad:'a digital ad'}[S.src]}</b> · the visit is tagged so the members in this guide can see where interest came from.</div></div>`:''}
 <div class="wrap body"><article>
  <p class="note" style="font-family:var(--sans);font-size:13px;margin-bottom:20px">Concept feature. A locally written story would be commissioned for the edition. The businesses named here are fictional examples.</p>
  <p>Treasure Beach doesn't hurry you. The road down from the hills narrows, the fishing boats come in around noon, and by the time the light turns gold on Friday you've stopped checking the time.</p>
  <h3>Friday: stay</h3><p>At Coral Finch Guesthouse, six rooms open onto one long veranda facing the sea. The host's first question is how you take your coffee, and the second is whether you've eaten yet.</p>
  <button class="inline" data-go="member-coral-finch"><div class="ph"><img src="img/veranda.jpg" alt=""></div><div><b>Coral Finch Guesthouse</b><span>Stay · Treasure Beach · See the listing</span></div></button>
  <h3>Saturday: eat</h3><p>Lunch runs long at Pepperleaf Yard Kitchen, where the board changes with whatever came off the boats and in from the yard that morning. Sit in the shade, order the fish and don't plan the afternoon.</p>
  <button class="inline" data-go="member-pepperleaf"><div class="ph"><img src="img/food.jpg" alt=""></div><div><b>Pepperleaf Yard Kitchen</b><span>Eat · Treasure Beach · See the listing</span></div></button>
  <h3>Sunday: explore</h3><p>Blue Canoe Coast Walks leaves early, along the shoreline path and up onto the headland, with guides who grew up on this coast. You'll be back in time for one more swim.</p>
  <button class="inline" data-go="member-blue-canoe"><div class="ph"><img src="img/coast-sm.jpg" alt=""></div><div><b>Blue Canoe Coast Walks</b><span>Explore · Treasure Beach · See the listing</span></div></button>
  <h3 style="margin-top:44px">How travelers find this guide</h3>
  <p style="font-family:var(--sans);font-size:16px;color:var(--mute)">The printed page, a social post and a digital ad all lead here. Tap one to see how the arrival is recorded.</p>
  <div class="ways">
   <button class="way" data-src="qr" aria-pressed="${S.src==='qr'}"><div class="mock"><div style="background:#fff;padding:8px;display:flex;gap:8px;align-items:center;width:88%"><span style="width:60px;flex:none">${qr}</span><span style="font-family:var(--serif);font-size:14px">Plan the weekend</span></div></div><div><b>In the magazine</b><br><small class="note">A QR code beside the story</small></div></button>
   <button class="way" data-src="social" aria-pressed="${S.src==='social'}"><div class="mock"><div style="width:120px;background:#fff;border:1px solid var(--line);font-size:11px"><div class="ph" style="height:64px"><img src="img/veranda2.jpg" alt=""></div><p style="padding:5px"><b>Our Jamaica</b> Slow mornings in Treasure Beach.</p></div></div><div><b>On social</b><br><small class="note">A post from Our Jamaica's channels</small></div></button>
   <button class="way" data-src="ad" aria-pressed="${S.src==='ad'}"><div class="mock"><div style="width:88%;background:var(--g);color:var(--cream);display:grid;grid-template-columns:40% 60%"><div class="ph" style="height:80px"><img src="img/coast-sm.jpg" alt=""></div><div style="padding:8px;font-family:var(--serif);font-size:14px;line-height:1.15">A weekend on the South Coast</div></div></div><div><b>In a digital ad</b><br><small class="note">For travelers planning a trip</small></div></button>
  </div>
  <p class="note" style="margin-top:8px">Example social post and ad, not live placements.</p>
 </article>
 <aside class="plan"><div class="kick" style="color:var(--gold)">Companion guide</div><h3>Plan the weekend</h3><p style="color:#cfd8cc;font-size:15px">The members in this story. Each one links to its own site.</p>
  <ol>${['coral-finch','pepperleaf','blue-canoe'].map(id=>{const l=L(id);return `<li><button data-go="member-${id}"><small>${['Stay','Eat','Explore'][['coral-finch','pepperleaf','blue-canoe'].indexOf(id)]}</small><b>${esc(l.name)}</b><span>${esc(l.line)}</span></button></li>`}).join('')}</ol>
  <div style="display:grid;gap:8px"><button class="btn light" data-saveall="south-weekend">${['coral-finch','pepperleaf','blue-canoe'].every(saved)?'Weekend saved ✓':'Save the weekend to My Jamaica'}</button><button class="btn line" data-region="south">All South Coast places</button><button class="btn line" data-reg="guide">${S.guide?'Guide sent (demo) ✓':'Email me the South Coast guide'}</button></div>
  <div style="background:var(--cream);margin:20px -24px -24px;padding:4px 0 16px">${slot('story-halfpage','hp','fin')}</div>
 </aside></div>`;

const PAGES=[
 ()=>`<div class="pg flush"><div class="ph" style="height:100%;min-height:520px"><img src="img/cover.jpg" alt="Magazine cover concept"><div style="position:absolute;inset:0;padding:28px;color:var(--cream);background:linear-gradient(rgba(11,42,32,.75),transparent 35%,transparent 70%,rgba(11,42,32,.85))"><div style="font-family:var(--serif);font-size:clamp(44px,6vw,64px);line-height:1">Our Jamaica</div><div style="color:var(--gold);font-weight:700;font-size:13px;margin-top:8px">The commemorative annual edition · Concept cover</div><div style="position:absolute;left:28px;right:28px;bottom:26px;font-family:var(--serif);font-size:22px">A weekend on the South Coast<br><span style="font-size:15px;font-family:var(--sans);color:#dfe6da">Stay · Eat · Explore · Celebrate</span></div></div></div></div>
  <div class="pg r"><div class="kick">Inside this edition</div><h2>Contents</h2><ul class="dir">${[['South Coast','A weekend in Treasure Beach','story'],['Weddings','Getting married in Jamaica','weddings'],['Itinerary','Kingston for music lovers','itin-kingston-music'],['Culture','Proposed: Table & Territory','events'],['Day visit','Your day in Jamaica','day'],['Directory','Members in this edition','find']].map(([a,b,g])=>`<li><button data-go="${g}"><small>${a}</small><b>${b}</b></button></li>`).join('')}</ul><p class="note">Every page links to the members in it. Tap any line.</p></div>`,
 ()=>`<div class="pg flush"><div class="ph" style="flex:1;min-height:300px"><img src="img/coast-wide.jpg" alt="" style="view-transition-name:sc-photo"></div><div style="padding:20px 28px 26px"><div class="kick">The South Coast · Treasure Beach</div><h2>The places you stop along the way</h2><p class="note" style="font-size:15px;margin-top:8px">An independent stay anchors a story told through the people who host, cook and guide.</p></div><button class="hot" style="top:16px;left:16px" data-go="story">Read the story</button></div>
  <div class="pg r"><div class="kick">Our Jamaica · Member directory</div><h2>Stay. Eat. Explore.</h2><ul class="dir">${[['Stay','coral-finch'],['Eat','pepperleaf'],['Explore','blue-canoe']].map(([a,id])=>`<li><button data-go="member-${id}"><small>${a}</small><b>${esc(L(id).name)}</b></button></li>`).join('')}</ul>
  <button class="scan" id="scan"><span style="width:92px;flex:none">${qr}</span><span class="beam"></span><span><b>Plan the weekend</b><small>Scan to open the guide · tap to try it</small></span></button></div>`,
 ()=>`<div class="pg flush"><div class="ph" style="height:100%;min-height:520px"><img src="img/veranda4.jpg" alt="Print advertisement concept"><div style="position:absolute;inset:0;background:linear-gradient(transparent 40%,rgba(11,42,32,.9));"></div><div style="position:absolute;left:28px;right:28px;bottom:26px;color:#fff"><div style="font-size:12px;font-weight:700;color:var(--gold)">Advertisement · Lantern Cove Lodge, fictional member</div><div style="font-family:var(--serif);font-size:clamp(30px,3.4vw,44px);line-height:1.05;margin:6px 0">Wake up above the water.</div><div style="display:flex;gap:12px;align-items:center"><span style="width:64px;flex:none">${qr}</span><span style="font-size:14px">Cliffside cottages, West End, Negril. Scan to see availability.</span></div></div><button class="hot" style="top:16px;left:16px" data-go="member-lantern-cove">Open the advertiser</button></div></div>
  <div class="pg r"><div class="kick">Negril · The West End</div><h2>Where the cliffs meet the sea</h2><p style="font-family:var(--serif);font-size:18px">Ladders into clear water, rum shacks at sunset and a long weekend that plans itself.</p><ul class="dir">${['lantern-cove','driftline','cliff-yoga','cliff-chapel'].map(id=>`<li><button data-go="member-${id}"><small>${esc(C(L(id).cat).name.split(' ')[0])}</small><b>${esc(L(id).name)}</b></button></li>`).join('')}</ul><button class="btn" data-go="itin-negril-long" style="width:max-content">The Negril long weekend</button><p class="note">A hotel's print ad, its listing and an itinerary on facing pages. Fictional.</p></div>`,
 ()=>`<div class="pg flush"><div class="ph" style="height:100%;min-height:420px"><img src="img/sunset.jpg" alt=""><button class="hot" style="bottom:20px;left:20px" data-go="weddings">Open the weddings guide</button></div></div>
  <div class="pg r"><span class="badge">Sponsored feature · example</span><h2>Say yes on the cliffs, in the hills or on the sand</h2><p style="font-family:var(--serif);font-size:18px">Three settings, and the venues, planners and hosts who know them best.</p><ul class="dir">${['tidewater','garden-vows','cliff-chapel','island-planners'].map(id=>`<li><button data-go="member-${id}"><small>${esc(C(L(id).cat).name.split(' ')[0])}</small><b>${esc(L(id).name)}</b></button></li>`).join('')}</ul><p class="note">Sponsor placeholder; none confirmed.</p></div>`,
 ()=>`<div class="pg" style="background:var(--g);color:var(--cream)"><div class="kick" style="color:var(--gold)">Proposed</div><h2 style="color:var(--cream)">Table &amp; Territory</h2><p style="font-family:var(--serif);font-size:19px;color:#dfe6da">A proposed international celebration of Jamaican food, hospitality and culture. Not scheduled.</p><button class="btn gold" data-go="events" style="width:max-content">Register interest</button></div>
  <div class="pg r"><div class="kick">Here for the day?</div><h2>Your day in Jamaica</h2><p style="font-family:var(--serif);font-size:18px">Arriving by ship? Short plans near each port, from members who'll have you back on board in time.</p><button class="btn" data-go="day" style="width:max-content">Plan a day ashore</button><div style="margin-top:auto;display:flex;gap:12px;align-items:center"><span style="width:72px">${qr}</span><span class="note">Sample QR, as printed in the edition</span></div></div>`
];
V.magazine=()=>{const p=Math.min(S.page,PAGES.length-1);return `<div class="phead" style="padding-bottom:10px"><div class="wrap"><div class="kick" style="color:var(--gold)">The commemorative annual edition · Digital preview</div><h1>Our Jamaica, the magazine</h1><p>Turn the pages. Anything that glows is a link to the members and guides inside.</p><div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px"><button class="btn gold sm" data-reg="edition">${S.edition?'Edition sent (demo) ✓':'Download the digital edition'}</button><button class="btn line sm" data-reg="edition">Get every edition free by email</button></div><div style="margin-top:14px" data-inv><i class="invtag">Digital edition sponsorship</i><span class="badge">Digital edition sponsor</span> <span style="color:#cfd8cc;font-size:14px">Presented by <b style="color:var(--cream)">Harbour &amp; Hill Bank</b> · fictional advertiser</span></div></div></div>
 <div class="flip"><div class="wrap"><div class="book" id="book">${PAGES[p]()}</div>
 <div class="pager"><button class="btn line sm" data-page="-1" ${p===0?'disabled':''} aria-label="Previous spread">←</button><span>Spread ${p+1} of ${PAGES.length}</span><button class="btn line sm" data-page="1" ${p===PAGES.length-1?'disabled':''} aria-label="Next spread">→</button></div>
 <p class="note" style="text-align:center;color:#9fb3a7;margin-top:10px">Editorial mockup · concept images · fictional businesses · sample QR. Print run and distribution depend on funding.</p></div></div>`};

V.itineraries=()=>`<div class="phead"><div class="wrap"><div class="kick" style="color:var(--gold)">Itineraries</div><h1>Plans you can borrow</h1><p>Weekend and week-long plans from the people who live here. Save one and change it in My Jamaica.</p></div></div>
 <div class="wrap sec"><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(260px,1fr))">${D.itins.map(itinCard).join('')}</div></div>`;
V.itin=id=>{const i=D.itins.find(x=>x.id===id)||D.itins[1];return `<div class="shero" style="height:min(50vh,440px)"><img src="img/${i.img}" alt="" style="view-transition-name:none"><div class="cap"><div class="wrap">${i.sp?'<span class="badge">Sponsored itinerary · example</span>':'<div class="kick" style="color:var(--gold)">Itinerary</div>'}<h1>${esc(i.t)}</h1><p class="dek">${esc(i.d)}</p></div></div></div>
 <div class="wrap sec">${i.sp?sponsorTag(i.sp):''}<div class="days">${i.days.map(([t,ids])=>`<div class="day"><h3>${esc(t)}</h3><ul>${ids.map(id=>`<li><button data-go="member-${id}" style="color:var(--g);font-weight:600;text-align:left">${esc(L(id).name)}</button><span class="note">${esc(L(id).area)}</span></li>`).join('')}</ul></div>`).join('')}</div>
 <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:20px"><button class="btn" data-tpl="${i.id}">Open in my trip planner</button><button class="btn ghost" data-saveall="${i.id}">Save the places</button><button class="btn ghost" data-go="itineraries">More itineraries</button></div>
 <p class="note" style="margin-top:12px">Fictional businesses. ${i.sp?'Sponsor placeholder; the itinerary choices would stay editorial.':''}</p></div>`};

V.weddings=()=>`<section class="wedband" style="margin-top:0"><div class="t"><span class="badge">Sponsored guide · example</span><h1 style="font-size:clamp(40px,5.4vw,66px)">Getting married in Jamaica</h1><p style="color:#d9e1d6;max-width:30em">Clifftop vows, hill-garden receptions and barefoot dinners on the sand. How to plan it, and the members who can host the weekend.</p>
  <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn gold" data-lead="wedding">Get matched with venues and planners</button>${isWed()?'':'<button class="btn line" data-like="Weddings & honeymoons">Personalise for my wedding</button>'}</div>
  <span style="display:flex;gap:10px;align-items:center;font-size:13px;color:var(--lime)">Weddings and honeymoons presented by <b>Bluewing Air</b> · fictional advertiser, illustrative.</span></div>
  <div class="ph" style="min-height:460px"><img src="img/sunset.jpg" alt="Palm trees against a sunset sky"><span class="tag">Concept image</span></div></section>
 <div class="wrap sec"><div class="sh"><div><h2>Venues and planners</h2><p>Each one links to the member. Enquiries go only to those you choose.</p></div></div>
  <div class="grid">${D.listings.filter(l=>l.wed).map(l=>card(l)).join('')}</div></div>
 <div class="wrap sec"><div class="sh"><div><h2>Three settings</h2></div></div><div class="offers">${[['On the cliffs','coast-tall.jpg','West-facing ceremonies timed for sunset, with small guest lists and big views.'],['In the hills','river.jpg','Cooler evenings, garden receptions and estates you can take over for the weekend.'],['By the beach','greens.jpg','Lawns by the water, family-style dinners and a morning-after swim.']].map(([t,im,d])=>`<div class="offer" style="padding:0"><div class="ph" style="aspect-ratio:16/9"><img src="img/${im}" alt=""></div><div style="padding:16px"><h3>${t}</h3><p class="note" style="font-size:15px;margin-top:6px">${d}</p></div></div>`).join('')}</div></div>
 <div class="wrap sec"><div class="box" style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:18px;align-items:center"><div><div class="kick">Then the honeymoon</div><h2 style="font-size:32px;color:var(--g)">A north-coast honeymoon, five slow days</h2></div><button class="btn" data-go="itin-honeymoon">See the itinerary</button></div>
 <div class="give"><span class="badge">Sponsored</span><p style="font-size:15px">Sponsored guides are always labelled. A sponsor funds the guide; listings inside it are free basic listings unless they carry their own featured mark.</p><span></span></div></div>`;

V.events=()=>`<div class="phead"><div class="wrap"><div class="kick" style="color:var(--gold)">Culture and events</div><h1>Food, music and the people behind them</h1><p>Illustrative events to show how the platform could carry a year-round calendar. Nothing here is scheduled.</p></div></div>
 <div class="wrap"><div class="tt"><div class="ph"><img src="img/food.jpg" alt=""><span class="tag">Concept image</span></div><div class="t"><span class="badge">Proposed · not scheduled</span><h2>Table &amp; Territory</h2><p style="color:#d9e1d6">A proposed international celebration of Jamaican food, hospitality and culture: chefs, hoteliers and JHTA members together in a major source market.</p><button class="btn gold" data-reg="event" style="width:max-content">${S.leads.some(x=>x.type==='event')?'Interest registered (demo) ✓':'Register interest'}</button><p class="note" style="color:var(--lime)">Registering interest is simulated in this prototype.</p></div></div>
 <div class="ev">${D.events.filter(e=>!e.flag).map(e=>`<div class="evc"><span class="badge free">${e.k} · not scheduled</span><h3>${esc(e.t)}</h3><p class="note" style="font-size:15px">${esc(e.d)}</p></div>`).join('')}
  <div class="evc" style="background:var(--sand);border-color:#e3cf9d"><span class="badge">Sponsored series · example</span><h3>The Rum &amp; Kitchen Series</h3><p class="note" style="font-size:15px">Presented by Copper Cane Rum, a fictional advertiser: how a beverage brand could present a food and drink series with member kitchens.</p></div></div>
 ${slot('events-billboard','bb','bev')}
 <div class="sec"><div class="sh"><div><h2>Music and culture to visit</h2></div></div><div class="grid">${D.listings.filter(l=>l.cat==='culture'||l.id==='rum-room').map(l=>card(l)).join('')}</div></div></div>`;

V.day=()=>{const p=D.ports.find(x=>x.id===S.port);const near=D.listings.filter(l=>l.port===p.id||(p.id==='mobay'&&l.region==='mobay')||(p.id==='ochi'&&l.region==='ochi')||(p.id==='falmouth'&&l.region==='falmouth'));
 const eat=near.filter(l=>l.cat==='eat'),shop=near.filter(l=>l.cat==='shop'),see=near.filter(l=>!['eat','shop'].includes(l.cat));
 return `<div class="phead"><div class="wrap"><div class="kick" style="color:var(--gold)">Arriving by ship?</div><h1>Your day in Jamaica</h1><p>Short plans near your port, from members who'll get you back on board in time.</p>
 <div class="ports">${D.ports.map(x=>`<button class="chip" data-port="${x.id}" aria-pressed="${x.id===S.port}">${esc(x.name)}</button>`).join('')}</div></div></div>
 <div class="wrap">${slot('dayvisit-banner','lb','rest')}</div>
 <div class="wrap sec"><div class="sh"><div><h2>Short plans from ${esc(p.name)}</h2><p>Always leave time to get back. Check your ship's all-aboard time.</p></div></div>
  <div class="plans">${p.plans.map(([t,ids])=>`<div class="planc"><h3>${esc(t)}</h3><ol>${ids.map(id=>`<li><button data-go="member-${id}">${esc(L(id).name)}</button> <span class="note">${esc(L(id).line)}</span></li>`).join('')}</ol><button class="btn sm ghost" data-saveall="port-${p.id}-${p.plans.indexOf(p.plans.find(z=>z[0]===t))}" style="margin-top:10px">Save this plan</button></div>`).join('')}</div>
  <div class="offers" style="margin-top:24px">${D.offers.filter(o=>near.some(n=>n.id===o.m)).concat([{id:'day',t:'Show this page for a welcome drink',m:near[0]?.id||'rum-room',d:'Day-visitor offer, sample'}]).slice(0,3).map(o=>offerCard(o)).join('')}</div>
  ${[['Things to see and do',see],['Where to eat',eat],['Shopping and makers',shop]].filter(x=>x[1].length).map(([t,list])=>`<div class="sec" style="padding-top:36px"><div class="sh"><div><h2 style="font-size:30px">${t}</h2></div></div><div class="grid">${list.map(l=>card(l)).join('')}</div></div>`).join('')}
  <p class="note" style="margin-top:20px">Fictional businesses. In production, eligible on-island mobile campaigns and port partners could bring day visitors here.</p></div>`};

const CHECK=[['pickup','Airport pickup','transport'],['stay','Where you stay','stay'],['car','Car or driver','transport'],['eat','Restaurants','eat'],['beach','Beach time','beach'],['tour','Excursions','tour'],['wellness','Spa and wellness','wellness'],['culture','Culture','culture'],['nightlife','Nightlife','nightlife'],['return','Return transfer','transport']];
const checkDone=k=>{const all=S.plan.d.flat();if(k==='stay')return !!S.plan.stay;if(['pickup','car','return'].includes(k))return all.some(x=>x.kind===k);return all.some(x=>L(x.id)?.cat===k)};
const dayLabel=i=>{if(!S.q.arr)return `Day ${i+1}`;const d=new Date(S.q.arr+'T12:00');d.setDate(d.getDate()+i);return `Day ${i+1} · ${d.toLocaleDateString('en-US',{weekday:'short',day:'numeric',month:'short'})}`};
const KINDN={pickup:'Airport pickup',car:'Car hire',return:'Return transfer'};
const estPanel=()=>{const n=Math.max(S.plan.d.length-1,1),pp=party(),st=S.plan.stay&&L(S.plan.stay);const rows=[];if(st){const rm=st.cat==='villa'?1:S.q.rooms;rows.push([`${st.name} · ${n} night${n>1?'s':''} × ${st.cat==='villa'?'whole villa':rm+' room'+(rm>1?'s':'')}`,st.p*n*rm])}
 S.plan.d.flat().forEach(x=>{const l=L(x.id);if(!l.p)return;let c;if(l.cat==='transport')c=x.kind==='car'?l.p*S.plan.d.length:l.p;else c=l.p*pp;rows.push([`${x.kind?KINDN[x.kind]+' · ':''}${l.name}${l.cat==='transport'?'':` × ${pp}`}`,c])});
 const tot=rows.reduce((a,r)=>a+r[1],0);const cap=S.q.tb!=='any'?TBMAX[S.q.tb]:0;
 return `<div class="panel estp" style="margin-top:18px"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:end"><h2>Trip estimate</h2><span class="note">Illustrative prices · flights not included · confirm with each business</span></div>
  ${rows.length?`<table><tbody>${rows.map(r=>`<tr><td>${esc(r[0])}</td><td class="n">US$${r[1].toLocaleString('en-US')}</td></tr>`).join('')}<tr><td><b>Estimated total for ${pp} traveler${pp>1?'s':''}</b></td><td class="n"><b>US$${tot.toLocaleString('en-US')}</b></td></tr></tbody></table>
  ${cap&&cap<Infinity?`<div class="meter" style="margin-top:12px"><i style="width:${Math.min(100,tot/cap*100)}%;background:${tot>cap?'#b5643c':'var(--gold)'}"></i></div><p class="note">${tot<=cap?`US$${(cap-tot).toLocaleString('en-US')} left in your total budget of ${esc(TB.find(t=>t[0]===S.q.tb)[1])}`:`About US$${(tot-cap).toLocaleString('en-US')} over your total budget`}</p>`:`<p class="note" style="margin-top:8px">Set a total trip budget in your search to track it here.</p>`}`:'<p class="note" style="font-size:15px">Add a stay and activities to see an estimate.</p>'}</div>`};
const myTabs=[['plan','Trip planner'],['saved','Saved'],['offers','Offers'],['enq','Enquiries'],['prof','Profile and privacy']];
V.my=()=>{const t=S.tab;const done=CHECK.filter(c=>checkDone(c[0])).length;
 let body='';
 if(t==='plan'){const st=S.plan.stay&&L(S.plan.stay);
  body=`<div class="planhead"><input type="text" id="tripName" value="${esc(S.trip)}" aria-label="Trip name" class="tname">
   <div class="pmeta"><label>Arrive<input type="date" id="pArr" value="${esc(S.q.arr)}"></label><label>Depart<input type="date" id="pDep" value="${esc(S.q.dep)}"></label><span class="stepper"><button data-days="-1" aria-label="Fewer days">−</button><b>${S.plan.d.length} days</b><button data-days="1" aria-label="More days">+</button></span><span class="note">${esc(`${S.q.ad} adult${S.q.ad>1?'s':''}${S.q.ch?`, ${S.q.ch} child${S.q.ch>1?'ren':''}`:''}`)}</span></div></div>
  <div class="cbanner"><div><b>Help me plan my Jamaica trip</b><span style="color:#cfd8cc;font-size:15px">Share your dates, budget and what you love. We introduce you to the members you choose: stays, drivers, guides and tables.</span></div><button class="btn gold" data-lead="concierge">Start a planning request</button></div>
  ${S.plan.d.every(d=>!d.length)&&!st?`<div class="panel"><h2>Start your trip</h2><p class="note" style="font-size:15px;margin-bottom:12px">Pick a curated trip to start from, or build from scratch with the checklist below.</p><button class="flag" data-tpl="five"><div class="ph"><img src="img/coast-tall.jpg" alt=""></div><span><em class="badge">Complete demonstration</em><b>Five days in Jamaica, every detail planned</b><i>Airport pickup to return transfer: a stay, a car, tables, beaches, an excursion, a spa morning and a night out</i></span></button><div class="tpls">${D.itins.filter(i=>!['honeymoon','five'].includes(i.id)).map(i=>`<button data-tpl="${i.id}"><div class="ph"><img src="img/${i.img}" alt=""></div><span><b>${esc(i.t)}</b><i>${esc(i.d)}</i></span></button>`).join('')}</div></div>`:''}
  <div class="panel"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:end"><h2>Your trip checklist</h2><span class="note">${done} of ${CHECK.length} covered</span></div><div class="meter"><i style="width:${done/CHECK.length*100}%"></i></div>
   <div class="checks">${CHECK.map(([k,n])=>`<div class="chk${checkDone(k)?' ok':''}"><span>${checkDone(k)?'✓':'○'}</span><b>${n}</b>${checkDone(k)?'':`<button class="lnk" data-need="${k}">Add</button>`}</div>`).join('')}</div></div>
  <div class="panel staycard"><div><div class="kick">Where you're staying</div>${st?`<b class="sn">${esc(st.name)}</b><span class="note">${esc(st.area)} · ${price(st).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()}</span>`:'<p class="note" style="font-size:15px">No stay chosen yet.</p>'}</div>
   <div style="display:flex;gap:8px;flex-wrap:wrap">${st?`<button class="btn sm ghost" data-go="member-${st.id}">View</button><button class="btn sm ghost" data-unstay>Remove</button>`:''}<button class="btn sm" data-need="stay">${st?'Change':'Find a stay'}</button></div></div>
  <div class="pdays">${S.plan.d.map((day,i)=>`<div class="pday"><h3>${dayLabel(i)}</h3><ul>${day.map((x,j)=>{const l=L(x.id);return `<li><div><b>${esc(KINDN[x.kind]||l.name)}</b><span class="note">${x.kind?esc(l.name):esc(C(l.cat).name)}</span></div><span class="pctl"><button data-mv="${i}:${j}:-1" aria-label="Move up" ${j===0?'disabled':''}>↑</button><button data-mv="${i}:${j}:1" aria-label="Move down" ${j===day.length-1?'disabled':''}>↓</button><select data-mvday="${i}:${j}" aria-label="Move to day">${S.plan.d.map((_,k)=>`<option value="${k}"${k===i?' selected':''}>Day ${k+1}</option>`).join('')}</select><button data-rm="${i}:${j}" aria-label="Remove">×</button></span></li>`}).join('')}</ul>
   <div class="padd">${S.saved.filter(id=>!inTrip(id)&&!STAYS.includes(L(id).cat)).length?`<select data-addday="${i}" aria-label="Add a saved place to day ${i+1}"><option value="">+ Add a saved place</option>${S.saved.filter(id=>!inTrip(id)&&!STAYS.includes(L(id).cat)).map(id=>`<option value="${id}">${esc(L(id).name)}</option>`).join('')}</select>`:''}<button class="lnk" data-findday="${i}">Find something</button></div></div>`).join('')}</div>
  ${estPanel()}
  <div class="pact"><button class="btn" data-savetrip>${S.trips.some(x=>x.name===S.trip)?'Update saved trip':'Save this trip'}</button><button class="btn ghost" data-reg="emailtrip">Email me this itinerary</button><button class="btn ghost" data-lead="concierge">Help me plan my Jamaica</button><button class="btn ghost" data-cleartrip>Start over</button></div>
  ${S.trips.length?`<div class="panel" style="margin-top:18px"><h2>Saved trips</h2>${S.trips.map((x,i)=>`<div class="lead" style="display:flex;justify-content:space-between;gap:10px;align-items:center"><span><b>${esc(x.name)}</b> · ${x.plan.d.length} days · ${x.n} items</span><button class="btn sm ghost" data-loadtrip="${i}">Open</button></div>`).join('')}</div>`:''}`}
 if(t==='saved')body=`<div class="panel"><h2>Saved (${S.saved.length})</h2>${S.saved.length?`<div class="rgrid">${S.saved.map(id=>rcard(L(id))).join('')}</div>`:`<p class="note" style="font-size:15px">Nothing saved yet. Tap the heart on any place. <button class="lnk" data-go="find" style="padding:0;min-height:0">Start exploring</button></p>`}</div>`;
 if(t==='offers')body=`<div class="panel"><h2>Offers for you</h2><div class="offers" style="grid-template-columns:repeat(auto-fill,minmax(240px,1fr))">${myOffers().map(o=>offerCard(o)).join('')}</div></div>`;
 if(t==='enq')body=`<div class="panel"><h2>Your enquiries</h2>${S.leads.length?S.leads.map(x=>`<div class="lead"><b>${esc(LEADNAME[x.type]||'Enquiry')}</b> to ${esc(x.to.map(id=>L(id)?.name||'Our Jamaica events team').join(', '))} <span class="note">· sent just now (simulated). They reply to you directly.</span></div>`).join(''):'<p class="note" style="font-size:15px">When you enquire with members, it appears here.</p>'}<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px"><button class="btn sm" data-lead="concierge">Help me plan my Jamaica</button><button class="btn sm ghost" data-lead="transport">Book a transfer</button><button class="btn sm ghost" data-lead="tour">Ask about an excursion</button></div></div>`;
 if(t==='prof')body=profTab();
 return `<div class="myhead"><div class="wrap" style="display:flex;justify-content:space-between;gap:20px;align-items:end;flex-wrap:wrap"><div><div class="kick" style="color:var(--gold)">${S.user?'Signed in as '+esc(S.user.email)+' (demo)':'Free · no account needed to plan'}</div><h1>My Jamaica</h1></div>${S.user?'':'<button class="btn gold" data-reg="join">Create My Jamaica, free</button>'}</div>
  <div class="wrap"><div class="mytabs" role="tablist">${myTabs.map(([k,n])=>`<button role="tab" data-tab="${k}" aria-selected="${t===k}">${n}${k==='saved'?` (${S.saved.length})`:''}</button>`).join('')}</div></div></div>
 <div class="wrap" style="padding-top:24px">${body}</div>`;
};
const PARTY=['Couple','Family with children','Friends','Solo','Group or retreat'];
const DUR=['A weekend','4–6 nights','A week','Two weeks or more'];
const FOODP=['Local cookshops','Fine dining','Seafood','Vegetarian-friendly','Rum and cocktails'];
const ACTP=['Beaches','Rivers and waterfalls','Hiking','Music and nightlife','Spa','Culture and history','Golf'];
const profTab=()=>{const pr=S.prof;const fields=[['email',!!S.user],['market',pr.market],['month',pr.month],['dur',pr.dur],['budget',pr.budget],['accom',pr.accom],['regions',pr.regions.length],['party',pr.party],['food',pr.food.length],['acts',pr.acts.length]];const pct=Math.round(fields.filter(f=>f[1]).length/fields.length*100);
 const multi=(k,list)=>`<div class="chips">${list.map(v=>`<button class="chip" data-pm="${k}" data-v="${esc(v)}" aria-pressed="${pr[k].includes(v)}">${esc(v)}</button>`).join('')}</div>`;
 const sel=(k,list,lab)=>`<div class="f"><label for="pf_${k}">${lab}</label><select id="pf_${k}" data-prof="${k}"><option value="">Choose…</option>${list.map(v=>`<option${pr[k]===v?' selected':''}>${esc(v)}</option>`).join('')}</select></div>`;
 const I=S.intent;
 return `<div class="mygrid" style="padding-top:0"><div>
  <div class="panel"><h2>Your travel profile</h2><div class="meter"><i style="width:${pct}%"></i></div><p class="note">${pct}% complete · every field is optional, and you can change or clear it any time</p>
   <div class="row2" style="margin-top:10px">${sel('market',MARKETS,'Travelling from')}${sel('month',MONTHS,'Travel month')}${sel('dur',DUR,'Trip length')}${sel('budget',BUD.slice(1).map(b=>b[1]),'Budget per night')}${sel('accom',ACCOM,'Places to stay')}${sel('party',PARTY,'Who\'s travelling')}</div>
   <h3 class="ph3">Regions</h3>${profField('regions')}
   <h3 class="ph3">Interests</h3>${profField('int')}
   <h3 class="ph3">Food and drink</h3>${multi('food',FOODP)}
   <h3 class="ph3">Activities</h3>${multi('acts',ACTP)}</div>
  <div class="panel"><h2>What Our Jamaica has learned</h2>${S.consent==='all'?`<p class="note" style="font-size:15px">From your browsing in this demo, with personalisation turned on.</p>
   <div class="lead"><b>Searches:</b> ${I.searches.length?esc(I.searches.slice(-3).join(' · ')):'none yet'}</div><div class="lead"><b>Places considered:</b> ${I.viewed.length?esc([...new Set(I.viewed)].slice(-5).map(id=>L(id).name).join(', ')):'none yet'}</div><div class="lead"><b>Saved:</b> ${S.saved.length} places · <b>Trips:</b> ${S.trips.length} · <b>Visits:</b> ${I.visits}</div>
   <button class="btn sm ghost" data-forget style="margin-top:10px">Clear my browsing history</button>`:`<p class="note" style="font-size:15px">Personalisation is off, so we don't remember your searches or the places you look at. Turn it on below to get recommendations that fit.</p>`}</div>
 </div><div>
  <div class="panel"><h2>Your permissions</h2><p class="note">Each one is separate. Change them any time.</p>
   <div class="tog"><span>Personalisation and analytics<small>Remember searches and places viewed to tailor recommendations</small></span><button role="switch" data-consent aria-checked="${S.consent==='all'}" aria-label="Personalisation and analytics"></button></div>
   ${comms()}
   <div class="tog"><span>Member enquiries<small>Asked separately each time you contact a member. Only the members you choose get your details.</small></span><span class="badge free" style="flex:none">Per enquiry</span></div>
   <p class="note" style="margin-top:10px">Advertisers never receive your personal details.</p>
   <details style="margin-top:10px"><summary class="lnk" style="cursor:pointer">See a sample newsletter</summary><div style="margin-top:10px">${newsletter()}</div></details></div>
  <div class="panel" style="background:var(--sage)"><h2>Try a traveler</h2><p class="note" style="font-size:15px">For the demo: load a fictional profile and watch the site change.</p><div style="display:grid;gap:8px;margin-top:10px"><button class="btn sm" data-persona="wed">Planning a wedding</button><button class="btn sm ghost" data-persona="food">Food and music weekend</button><button class="btn sm ghost" data-persona="family">Family beach week</button></div></div>
 </div></div>`};
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December','Not sure yet'];
const MARKETS=['United States','Canada','United Kingdom','Jamaica (living here)','Caribbean','Europe','Elsewhere'];
const ACCOM=['Big resorts','Small hotels and guesthouses','Villas','A mix'];
const profField=k=>k==='int'?`<div class="chips">${D.interests.map(i=>`<button class="chip" data-like="${esc(i)}" aria-pressed="${S.prof.int.includes(i)}">${esc(i)}</button>`).join('')}</div>`
 :k==='regions'?`<div class="chips">${D.regions.map(r=>`<button class="chip" data-preg="${r.id}" aria-pressed="${S.prof.regions.includes(r.id)}">${esc(r.name)}</button>`).join('')}</div>`
 :`<select id="p${k}" data-prof="${k}"><option value="">Choose…</option>${(k==='month'?MONTHS:k==='market'?MARKETS:ACCOM).map(v=>`<option${S.prof[k]===v?' selected':''}>${esc(v)}</option>`).join('')}</select>`;
const comms=()=>[['news','Travel inspiration','A monthly letter with stories and new places'],['offers','Member offers','Offers from Our Jamaica members that match your trip'],['sponsor','Partner offers','Occasional offers from Our Jamaica sponsors, sent by us']].map(([k,t,d])=>`<div class="tog"><span>${t}<small>${d}</small></span><button role="switch" data-comm="${k}" aria-checked="${S.comms[k]}" aria-label="${t}"></button></div>`).join('')+`<div class="tog"><span>Unsubscribe from everything<small>Stops all marketing. Your saves stay.</small></span><button class="btn sm ghost" data-unsub style="flex:none">Unsubscribe</button></div>`;

V.privacy=()=>`<div class="phead"><div class="wrap"><div class="kick" style="color:var(--gold)">Privacy and preferences</div><h1>Your choices, in plain words</h1><p>How a production version would handle permissions. This prototype stores nothing and sends nothing.</p></div></div>
 <div class="wrap sec" style="max-width:900px">
  <div class="tiers" style="grid-template-columns:repeat(2,minmax(0,1fr))">
   <div class="tier"><h3>Marketing from Our Jamaica</h3><p>Only if you opt in, by type. Change it any time, or unsubscribe from everything with one tap.</p></div>
   <div class="tier"><h3>Enquiries to members</h3><p>Separate permission. When you enquire, your details go only to the members you choose, so they can reply.</p></div>
   <div class="tier"><h3>Advertisers</h3><p>Never receive your personal details. Sponsors may fund offers that Our Jamaica sends to people who opted in.</p></div>
   <div class="tier"><h3>Members' guests</h3><p>No guest lists are shared between members. Members see their own results; JHTA sees overall trends.</p></div>
  </div>
  <div class="panel" style="margin-top:24px"><h2>Your preferences</h2>${comms()}</div>
  <p class="note">Production data ownership, access, retention and activation rights would be agreed separately with JHTA.</p></div>`;

V.members=()=>`<div class="phead"><div class="wrap"><div class="kick" style="color:var(--gold)">For JHTA members</div><h1>Get found by more travelers</h1><p>A free listing that links straight to you, with optional ways to stand out. Paradis Media Group and Waverly One run the platform and support you; JHTA doesn't take on the work.</p><div style="display:flex;gap:10px;margin-top:18px;flex-wrap:wrap"><button class="btn gold" data-claim>Claim your free listing (demo)</button><button class="btn line" data-go="report">See a sample member report</button><button class="btn line" data-go="advertise">Advertising options</button></div></div></div>
 <div class="wrap sec"><div class="sh"><div><h2>Ways to take part</h2></div></div><div class="tiers">
  <div class="tier"><span class="badge free">Free</span><h3>Basic listing</h3><p>For eligible members. Your description, photos, visitor information and a direct link to book or enquire.</p><ul><li>No commission on bookings you handle</li><li>Enquiries come straight to you</li><li>Monthly results for your listing</li></ul></div>
  <div class="tier"><span class="badge">Complimentary</span><h3>Member promotion</h3><p>JHTA nominates members for complimentary promotion, once agreed sponsorship revenue is collected and delivery is funded.</p></div>
  <div class="tier"><span class="badge paid">Optional, paid</span><h3>Stand out</h3><p>Buy only what you need, quoted in writing:</p><ul><li>Featured listings and guide features</li><li>Sponsored stories and video</li><li>Digital advertising and co-op campaigns</li><li>Offers to opted-in travelers</li></ul></div>
 </div></div>
 <div class="wrap sec" id="onboard"><div class="sh"><div><h2>List your business in four steps</h2><p>Members add and update their own details; our team checks and helps. JHTA doesn't administer it.</p></div></div>${onb()}</div>
 <div class="wrap sec"><div class="sh"><div><h2>Enquiries, straight to you</h2><p>Travelers who ask you something directly. Fictional examples.</p></div><button class="btn" data-go="portal">Open the member portal (demo)</button></div>
  <div class="box"><table class="stack"><thead><tr><th>Type</th><th>From</th><th>Details</th><th>Came via</th></tr></thead><tbody>
  ${[['Wedding','Couple, Toronto','90 guests, spring, ceremony and reception','Weddings guide'],['Hotel stay','Family of four, New Jersey','Five nights, summer','South Coast story'],['Group dinner','Retreat group of 14','One evening, private yard','My Jamaica itinerary'],['Corporate retreat','Company, London','30 people, three nights','Group travel page']].map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
  <div class="tiers" style="margin-top:18px"><div class="tier"><h3>Insights</h3><p>Visits, listing views, clicks to your site and enquiries, every month. Clicks aren't bookings.</p><button class="lnk" data-go="report" style="text-align:left">Sample report →</button></div><div class="tier"><h3>Your past guests</h3><p>Invite guests who opted in back with an offer. Your list stays yours and is never shared with other members.</p></div><div class="tier"><h3>JHTA's role</h3><p>Opens doors and encourages members to join. No staff to provide, no sales quota.</p></div></div></div>`;

V.report=()=>{const m=L(S.member)||L('coral-finch');const mine=S.clicks.filter(c=>c.id===m.id);const ml=S.leads.filter(x=>x.to.includes(m.id));
 return `<div class="wrap sec"><div class="kick">Sample member report · ${esc(m.name)} · last 30 days</div><h1 style="font-size:clamp(34px,4.4vw,52px);color:var(--g)">What ${esc(m.name)} sees</h1><p class="note" style="font-size:15px;margin-top:8px">Fictional numbers to show the format. Not a forecast; no results are promised.</p>
 ${mine.length||ml.length?`<div class="give" style="margin-top:18px"><span class="badge">Just now</span><p style="font-size:15px">From this demo: ${mine.length?`${mine.length} click${mine.length>1?'s':''} to ${esc(m.name)}'s site, arriving via <b>${esc({qr:'the magazine QR code',social:'a social post',ad:'a digital ad',site:'the Our Jamaica site'}[mine.at(-1).src])}</b>`:''}${mine.length&&ml.length?' and ':''}${ml.length?`${ml.length} direct enquir${ml.length>1?'ies':'y'}`:''}. Counted below.</p><span></span></div>`:''}
 <div class="kpis" style="margin-top:20px"><div class="kpi"><b>1,840</b><span>Guide visits</span></div><div class="kpi"><b>412</b><span>Listing views</span></div><div class="kpi" style="background:var(--g)"><b style="color:var(--cream)">${57+mine.length}</b><span style="color:#cfd8cc">Clicks to their own site. Referrals, not bookings.</span></div><div class="kpi"><b>${9+ml.length}</b><span>Direct enquiries</span></div></div>
 <div class="dgrid"><div class="box"><h3>Where visits came from</h3>${[['Magazine QR',38],['Social posts',27],['Digital ads',21],['Search and direct',14]].map(([k,v])=>`<div class="bar"><span>${k}</span><i style="width:${v*2.4}%"></i><span>${v}%</span></div>`).join('')}<p class="note" style="margin-top:10px">Bookings happen on the member's site, so they show here only if the member tracks and shares them.</p></div>
 <div class="box"><h3>What it suggests for next time</h3><ul style="padding-left:18px;margin:0;display:grid;gap:10px"><li>Readers who scanned the QR viewed the most listings per visit. Keep ${esc(m.name)} on the South Coast map in the next edition.</li><li>Weekend-break interest built through the week. Post the next South Coast story earlier in the week.</li><li>People who saved this listing also saved walks and food. A food-led South Coast story is a natural follow-up.</li></ul></div></div>
 <div class="box" style="margin-top:18px;background:var(--sage);border-color:var(--sage)"><h3>Example: inviting past guests back</h3><p>${esc(m.name)} could promote a return-stay offer to its own past guests who opted in to hear from it. No guest lists are shared between members or with advertisers, and no match rate, audience size or result is promised.</p></div>
 <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:24px"><button class="btn" data-go="find">Back to the marketplace</button><button class="btn ghost" data-go="members">For JHTA members</button></div></div>`};


const newsletter=()=>`<div class="nl" data-inv><i class="invtag">Newsletter · sponsor slot and member offers</i><div class="nh">Our Jamaica <span style="font-family:var(--sans);font-size:12px;color:var(--gold);margin-left:6px">The monthly letter</span></div><div class="nb">
 <div class="ph" style="height:150px"><img src="img/coast-wide.jpg" alt=""></div><div><b style="font-family:var(--serif);font-weight:400;font-size:21px;color:var(--g)">A weekend on the South Coast</b><p class="note" style="font-size:14px;margin-top:4px">Three days in Treasure Beach, and the people who host them.</p></div>
 <div class="spon"><div style="font-size:11px;font-weight:700;color:#8a6d22">Sponsored · Bluewing Air, fictional advertiser</div><div style="display:grid;grid-template-columns:90px 1fr;gap:10px;margin-top:6px;align-items:center"><div class="ph" style="height:60px"><img src="img/coast-sm.jpg" alt=""></div><div><b style="font-family:var(--serif);font-weight:400;font-size:17px">Jamaica is closer than you think.</b><br><span class="note">Daily flights to Montego Bay and Kingston</span></div></div></div>
 <div><b style="font-size:14px;color:var(--g2)">Member offers this month</b><div class="lead">Third night, picnic breakfast · Coral Finch Guesthouse</div><div class="lead">Group raft, one guest free · Riverlight Rafting</div></div>
 <p class="note" style="font-size:11px">You're getting this because you opted in to travel inspiration. Manage preferences or unsubscribe any time.</p></div></div>`;
V.advertise=()=>`<div class="phead"><div class="wrap"><div class="kick" style="color:var(--gold)">Advertise and partner</div><h1>Reach travelers while they plan Jamaica</h1><p>Our Jamaica brings together a print edition, a year-round marketplace and a growing audience that chose to hear from us. Brands and JHTA members can take part at every level, from a free listing to a founding partnership.</p>
 <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px"><button class="btn gold" data-partner>Talk to the partnerships team (demo)</button><button class="btn line" data-invtoggle>${S.inv?'Hide':'Show'} ad inventory on the site</button></div></div></div>
 <div class="wrap sec"><div class="big3"><div><b>24,850</b><span class="note" style="font-size:15px">Registered community members</span></div><div><b>18,420</b><span class="note" style="font-size:15px">Permissioned email subscribers</span></div><div><b>8,460</b><span class="note" style="font-size:15px">Referrals to member businesses</span></div></div><p class="note" style="margin-top:8px">Illustrative figures from the fictional demonstration dashboard, not actual performance or forecasts.</p></div>
 <div class="wrap sec"><div class="sh"><div><h2>Who partners with Our Jamaica</h2><p>Brands that want to reach people planning a trip, on the island, or coming back.</p></div></div>
  <div class="who">${[['Airlines','Fly them here, from the first idea'],['Banks and card issuers','Travel cards, currency and offers'],['Beverage brands','Category takeovers and events'],['Hotels and resorts','Featured listings and display'],['Telecoms','Roaming and arrival offers'],['Car rental','Getting around the island'],['Wedding suppliers','The weddings guide and leads'],['Attractions','Itineraries and day visits'],['Local businesses','Featured listings and offers'],['International brands','Reaching travelers to Jamaica']].map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('')}</div></div>
 <div class="wrap sec"><div class="sh"><div><h2>Ways to take part</h2><p>Standard inventory for reach, and premium sponsorships built around content.</p></div></div>
  <div class="tiers">${[['Display advertising','Standard sizes in responsive placements across guides, listings and stories: 970×250, 728×90, 300×250, 300×600, and 320×100 on mobile.','Display'],['Featured listings','Members appear first in their region and category, always marked as featured.','Featured'],['Sponsored guides and itineraries','A brand presents a guide or itinerary, such as weddings or a Negril long weekend. The choices stay editorial.','Sponsored'],['Category takeovers','Own a category, such as Eat and drink, with a branded header and display across it.','Takeover'],['Digital magazine sponsorship','Present the digital edition, with placement on its cover and spreads.','Magazine'],['Newsletter placements','A labelled slot in the monthly letter to opted-in subscribers.','Email'],['Sponsored content and video','Stories and short films made by our team, clearly labelled.','Content'],['Affiliate offers and experiences','Relevant offers and bookable experiences, matched to travelers\' interests.','Offers'],['Audience campaigns','Cross-screen campaigns to opted-in audience groups. Sponsors never receive personal details.','Audience']].map(([t,d,b])=>`<div class="tier"><span class="badge free">${b}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div>
 <div class="wrap sec"><div class="sh"><div><h2>Sample advertisements</h2><p>Six illustrative ads, in the sizes the site carries. Every advertiser here is fictional, and no sponsorship is confirmed.</p></div></div>
  <div class="gal"><figure>${ad('hotel','mpu')}<figcaption>Boutique hotel · 300×250</figcaption></figure><figure>${ad('rest','mpu')}<figcaption>Local restaurant · 300×250</figcaption></figure><figure>${ad('exp','mpu')}<figcaption>Tourism experience · 300×250</figcaption></figure></div>
  <figure style="margin:28px 0 0">${ad('air','bb')}<figcaption class="note" style="text-align:center;margin-top:6px">Airline partner · 970×250 billboard, 320×100 on mobile</figcaption></figure>
  <figure style="margin:28px 0 0">${ad('fin','lb')}<figcaption class="note" style="text-align:center;margin-top:6px">Financial services partner · 728×90 leaderboard</figcaption></figure>
  <div class="gal" style="margin-top:28px"><figure>${ad('bev','hp')}<figcaption>Beverage sponsor · 300×600 half page</figcaption></figure><figure><div style="padding-top:6px">${newsletter()}</div><figcaption>Newsletter with a sponsor slot</figcaption></figure><figure><div class="box"><span class="badge">Category takeover</span><p style="margin:10px 0">${'Eat and drink, presented by Copper Cane Rum: a branded header on the category, display across it and a sponsored series.'}</p><button class="btn sm" data-cat="eat">See it live</button></div><div class="box" style="margin-top:12px"><span class="badge">Digital magazine sponsor</span><p style="margin:10px 0">The digital edition, presented by Harbour &amp; Hill Bank.</p><button class="btn sm" data-go="magazine">See it live</button></div></figure></div></div>
 <div class="wrap sec"><div class="sh"><div><h2>From the magazine to a member's front door</h2><p>How one hotel takes part across the platform. Lantern Cove Lodge is a fictional member.</p></div></div>
  <div class="plans" style="grid-template-columns:repeat(5,minmax(0,1fr))">${[['In print','A full page in the annual edition, with a QR code','magazine',1],['On the website','Display ads on beach and wedding pages','find'],['In an itinerary','Day one of the Negril long weekend','itin-negril-long'],['On its listing','A featured listing that sends travelers to its own site','member-lantern-cove'],['In an audience campaign','Video and mobile to opted-in beach and honeymoon travelers',V.board?'board':'portal']].map(([t,d,g,pg])=>`<div class="planc"><h3>${t}</h3><p class="note" style="font-size:15px">${d}</p><button class="lnk" data-go="${g}"${pg?' data-page3':''} style="text-align:left">See it →</button></div>`).join('')}</div>
  <style>@media(max-width:1000px){.plans[style*="repeat(5"]{grid-template-columns:1fr 1fr!important}}@media(max-width:520px){.plans[style*="repeat(5"]{grid-template-columns:1fr!important}}</style></div>
 <div class="wrap sec"><div class="sh"><div><h2>Every level of spend</h2><p>From a free listing to a founding partnership. Prices quoted in writing.</p></div></div>
  <div class="levels">
   <div><small>Free</small><b>Member listing</b><ul><li>Basic listing with a direct link</li><li>Enquiries straight to you</li><li>Monthly results</li></ul></div>
   <div><small>Complimentary</small><b>Member package</b><ul><li>Nominated by JHTA</li><li>Filled with available site inventory to reach more travelers</li><li>Released once agreed sponsorship revenue is collected</li></ul></div>
   <div><small>Member, paid</small><b>Spotlight</b><ul><li>Featured listing</li><li>Display ads on relevant guides</li><li>An offer to opted-in travelers</li></ul></div>
   <div><small>Brand</small><b>Campaign partner</b><ul><li>Display across the site</li><li>Newsletter placements</li><li>Sponsored content or video</li></ul></div>
   <div><small>Brand</small><b>Category or founding partner</b><ul><li>Category takeover or sponsored guide</li><li>Digital magazine sponsorship</li><li>Audience campaigns and events</li></ul></div>
  </div></div>
 <div class="wrap sec"><div class="give" style="background:var(--sage);border-color:var(--sage);margin-top:0"><span class="badge dark">Built to grow</span><p style="font-size:15px">Every placement is a named slot in standard sizes, ready for direct sales, programmatic and private marketplace demand. Ads are always labelled, member pages never carry a competitor's ad, and advertisers never receive travelers' personal details. This prototype has no live ad technology or tracking.</p><button class="btn sm" data-invtoggle>${S.inv?'Hide':'Show'} inventory</button></div></div>`;

// ---------- member portal ----------
const FAKE_LEADS=[['Wedding enquiry','Couple, Toronto','May · 90 guests','Weddings guide','Replied'],['Hotel enquiry','Family of four, New Jersey','July · 5 nights','Search: Negril family','New'],['Concierge introduction','Couple, London','March · 7 nights','Help me plan my Jamaica','Replied'],['Group travel enquiry','Reunion group of 18','August · 4 nights','Group travel page','New'],['Hotel enquiry','Two friends, Miami','February · 3 nights','Magazine QR','Replied']];
const PORTAL_M=['lantern-cove','sandpiper','coral-finch','tidewater','island-drivers'];
V.portal=()=>{const m=L(S.portalM)||L('lantern-cove');const mine=S.leads.filter(x=>x.to.includes(m.id));const clicks=S.clicks.filter(c=>c.id===m.id).length;
 return `<div class="phead" style="background:#071d16"><div class="wrap"><div class="kick" style="color:var(--gold)">Member portal · demo</div><h1>Leads and results</h1><p>What a participating business sees when it signs in. Fictional data, plus anything you've done in this demo.</p>
  <label style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:14px;color:var(--cream)">Viewing as <select data-portal style="width:auto;max-width:100%">${PORTAL_M.map(id=>`<option value="${id}"${id===m.id?' selected':''}>${esc(L(id).name)}</option>`).join('')}</select></label></div></div>
 <div class="wrap sec"><div class="kpis"><div class="kpi"><b>${(1240+mine.length*3).toLocaleString('en-US')}</b><span>Profile views, 30 days</span></div><div class="kpi"><b>${186+(saved(m.id)?1:0)}</b><span>Saves to My Jamaica</span></div><div class="kpi" style="background:var(--g)"><b style="color:var(--cream)">${212+clicks}</b><span style="color:#cfd8cc">Referrals to your site</span></div><div class="kpi"><b>${FAKE_LEADS.length+mine.length}</b><span>Qualified enquiries</span></div></div>
  <p class="note" style="margin-top:8px">Fictional demonstration figures. Referrals are clicks to your own site, not bookings. In Phase One you pay no commission on bookings you take directly.</p>
  <div class="box" style="margin-top:18px"><h3>Enquiries</h3><table class="stack"><thead><tr><th>Type</th><th>Traveler</th><th>Plans</th><th>Came from</th><th>Status</th></tr></thead><tbody>
  ${mine.slice().reverse().map(x=>`<tr style="background:#fbf3df"><td>${esc(LEADNAME[x.type]||'Enquiry')}</td><td>${esc(x.data?.name||'Demo traveler')}</td><td>${esc([x.data?.date,x.data?.guests&&x.data.guests+' people'].filter(Boolean).join(' · ')||'See message')}</td><td>This demo</td><td><span class="badge">New</span></td></tr>`).join('')}
  ${FAKE_LEADS.map(r=>`<tr>${r.slice(0,4).map(c=>`<td>${esc(c)}</td>`).join('')}<td><span class="badge ${r[4]==='New'?'':'free'}">${r[4]}</span></td></tr>`).join('')}</tbody></table>
  <p class="note" style="margin-top:8px">Travelers chose to share these details with you. Reply from your own email; the booking is yours.</p></div>
  <div class="dgrid"><div class="box"><h3>Where your interest comes from</h3>${bars([['Search',34],['Magazine QR',22],['Curated trips',18],['Newsletter',14],['Ads and social',12]])}</div>
   <div class="box"><h3>Ideas for next month</h3><ul style="padding-left:18px;margin:0;display:grid;gap:8px"><li>Most of your views come from family searches for Negril. Lead your listing with family rooms.</li><li>Magazine readers convert best. Add a QR offer in the next edition.</li><li>Travelers who save you also save beach clubs. A beach-day package would fit.</li></ul></div></div>
  <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:20px"><button class="btn" data-go="members">Edit your listing</button><button class="btn ghost" data-go="advertise">Promotion options</button><button class="btn ghost" data-go="member-${m.id}">See your public profile</button></div></div>`};

// ---------- onboarding ----------
const ONB_AM=['Beachfront','Pool','Family-friendly','Adults only','Spa','Breakfast included','Kitchen','Wedding venue','Airport transfer','Wi-Fi','Wheelchair access','Parking'];
const onb=()=>{const o=S.onb,d=o.d;const st=o.step;const v=k=>esc(d[k]??'');
 const steps=['Your business','Services','Offers','Contact'];
 let b='';
 if(st===1)b=`<div class="row2"><div class="f"><label for="o_name">Business name</label><input type="text" id="o_name" data-o="name" value="${v('name')}"></div><div class="f"><label for="o_cat">Category</label><select id="o_cat" data-o="cat">${D.cats.map(c=>`<option value="${c.id}"${d.cat===c.id?' selected':''}>${esc(c.name)}</option>`).join('')}</select></div>
  <div class="f"><label for="o_reg">Region</label><select id="o_reg" data-o="region">${D.regions.map(r=>`<option value="${r.id}"${d.region===r.id?' selected':''}>${esc(r.name)}</option>`).join('')}</select></div><div class="f"><label for="o_town">Town or area</label><input type="text" id="o_town" data-o="town" value="${v('town')}"></div></div>
  <div class="f"><label for="o_web">Website</label><input type="text" id="o_web" data-o="web" value="${v('web')}" placeholder="yourbusiness.com"></div><div class="f"><label for="o_line">One line about you</label><input type="text" id="o_line" data-o="line" value="${v('line')}"></div>`;
 if(st===2)b=`<div class="f"><label for="o_svc">Services you offer</label><textarea id="o_svc" data-o="svc">${v('svc')}</textarea></div><h4 class="ph3">Amenities</h4><div class="chips">${ONB_AM.map(a=>`<button type="button" class="chip" data-oam="${esc(a)}" aria-pressed="${(d.am||[]).includes(a)}">${esc(a)}</button>`).join('')}</div>
  <div class="f" style="margin-top:12px"><label for="o_status">Operating status</label><select id="o_status" data-o="status">${['Open and welcoming visitors','Partly open','Reopening soon'].map(x=>`<option${d.status===x?' selected':''}>${x}</option>`).join('')}</select></div>`;
 if(st===3)b=`<div class="f"><label for="o_offer">A promotional offer <span class="note">(optional)</span></label><input type="text" id="o_offer" data-o="offer" value="${v('offer')}" placeholder="e.g. Fifth night free in June"></div>
  <h4 class="ph3">Interested in paid promotion? <span class="note">(optional, no obligation)</span></h4><div class="chips">${['Featured listing','Display advertising','Sponsored story or video','Newsletter','Magazine advertising','Events'].map(a=>`<button type="button" class="chip" data-oint="${esc(a)}" aria-pressed="${(d.ints||[]).includes(a)}">${esc(a)}</button>`).join('')}</div>
  <p class="note" style="margin-top:10px">Your basic listing is free either way. Paid options are quoted separately, in writing.</p>`;
 if(st===4)b=`<div class="privnote"><b>Private.</b> Everything on this step It's kept in the member record for the Our Jamaica team and is never shown on your public listing or shared with advertisers.</div><h4 class="ph3">Authorised contact</h4><div class="row2"><div class="f"><label for="o_cn">Name</label><input type="text" id="o_cn" data-o="cn" value="${v('cn')}"></div><div class="f"><label for="o_cr">Role</label><input type="text" id="o_cr" data-o="cr" value="${v('cr')}"></div><div class="f"><label for="o_ce">Email</label><input type="email" id="o_ce" data-o="ce" value="${v('ce')}"></div><div class="f"><label for="o_cp">Phone</label><input type="text" id="o_cp" data-o="cp" value="${v('cp')}"></div></div>
  <h4 class="ph3">Ownership and operator <span class="note">(optional, voluntary)</span></h4><div class="row2"><div class="f"><label for="o_own">Owner or operating company</label><input type="text" id="o_own" data-o="own" value="${v('own')}"></div><div class="f"><label for="o_loc">Locally owned?</label><select id="o_loc" data-o="loc">${['Prefer not to say','Yes','No','Partly'].map(x=>`<option${d.loc===x?' selected':''}>${x}</option>`).join('')}</select></div></div>
  <label class="ck"><input type="checkbox" id="o_auth"${d.auth?' checked':''}><span>I'm authorised to list this business and keep its details up to date.</span></label>`;
 if(st===5)b=`<div class="give" style="margin:0;background:var(--sage);border-color:var(--sage)"><span class="badge open">Submitted · demo</span><p style="font-size:15px"><b>${esc(d.name||'Your business')}</b> is in the review queue. Our team checks new listings and helps with photos, so JHTA doesn't have to. Your complimentary basic listing goes live once it's approved.${(d.ints||[]).length?` We'll follow up separately about: ${esc(d.ints.join(', '))}.`:''}</p><span></span></div><button class="btn ghost sm" data-onbreset style="margin-top:12px">List another business</button>`;
 return `<div class="editor"><div class="panel" style="margin:0">${st<5?`<div class="wsteps">${steps.map((_,i)=>`<i class="${i<st?'on':''}"></i>`).join('')}</div><div class="kick">Step ${st} of 4 · ${steps[st-1]}</div>`:''}${b}
  ${st<5?`<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px">${st>1?'<button class="btn ghost" data-onb="-1">Back</button>':''}<button class="btn" data-onb="1">${st===4?'Submit for review':'Next'}</button>${st===1?'<button class="btn ghost" data-onbdemo>Fill with sample business</button>':''}</div><p class="note" style="margin-top:8px">Prototype: nothing is saved or sent.</p>`:''}</div>
  <div><div class="kick" style="margin-bottom:8px">Public listing · what travelers see</div><div class="rc" style="cursor:default">${art(d.cat||'boutique')}<div class="rt"><b>${esc(d.name||'Your business name')}</b><span class="meta">${esc(C(d.cat||'boutique').name)} · ${esc(d.town||RG(d.region||'south').name)}</span><span class="ln">${esc(d.line||'One line about what makes a visit special.')}</span>${(d.am||[]).length?`<span class="ams">${d.am.slice(0,4).map(a=>`<i>${esc(a)}</i>`).join('')}</span>`:''}${d.offer?`<span class="badge paid">${esc(d.offer)}</span>`:''}<span class="rf"><span class="badge open">${esc(d.status||'Open and welcoming visitors')}</span><span class="note">${esc(d.web||'yourbusiness.com')}</span></span></div></div>
   <div class="kick" style="margin:18px 0 8px">Private member record · Our Jamaica team only</div>
   <div class="panel" style="margin:0;background:#f4f1e8"><table><tbody>${[['Authorised contact',[d.cn,d.cr].filter(Boolean).join(', ')],['Contact email',d.ce],['Contact phone',d.cp],['Owner or operator',d.own],['Locally owned',d.loc],['Interested in',(d.ints||[]).join(', ')],['Services',d.svc]].map(([k,v])=>`<tr><th style="width:42%">${k}</th><td>${esc(v||'—')}</td></tr>`).join('')}</tbody></table><p class="note" style="margin-top:8px">Not published. Used to verify the business and follow up on requests.</p></div></div></div>`};

// ---------- extra css ----------
document.head.insertAdjacentHTML('beforeend',`<style>
.catnav{border-top:1px solid var(--line);background:var(--paper)}
.catnav .wrap{display:flex;gap:2px;overflow-x:auto;scrollbar-width:none}
.catnav button{flex:none;background:none;border:0;min-height:42px;padding:0 12px;font-size:14px;font-weight:600;color:var(--g2);white-space:nowrap}
.catnav button:hover{color:var(--g);text-decoration:underline;text-underline-offset:4px}
.shome{position:relative;min-height:min(92vh,780px);display:grid;align-items:center;color:var(--cream);background:var(--g)}
.shome>.ph{position:absolute;inset:0}
.shome>.ph::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,30,22,.35),rgba(8,30,22,.55) 50%,rgba(8,30,22,.92))}
.shome .in{position:relative;z-index:1;padding-top:56px;padding-bottom:40px;width:100%}
.shome h1{font-size:clamp(46px,7vw,90px);line-height:1}
.shome .sub{font-family:var(--serif);font-size:clamp(18px,2vw,24px);color:#eef3e6;margin:12px 0 22px;max-width:32em}
.sbox{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;background:rgba(248,244,233,.97);color:var(--ink);padding:16px;box-shadow:0 24px 60px rgba(0,0,0,.35);max-width:1080px}
.sbox label{display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;color:var(--g2)}
.sbox .w2{grid-column:span 2}.sbox .w4{grid-column:1/-1}
.sbox .go{grid-column:span 2;align-self:end;min-height:50px;font-size:17px}
.ints{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.ints span{font-size:12px;font-weight:700;color:var(--g2);margin-right:4px}
.ichip{min-height:34px;padding:0 12px;border-radius:18px;border:1px solid var(--line);background:#fff;font-size:14px;font-weight:600;color:var(--g2)}
.ichip[aria-pressed=true]{background:var(--g);color:var(--cream);border-color:var(--g)}
@media(max-width:760px){.sbox{grid-template-columns:1fr 1fr;padding:12px}.sbox .w2,.sbox .go{grid-column:1/-1}}
.try{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:14px;font-size:14px;color:#dfe6da}
.try button{background:rgba(248,244,233,.14);border:1px solid rgba(248,244,233,.4);color:var(--cream);border-radius:20px;min-height:38px;padding:0 14px;font-size:14px;font-weight:600}
.catgrid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px;padding-top:28px}
.catgrid button{background:var(--paper);border:1px solid var(--line);padding:0;text-align:left;display:flex;flex-direction:column}
.catgrid .ci{display:block;aspect-ratio:16/9;overflow:hidden}
.catgrid b{padding:10px 12px;font-family:var(--serif);font-weight:400;font-size:18px;color:var(--g);line-height:1.15}
.catgrid button:hover{border-color:var(--g2)}
@media(max-width:900px){.catgrid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:480px){.catgrid{grid-template-columns:repeat(2,minmax(0,1fr))}.catgrid b{font-size:16px}}
.magtop{background:var(--g2);color:var(--cream);padding:48px 0}
.magform{display:grid;grid-template-columns:1fr auto;gap:8px;max-width:560px}.magform .ck{grid-column:1/-1;color:#dfe6da;margin:4px 0 0}.magform input[type=email]{background:var(--cream)}
@media(max-width:560px){.magform{grid-template-columns:1fr}}
.magtop .wrap{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);gap:clamp(24px,5vw,64px);align-items:center}
.magtop h2{font-size:clamp(30px,3.8vw,46px)}
@media(max-width:760px){.magtop .wrap{grid-template-columns:1fr}}
.concierge{background:var(--g);color:var(--cream);padding:clamp(24px,4vw,48px);display:grid;grid-template-columns:minmax(0,1fr) auto;gap:24px;align-items:center}
.concierge h2{font-size:clamp(32px,4vw,48px)}
@media(max-width:860px){.concierge{grid-template-columns:1fr}}
.tripbar{background:var(--g);color:var(--cream);padding:18px 0}
.tripbar .wrap{display:flex;justify-content:space-between;gap:14px;align-items:center;flex-wrap:wrap}
.tripbar b{font-family:var(--serif);font-weight:400;font-size:clamp(20px,2.4vw,28px)}
.sres{display:grid;grid-template-columns:280px minmax(0,1fr);gap:28px;padding-top:24px}
.fpanel{background:var(--paper);border:1px solid var(--line);padding:14px 16px;align-self:start;position:sticky;top:120px;max-height:calc(100vh - 140px);overflow:auto}
.fpanel summary{font-weight:700;color:var(--g);cursor:pointer;min-height:32px}
.fpanel h4{margin:16px 0 8px;font-size:13px;color:var(--g2)}
.fpanel .chip{min-height:34px;font-size:13px;padding:0 10px}
@media(max-width:960px){.sres{grid-template-columns:1fr}.fpanel{position:static;max-height:none}}
.rtools{display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin-bottom:14px}
.rtools select{width:auto;min-height:40px}
.vt{display:flex;border:1px solid var(--g)}.vt button{min-height:40px;padding:0 16px;border:0;background:var(--paper);font-weight:700;color:var(--g)}.vt button[aria-pressed=true]{background:var(--g);color:var(--cream)}
.mapwrap{background:#cfe3e3;border:1px solid var(--line);margin-bottom:18px}
.jmap{display:block;width:100%;height:auto}
.jmap .pin{cursor:pointer}.jmap .pin circle{transition:r .15s}
.jmap .pin.on circle,.jmap .pin:hover circle{r:17}
.rgrp{margin-bottom:28px}.rgrp h2{font-size:28px;color:var(--g);margin-bottom:12px}
.rgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px}
.rc{position:relative;background:var(--paper);border:1px solid var(--line);display:flex;flex-direction:column;cursor:pointer;transition:transform .2s,border-color .2s}
.rc:hover,.rc.hl{transform:translateY(-3px);border-color:var(--g2)}
.rc.spon{background:#fbf6e8;border-color:#e3cf9d}
.rimg{position:relative;aspect-ratio:16/10;overflow:hidden}.rimg>*{height:100%}
.rc .art{aspect-ratio:16/10}
.pin-n{position:absolute;left:10px;top:10px;width:28px;height:28px;border-radius:50%;background:var(--g);color:#fff;font-weight:700;font-size:13px;display:grid;place-items:center;height:28px!important}
.rt{padding:12px 14px 14px;display:flex;flex-direction:column;gap:5px;flex:1}
.rt b{font-family:var(--serif);font-weight:400;font-size:21px;color:var(--g);line-height:1.15}
.rt .meta{font-size:14px;color:var(--mute)}.rt .ln{font-size:15px}
.ams{display:flex;flex-wrap:wrap;gap:4px}.ams i{font-style:normal;font-size:12px;background:var(--sage);color:var(--g2);padding:2px 7px}
.rf{margin-top:auto;padding-top:8px;display:flex;justify-content:space-between;align-items:end;gap:8px;flex-wrap:wrap}
.pr{font-size:13px;color:var(--mute);display:flex;flex-direction:column;line-height:1.25}.pr b{font-size:18px;color:var(--ink)}.pr i{font-size:11px;font-style:normal}
.addt{min-height:36px;padding:0 12px;border:1px solid var(--g);background:var(--paper);color:var(--g);font-weight:700;font-size:14px}
.addt[aria-pressed=true]{background:var(--g);color:var(--cream)}
.adcell{display:grid;place-items:center}
.est{font-size:13px;background:var(--sage);padding:6px 8px;color:var(--g2)}.est b{color:var(--ink)}.est em{font-style:normal;font-weight:700}.est .fit{color:#1d5a2b}.est .over{color:#8a3b1c}
.used{background:var(--paper);border:1px solid var(--line);border-left:4px solid var(--gold);padding:12px 16px;margin-bottom:14px;font-size:15px}.used ul{margin:6px 0;padding-left:18px}
.cbanner{background:var(--g);color:var(--cream);padding:18px 22px;display:flex;justify-content:space-between;gap:16px;align-items:center;flex-wrap:wrap;margin-bottom:18px}.cbanner b{font-family:var(--serif);font-weight:400;font-size:26px;display:block}
.estp table td,.estp table th{padding:7px 6px}
.mytabs{display:flex;gap:2px;overflow-x:auto;margin-top:22px;scrollbar-width:none}
.mytabs button{flex:none;min-height:44px;padding:0 16px;border:0;background:rgba(248,244,233,.1);color:#cfd8cc;font-weight:700}
.mytabs button[aria-selected=true]{background:var(--cream);color:var(--g)}
.myhead{padding-bottom:0}
.planhead{display:flex;justify-content:space-between;gap:14px;align-items:end;flex-wrap:wrap;margin-bottom:16px}
.tname{font-family:var(--serif);font-size:clamp(26px,3vw,36px)!important;border:0!important;border-bottom:2px solid var(--line)!important;background:transparent!important;max-width:520px;color:var(--g);padding:4px 0!important}
.pmeta{display:flex;gap:14px;align-items:center;flex-wrap:wrap}.pmeta label{display:flex;gap:8px;align-items:center;font-size:13px;font-weight:700;color:var(--g2)}.pmeta input{width:auto}
.stepper{display:inline-flex;align-items:center;border:1px solid var(--line);background:#fff}.stepper button{width:40px;height:40px;border:0;background:none;font-size:20px;color:var(--g)}.stepper b{padding:0 8px;font-size:15px}
.privnote{background:#f4f1e8;border:1px solid var(--line);padding:10px 12px;font-size:14px;margin-bottom:6px}
.flag{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);background:var(--g);color:var(--cream);border:0;padding:0;text-align:left;margin-bottom:14px;width:100%}.flag .ph{min-height:170px}.flag span{padding:18px 20px;display:flex;flex-direction:column;gap:6px;justify-content:center}.flag b{font-family:var(--serif);font-weight:400;font-size:26px;line-height:1.1}.flag i{font-style:normal;color:#cfd8cc;font-size:14px}@media(max-width:640px){.flag{grid-template-columns:1fr}}
.tpls{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px}
.tpls button{background:var(--paper);border:1px solid var(--line);padding:0;text-align:left;display:flex;flex-direction:column}
.tpls .ph{aspect-ratio:16/9}.tpls span{padding:10px 12px;display:flex;flex-direction:column;gap:2px}
.tpls b{font-family:var(--serif);font-weight:400;font-size:18px;color:var(--g);line-height:1.15}.tpls i{font-style:normal;font-size:13px;color:var(--mute)}
.checks{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;margin-top:12px}
.chk{display:flex;gap:6px;align-items:center;background:var(--cream);border:1px solid var(--line);padding:8px 10px;font-size:14px;flex-wrap:wrap}
.chk span{color:var(--mute);font-weight:700}.chk.ok{background:#e4efdc;border-color:#c5dbb8}.chk.ok span{color:#1d5a2b}
.chk .lnk{min-height:0;padding:0;margin-left:auto;font-size:13px}
@media(max-width:900px){.checks{grid-template-columns:repeat(2,minmax(0,1fr))}}
.staycard{display:flex;justify-content:space-between;gap:14px;align-items:center;flex-wrap:wrap}
.staycard .sn{display:block;font-family:var(--serif);font-weight:400;font-size:26px;color:var(--g)}
.pdays{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px}
.pday{background:var(--paper);border:1px solid var(--line);padding:14px;display:flex;flex-direction:column;gap:10px}
.pday h3{font-size:20px;color:var(--g)}
.pday ul{list-style:none;margin:0;padding:0;display:grid;gap:6px}
.pday li{background:var(--sage);padding:8px 10px;display:grid;gap:6px}
.pday li b{display:block;font-weight:600;font-size:15px}
.pctl{display:flex;gap:4px;align-items:center}.pctl button{width:32px;height:32px;border:1px solid var(--line);background:#fff;color:var(--g)}.pctl button:disabled{opacity:.35}
.pctl select{min-height:32px;padding:2px 6px;font-size:13px;width:auto}
.padd{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:auto}.padd select{min-height:36px;font-size:14px;width:auto;max-width:100%}
.pact{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}
.ph3{font-size:17px;color:var(--g);margin:16px 0 8px;font-family:var(--serif);font-weight:400}
.consentbar{position:fixed;left:12px;right:12px;bottom:12px;z-index:65;max-width:760px;margin:0 auto;background:var(--paper);border:1px solid var(--line);box-shadow:0 14px 40px rgba(0,0,0,.25);padding:14px 16px;display:grid;grid-template-columns:1fr auto;gap:12px;align-items:center}
.consentbar p{font-size:14px}
@media(max-width:900px){.consentbar{bottom:72px;grid-template-columns:1fr}}
.phase{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.phase>div{padding:22px}
.phase ul{margin:8px 0 0;padding-left:18px}.phase li{margin:5px 0}
@media(max-width:760px){.phase{grid-template-columns:1fr}}
.featin{display:inline-flex;gap:8px;align-items:center;background:var(--g);color:var(--cream);padding:6px 12px;font-size:13px;font-weight:700;border:0}
.featin i{font-style:normal;font-family:var(--serif);font-size:15px;font-weight:400;color:var(--gold)}
</style>`);

// board
const months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const reg=[1600,2900,4400,6000,7700,9500,11400,13500,15800,18400,21500,24850];
const line=(arr,w=600,h=200)=>{const mx=Math.max(...arr);const pts=arr.map((v,i)=>[i*(w/(arr.length-1)),h-8-(v/mx)*(h-24)]);return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" style="width:100%;height:180px;display:block"><path d="M${pts.map(p=>p.join(' ')).join(' L')} L${w} ${h} L0 ${h}Z" fill="#c9a24a" opacity=".22"/><path d="M${pts.map(p=>p.join(' ')).join(' L')}" fill="none" stroke="#c9a24a" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>`};
const bars=(rows,unit='%')=>{const mx=Math.max(...rows.map(r=>r[1]));return rows.map(([k,v])=>`<div class="bar"><span>${esc(k)}</span><i style="width:${v/mx*100}%"></i><span>${typeof v==='number'&&unit!=='%'?v.toLocaleString('en-US'):v+unit}</span></div>`).join('')};

// ---------- modals ----------
let pending=null;
const openModal=(html,cls='')=>{$('#modal').className='modal '+cls;$('#modal').innerHTML='<button class="x" data-close aria-label="Close">×</button>'+html;$('#ov').hidden=false;document.body.style.overflow='hidden';setTimeout(()=>($('#modal input:not([type=checkbox])')||$('#modal .btn'))?.focus(),30)};
const closeModal=()=>{$('#ov').hidden=true;document.body.style.overflow=''};
const REASON={edition:['Get the digital edition','The commemorative edition, free. We\'ll email it to you, and each new edition when it comes out.'],emailtrip:['Email me this itinerary','We\'ll send your day-by-day plan so you have it on your phone.'],join:['Create My Jamaica','Keep your saves and plans, get offers matched to your trip and pick up on any device.'],save:['Keep what you save','You can save without an account. Create My Jamaica to keep your saves and build them into a trip.'],offer:['Unlock this offer','Members share offers with Our Jamaica readers. Tell us where to send it.'],guide:['Get the South Coast guide','A printable guide to the weekend, with every member in it. We\'ll email it to you.'],giveaway:['Enter the giveaway','How a sponsor-funded giveaway would work. Demo only: no prize, no entry stored.'],event:['Register interest','Be first to hear if Table & Territory goes ahead.'],trip:['Save your trip','Keep this trip and come back to it on any device.']};
const regModal=(why)=>{const [t,d]=REASON[why]||REASON.join;openModal(`<div class="kick">My Jamaica · free</div><h2>${t}</h2><p class="note" style="font-size:15px">${d}</p>
 <form id="regForm"><div class="f"><label for="rEmail">Email</label><input type="email" id="rEmail" required placeholder="you@example.com" value="${esc(S.user?.email||'')}"></div><div class="f"><label for="rName">First name <span class="note">(optional)</span></label><input type="text" id="rName" value="${esc(S.user?.name||'')}"></div>
 <label class="ck"><input type="checkbox" id="rNews"${S.comms.news?' checked':''}><span>Send me Our Jamaica travel inspiration. Optional; unsubscribe any time.</span></label>
 ${why==='giveaway'?'<label class="ck"><input type="checkbox" id="rSpon"><span>I\'m happy to get occasional partner offers, sent by Our Jamaica. Optional.</span></label>':''}
 <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px"><button class="btn" type="submit">Continue</button><button class="btn ghost" type="button" data-demo>Use demo traveler</button></div>
 <p class="note" style="margin-top:10px">Prototype: nothing you type is sent or stored. We never pass your details to advertisers.</p></form>`);pending=why};
const regStep2=()=>openModal(`<div class="kick">Welcome${S.user.name?', '+esc(S.user.name):''}</div><h2>What brings you to Jamaica?</h2><p class="note" style="font-size:15px">Pick a few and we'll tailor what you see. Optional.</p><div class="chips" style="margin:16px 0">${D.interests.map(i=>`<button class="chip" data-like="${esc(i)}" aria-pressed="${S.prof.int.includes(i)}">${esc(i)}</button>`).join('')}</div><div class="f"><label for="r2m" style="font-size:14px;font-weight:700;color:var(--g2)">Travelling from <span class="note">(optional)</span></label>${profField('market').replace('id="pmarket"','id="r2m"')}</div><div style="display:flex;gap:10px;margin-top:16px"><button class="btn" data-done>Done</button><button class="btn ghost" data-done>Skip</button></div>`);
const leadModal=(type,to)=>{const l=to&&L(to);const pick=!l;const opts=type==='wedding'?D.listings.filter(x=>x.wed):type==='group'?D.listings.filter(x=>['villa','resort','transport'].includes(x.cat)):type==='corporate'?D.listings.filter(x=>['resort','villa'].includes(x.cat)||x.id==='harbour-view'):[];
 const ex={stay:'<div class="row2"><div class="f"><label for="lD">Dates</label><input type="text" id="lD" placeholder="e.g. 12–15 March"></div><div class="f"><label for="lG">Guests</label><input type="number" id="lG" value="2" min="1"></div></div>',wedding:'<div class="row2"><div class="f"><label for="lD">Wedding date or season</label><input type="text" id="lD" placeholder="e.g. Spring next year"></div><div class="f"><label for="lG">Guests</label><input type="number" id="lG" value="60" min="2"></div></div><div class="f"><label for="lW">You\'d like help with</label><select id="lW"><option>Ceremony and reception</option><option>Ceremony only</option><option>Honeymoon</option><option>Everything</option></select></div>',group:'<div class="row2"><div class="f"><label for="lD">Dates</label><input type="text" id="lD"></div><div class="f"><label for="lG">Group size</label><input type="number" id="lG" value="12" min="2"></div></div>',corporate:'<div class="f"><label for="lC">Company</label><input type="text" id="lC"></div><div class="row2"><div class="f"><label for="lD">Dates</label><input type="text" id="lD"></div><div class="f"><label for="lG">Attendees</label><input type="number" id="lG" value="25" min="2"></div></div>',tour:'<div class="row2"><div class="f"><label for="lD">Date</label><input type="text" id="lD"></div><div class="f"><label for="lG">People</label><input type="number" id="lG" value="2" min="1"></div></div>',table:'<div class="row2"><div class="f"><label for="lD">Date</label><input type="text" id="lD"></div><div class="f"><label for="lG">Party size</label><input type="number" id="lG" value="4" min="1"></div></div>',event:''}[type]||'';
 openModal(`<div class="kick">${esc(LEADNAME[type]||'Enquiry')}</div><h2>${l?'Ask '+esc(l.name):type==='wedding'?'Get matched with venues and planners':type==='corporate'?'Plan a corporate retreat':'Plan a group trip'}</h2><p class="note" style="font-size:15px">${l?'Your message goes straight to them. They reply to you directly.':'Choose who should hear from you. Only they get your details.'}</p>
 <form id="leadForm" data-type="${type}" data-to="${l?l.id:''}">
 ${pick?`<fieldset style="border:1px solid var(--line);padding:10px 12px;margin:12px 0"><legend class="note" style="font-weight:700;color:var(--g2)">Send to (choose up to three)</legend>${opts.map((x,i)=>`<label class="ck"><input type="checkbox" name="to" value="${x.id}"${i<2?' checked':''}><span>${esc(x.name)} <span class="note">· ${esc(x.area)}</span></span></label>`).join('')}</fieldset>`:''}
 <div class="row2"><div class="f"><label for="lN">Name</label><input type="text" id="lN" value="${esc(S.user?.name||'')}"></div><div class="f"><label for="lE">Email</label><input type="email" id="lE" required value="${esc(S.user?.email||'')}"></div></div>${ex}
 <div class="f"><label for="lM">Message</label><textarea id="lM" placeholder="Anything they should know"></textarea></div>
 <label class="ck"><input type="checkbox" id="lOk" required><span>Share this enquiry and my contact details with ${l?esc(l.name):'the members I chose'} so they can reply. <b>Required to send.</b></span></label>
 ${S.comms.news?'':'<label class="ck"><input type="checkbox" id="lNews"><span>Also send me Our Jamaica travel inspiration. Optional, separate from this enquiry.</span></label>'}
 <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px"><button class="btn" type="submit">Send enquiry</button><button class="btn ghost" type="button" data-demolead>Fill with demo traveler</button></div>
 <p class="note" style="margin-top:10px">Prototype: nothing is sent or stored. Advertisers never receive enquiries.</p></form>`)};
const outModal=kind=>{const l=L(S.member);S.m.referrals++;const what={availability:'check availability',website:'visit the website'}[kind]||'book';
 S.clicks.push({id:l.id,src:S.src,kind});
 openModal(`<div class="urlbar"><i></i><i></i><i></i><span>${l.id.replace(/-/g,'')}.example · ${esc(l.name)}'s own website (simulated)</span></div><div class="kick">Simulated outbound click</div><h2>Off to ${esc(l.name)}</h2><p class="note" style="font-size:16px">The traveler leaves Our Jamaica to ${what} directly with ${esc(l.name)}.</p><div class="rec"><span class="n">+1</span><span>Referral to ${esc(l.name)} recorded, tagged <b>our-jamaica · ${({qr:'magazine-qr',social:'social-post',ad:'digital-ad'})[S.src]||'site'}</b>. A click is a referral, not a booking.</span></div><p class="note">In the live site this opens the member's own booking page. Our Jamaica doesn't take the booking and charges no commission.</p><div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px"><button class="btn" data-go="report">See what ${esc(l.name)} sees</button><button class="btn ghost" data-close>Back to the listing</button></div>`,'out');setMy()};


// ---------- lead wizard ----------
const ROUTE={wedding:[['Venue and stay',['tidewater','lantern-cove','garden-vows','cliff-chapel']],['Planner',['island-planners']],['Photographer',['golden-hour']],['Florist',['bougainvillea']],['Catering',['yard-table']],['Transport',['island-drivers']]],
 group:[['Villas and hotels',['seagrape-villa','hilltop-villa','tidewater']],['Experiences',['riverlight','falls-trail','yard-studio']],['Catering',['yard-table']],['Transport',['island-drivers','coast-shuttle']]],
 corporate:[['Hotels and meeting space',['tidewater','harbour-view','seagrape-villa']],['Team experiences',['falls-trail','riddim-house','cockpit']],['Catering',['yard-table']],['Transport',['island-drivers']]]};
const WF={concierge:[['date','Dates','text','e.g. 14–19 March'],['guests','Travelers','number','2'],['party',"Who's travelling",'sel',['Couple','Family with children','Friends','Solo','Group or retreat']],['region','Region','region'],['budget','Budget per night','sel',['Not sure yet','Under US$150','US$150–300','US$300–600','US$600 and up']],['want','Most important','sel',['Beaches','Food','Adventure','Culture and music','Relaxation','A celebration']]],
 tour:[['date','Date','text','e.g. 15 March'],['guests','People','number','2'],['region','Region','region']],
 transport:[['date','Date and time','text','e.g. 14 March, 2pm'],['from','From','sel',['Montego Bay airport','Kingston airport','A cruise port','A hotel']],['region','To','region'],['guests','Passengers','number','4']],
 wedding:[['date','Preferred wedding date or season','text','e.g. May next year'],['guests','Number of guests','number','80'],['region','Preferred region','region'],['budget','Approximate budget (optional)','sel',['Not sure yet','Under US$25,000','US$25,000–50,000','US$50,000–100,000','Over US$100,000']]],
 stay:[['date','Dates','text','e.g. 12–16 March'],['guests','Guests','number','2'],['region','Region','region'],['room','Room preference','sel',['No preference','Sea view','Family room','Suite']]],
 group:[['date','Dates','text','e.g. late June'],['guests','Group size','number','14'],['region','Region','region'],['occ','Occasion','sel',['Family reunion',"Friends' trip",'Celebration','Other']]],
 corporate:[['company','Company','text',''],['date','Dates','text','e.g. October'],['guests','Attendees','number','30'],['region','Region','region'],['needs','You need','sel',['Rooms and meeting space','Team activities too','A full programme']]]};
const WT={concierge:'Help me plan my Jamaica',tour:'Excursion enquiry',transport:'Transport request',wedding:'Plan a Jamaica wedding',stay:'Hotel enquiry',group:'Group travel',corporate:'Corporate retreat'};
let W=null;
const DYN={concierge:()=>{const r=W.d.region;const inR=c=>D.listings.filter(l=>c.includes(l.cat)&&(!r||l.region===r));return [['Where to stay',inR(STAYS).slice(0,3).map(l=>l.id)],['Getting around',['island-drivers','island-wheels']],['Experiences',inR(['tour','beach','wellness','culture']).slice(0,3).map(l=>l.id)],['Dining',inR(['eat']).slice(0,2).map(l=>l.id)]].filter(g=>g[1].length)},tour:()=>{const r=W.d.region;const t=D.listings.filter(l=>['tour','culture','wellness'].includes(l.cat)&&(!r||l.region===r));return [['Experiences',(t.length?t:D.listings.filter(l=>l.cat==='tour')).slice(0,4).map(l=>l.id)],['Transport',['island-drivers']]]},transport:()=>[['Transfers and drivers',['island-drivers','coast-shuttle']],['Car hire',['island-wheels']]]};
const wgroups=()=>{let g;if(DYN[W.type])g=DYN[W.type]();else if(W.type==='stay'){const st=D.listings.filter(l=>['resort','boutique','villa'].includes(l.cat)&&(!W.d.region||l.region===W.d.region));g=[['Hotels and guesthouses',(st.length?st:D.listings.filter(l=>['resort','boutique'].includes(l.cat))).slice(0,5).map(l=>l.id)],['Getting there',['island-drivers']]]}else if(ROUTE[W.type])g=ROUTE[W.type].map(([a,b])=>[a,[...b].sort((x,y)=>(L(y).region===W.d.region)-(L(x).region===W.d.region))]);
 if(W.to&&!g.some(x=>x[1].includes(W.to)))g[0][1].unshift(W.to);return g};
const wizStart=(type,to)=>{const q=S.q;W={type,to,step:1,d:{name:S.user?.name||'',email:S.user?.email||'',region:to?L(to).region:(q.region!=='all'?q.region:''),date:q.arr?`${fdate(q.arr)}${q.dep?' – '+fdate(q.dep):''}`:'',guests:q.active?String(q.ad+q.ch):''},sel:[]};wiz()};
const wfield=([k,lab,t,x])=>{const v=W.d[k]??'';if(t==='region')return `<div class="f"><label for="w_${k}">${lab}</label><select id="w_${k}" data-w="${k}"><option value="">Anywhere</option>${D.regions.map(r=>`<option value="${r.id}"${v===r.id?' selected':''}>${esc(r.name)}</option>`).join('')}</select></div>`;
 if(t==='sel')return `<div class="f"><label for="w_${k}">${lab}</label><select id="w_${k}" data-w="${k}">${x.map(o=>`<option${v===o?' selected':''}>${esc(o)}</option>`).join('')}</select></div>`;
 return `<div class="f"><label for="w_${k}">${lab}</label><input type="${t}" id="w_${k}" data-w="${k}" value="${esc(v||(t==='number'?x:''))}" placeholder="${t==='number'?'':esc(x)}"></div>`};
const wiz=()=>{const st=W.step;const bar=`<div class="wsteps">${[1,2,3].map(i=>`<i class="${i<=st?'on':''}"></i>`).join('')}</div>`;let b='';
 if(st===1)b=`<div class="kick">Step 1 of 3 · Your plans</div><h2>${WT[W.type]}</h2><p class="note" style="font-size:15px">Tell us once. In the next step you choose which members hear from you.</p>
  <div class="row2">${wfield(['name','Name','text',''])}${wfield(['email','Email','email','you@example.com'])}</div><div class="row2">${WF[W.type].map(wfield).join('')}</div>
  <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px"><button class="btn" data-wnext>Next: choose members</button><button class="btn ghost" data-wdemo>Fill with demo traveler</button></div>`;
 if(st===2){if(!W.sel.length){wgroups().forEach(([,ids])=>W.sel.push(ids[0]));if(W.to&&!W.sel.includes(W.to))W.sel.unshift(W.to)}
  b=`<div class="kick">Step 2 of 3 · Who should hear from you?</div><h2>Choose the members</h2><p class="note" style="font-size:15px">We've suggested one in each category. Only the members you tick receive your enquiry.</p>
  ${wgroups().map(([cat,ids])=>`<div class="rgroup"><h4>${esc(cat)}</h4>${ids.map(id=>{const l=L(id);return `<label class="ck"><input type="checkbox" data-wsel value="${id}"${W.sel.includes(id)?' checked':''}><span><b style="font-weight:600">${esc(l.name)}</b> <span class="note">· ${esc(l.area)}${l.featured?' · featured':''}</span></span></label>`}).join('')}</div>`).join('')}
  <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px"><button class="btn ghost" data-wback>Back</button><button class="btn" data-wnext>Next: permissions</button></div>`}
 if(st===3){const cats=new Set(W.sel.map(id=>wcat(id)));b=`<div class="kick">Step 3 of 3 · Permissions</div><h2>Ready to send</h2>
  <div class="box" style="margin:10px 0"><b>${esc(W.d.name||'Traveler')}</b> · ${esc(W.d.email)}<br><span class="note">${esc([W.d.date,W.d.guests&&W.d.guests+' '+(W.type==='corporate'?'attendees':'guests'),W.d.region&&RG(W.d.region)?.name,W.d.budget,W.d.company].filter(Boolean).join(' · '))}</span><p style="margin-top:8px;font-size:15px">Going to <b>${W.sel.length} member${W.sel.length>1?'s':''}</b> in ${cats.size} ${cats.size>1?'categories':'category'}: ${esc(W.sel.map(id=>L(id).name).join(', '))}</p></div>
  <div class="f"><label for="w_msg">Message <span class="note">(optional)</span></label><textarea id="w_msg">${esc(W.d.msg||'')}</textarea></div>
  <label class="ck"><input type="checkbox" id="wOk"><span>Share this enquiry and my contact details with the ${W.sel.length} member${W.sel.length>1?'s':''} I chose, so they can reply. <b>Required to send.</b></span></label>
  ${S.comms.news?'':'<label class="ck"><input type="checkbox" id="wNews"><span>Also send me Our Jamaica travel inspiration. Optional and separate from this enquiry.</span></label>'}
  <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px"><button class="btn ghost" data-wback>Back</button><button class="btn" data-wsend>Send enquiry</button></div>`}
 if(st===4){const cats=[...new Set(W.sel.map(wcat))];b=`<div class="kick">Enquiry sent · simulated</div><h2>One enquiry, ${W.sel.length} opportunit${W.sel.length>1?'ies':'y'} for members</h2>
  <div class="route"><div class="trav"><div style="font-size:12px;color:var(--gold);font-weight:700">${esc(WT[W.type])}</div><div style="font-family:var(--serif);font-size:22px;margin:4px 0">${esc(W.d.name||'Traveler')}</div><div style="font-size:13px;color:#cfd8cc">${esc([W.d.date,W.d.guests&&W.d.guests+' people',W.d.region&&RG(W.d.region)?.name].filter(Boolean).join(' · '))}</div><div style="font-size:12px;margin-top:8px;color:var(--lime)">✓ Permission to share with chosen members</div></div><div class="arr">→</div>
  <div class="dest">${W.sel.map((id,i)=>`<div style="animation-delay:${i*.12}s"><span><b>${esc(L(id).name)}</b><br><span class="note">${esc(wcat(id))}</span></span><span class="badge open">Delivered</span></div>`).join('')}</div></div>
  <p style="font-size:15px">${W.sel.length} qualified lead${W.sel.length>1?'s':''} across ${cats.length} member categor${cats.length>1?'ies':'y'}. Each member replies to the traveler directly and sees the lead in their monthly report. Nothing goes to advertisers.</p>
  <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px"><button class="btn" data-go="my">See it in My Jamaica</button>${V.board?'<button class="btn ghost" data-go="board">See it on the board dashboard</button>':'<button class="btn ghost" data-go="portal">See it in the member portal</button>'}<button class="btn ghost" data-close>Keep browsing</button></div>`}
 openModal(bar+b,'wide')};
const wcat=id=>{for(const [c,ids] of wgroups())if(ids.includes(id))return c;return C(L(id).cat).name};
const wread=()=>{$$('[data-w]').forEach(e=>W.d[e.dataset.w]=e.value.trim());const m=$('#w_msg');if(m)W.d.msg=m.value};

// ---------- actions ----------
const toast=t=>{const e=$('#toast');e.textContent=t;e.hidden=false;clearTimeout(toast.h);toast.h=setTimeout(()=>e.hidden=true,2600)};
const setMy=()=>{$('#myN').textContent=S.saved.length;snap()};
const toggleSave=id=>{if(saved(id)){S.saved=S.saved.filter(x=>x!==id);toast('Removed from My Jamaica')}else{S.saved.push(id);S.m.saves++;toast(`Saved ${L(id).name} to My Jamaica`);if(!S.user&&S.saved.length===2)setTimeout(()=>regModal('save'),700)}setMy();refreshSaves()};
const refreshSaves=()=>{$$('[data-save]').forEach(b=>{const on=saved(b.dataset.save);b.setAttribute('aria-pressed',on);if(b.classList.contains('btn'))b.textContent=on?'Saved to My Jamaica ✓':'Save to My Jamaica'})};
const saveAll=id=>{if(id.startsWith('port-')){const [,p,k]=id.split('-');D.ports.find(x=>x.id===p).plans[+k][1].forEach(x=>{if(!saved(x))S.saved.push(x)});setMy();toast('Saved to My Jamaica');render(false);return}const it=D.itins.find(x=>x.id===id);[it.stay,...it.days.flatMap(d=>d[1])].filter(Boolean).forEach(x=>{if(!saved(x))S.saved.push(x)});setMy();toast('Places saved to My Jamaica');render(false)};
const doPending=()=>{const p=pending;pending=null;if(p==='edition'){S.edition=true;toast('Digital edition sent to your email (demo)')}if(p==='emailtrip')toast('Itinerary sent to your email (demo)');if(p==='guide'){S.guide=true;toast('South Coast guide sent to your email (demo)')}if(p==='giveaway'){S.giveaway=true;toast('You\'re entered (demo only, no prize)')}if(p==='event'){S.leads.push({type:'event',to:['events']});toast('Interest registered (demo)')}if(p&&p.startsWith('offer:')){S.unlocked.push(p.slice(6));toast('Offer unlocked')}if(p==='trip')saveTrip()};
const saveTrip=()=>{const n=S.plan.d.flat().length+(S.plan.stay?1:0);S.trips=S.trips.filter(t=>t.name!==S.trip);S.trips.push({name:S.trip,n,plan:JSON.parse(JSON.stringify(S.plan)),q:{...S.q}});toast('Trip saved to My Jamaica')};
const loadTpl=id=>{const it=D.itins.find(x=>x.id===id);if(it.id==='cruise'){go('day');return}const d=it.days.map(([,ids])=>ids.filter(x=>x!==it.stay).map(x=>({id:x})));d.flat().forEach(x=>{if(x.id==='island-wheels')x.kind='car'});const tr=d.flat().filter(x=>L(x.id).cat==='transport'&&x.id!=='island-wheels');if(tr[0])tr[0].kind='pickup';if(tr.length>1)tr.at(-1).kind='return';S.plan={stay:it.stay||null,d};S.trip=it.t;if(it.q)Object.assign(S.q,it.q);S.tab='plan';if(S.consent==='all')S.intent.searches.push('Curated: '+it.t);go('my');toast('Loaded into your trip planner. Change anything.')};
const addToTrip=(id,quiet)=>{const l=L(id);if(inTrip(id)){if(S.plan.stay===id)S.plan.stay=null;S.plan.d=S.plan.d.map(day=>day.filter(x=>x.id!==id));toast('Removed from your trip');render(false);return}
 if(STAYS.includes(l.cat)){S.plan.stay=id;toast(`${l.name} is now where you're staying`)}else{let k=S.addDay;if(k==null||k>=S.plan.d.length){k=0;S.plan.d.forEach((day,i)=>{if(day.length<S.plan.d[k].length)k=i})}const kind=l.cat==='transport'?(S.plan.d.flat().some(x=>x.kind==='pickup')?(l.id==='island-wheels'?'car':'return'):(l.id==='island-wheels'?'car':'pickup')):undefined;if(kind==='return')k=S.plan.d.length-1;S.plan.d[k].push(kind?{id,kind}:{id});S.addDay=null;toast(`Added to ${dayLabel(k)} · change it in My Jamaica`)}
 render(false)};
const runSearch=()=>{const q=S.q;q.active=true;S.m.searches++;S.f=freshF({regions:q.region!=='all'?[q.region]:[],types:q.type!=='all'?[q.type]:[],budget:q.budget,ints:[...q.ints]});const n=nights();if(n){const want=Math.min(10,n+1);while(S.plan.d.length<want)S.plan.d.push([]);if(S.plan.d.flat().length===0)while(S.plan.d.length>want)S.plan.d.pop()}if(S.consent==='all'){S.intent.searches.push(tripLine()+(q.ints.length?' · '+q.ints.join(', '):''));if(q.region!=='all'&&!S.prof.regions.includes(q.region))S.prof.regions.push(q.region)}if(q.ch>0&&!S.prof.party)S.prof.party='Family with children';go('find')};
const PRESETS={family:{arr:'2027-03-14',dep:'2027-03-19',ad:2,ch:2,rooms:1,region:'negril',type:'all',budget:'any',tb:'6',ints:['Family','Beaches']},romance:{arr:'2027-02-10',dep:'2027-02-17',ad:2,ch:0,rooms:1,region:'negril',type:'boutique',budget:'any',tb:'6',ints:['Weddings & honeymoons','Beaches']}};
const PERSONA={wed:{name:'Maya',email:'maya@example.com',int:['Weddings & honeymoons','Luxury','Beaches'],regions:['negril','ochi'],month:'May',market:'Canada',accom:'Big resorts'},food:{name:'Dev',email:'dev@example.com',int:['Food & drink','Music & culture'],regions:['kingston','south'],month:'October',market:'United Kingdom',accom:'Small hotels and guesthouses'},family:{name:'Rosa',email:'rosa@example.com',int:['Family','Beaches','Adventure'],regions:['mobay'],month:'July',market:'United States',accom:'Villas'}};

document.addEventListener('click',e=>{
 const t=e.target.closest('button,a[data-jump],[data-go]');if(!t)return;const d=t.dataset;
 if(d.close!==undefined){closeModal();return}
 if(d.jump){e.preventDefault();document.getElementById(d.jump)?.scrollIntoView({behavior:'smooth'});return}
 if(d.save){e.preventDefault();toggleSave(d.save);if(curView()==='my')render(false);return}
 if(d.saveall){saveAll(d.saveall);return}
 if(d.like){const i=d.like;S.prof.int=S.prof.int.includes(i)?S.prof.int.filter(x=>x!==i):[...S.prof.int,i];t.setAttribute('aria-pressed',S.prof.int.includes(i));snap();if(!t.closest('#modal'))render(false);return}
 if(d.preg){const r=d.preg;S.prof.regions=S.prof.regions.includes(r)?S.prof.regions.filter(x=>x!==r):[...S.prof.regions,r];render(false);return}
 if(d.comm){S.comms[d.comm]=!S.comms[d.comm];t.setAttribute('aria-checked',S.comms[d.comm]);toast(S.comms[d.comm]?'Subscribed (demo)':'Unsubscribed from that (demo)');snap();return}
 if(d.unsub!==undefined){S.comms={news:false,offers:false,sponsor:false};render(false);toast('Unsubscribed from all marketing (demo)');return}
 if(d.persona){const p=PERSONA[d.persona];S.user={name:p.name,email:p.email};Object.assign(S.prof,{int:p.int,regions:p.regions,month:p.month,market:p.market,accom:p.accom});S.comms.news=true;toast(`Loaded ${p.name}, a fictional traveler`);go('home');return}
 if(d.reg){if(S.user&&d.reg!=='join'){pending=d.reg;doPending();render(false)}else regModal(d.reg);return}
 if(d.demo!==undefined){$('#rEmail').value='alex@example.com';$('#rName').value='Alex';return}
 if(d.done!==undefined){const m=$('#r2m');if(m&&m.value)S.prof.market=m.value;closeModal();doPending();render(false);return}
 if(d.unlock){if(S.user){S.unlocked.push(d.unlock);toast('Offer unlocked');render(false)}else{regModal('offer');pending='offer:'+d.unlock}return}
 if(d.tbonly!==undefined){S.f.tbOnly=!S.f.tbOnly;render(false);return}
 if(d.magdemo!==undefined){$('#mEmail').value='alex@example.com';$('#mNews').checked=true;return}
 if(d.qint){const i=d.qint;S.q.ints=S.q.ints.includes(i)?S.q.ints.filter(x=>x!==i):[...S.q.ints,i];t.setAttribute('aria-pressed',S.q.ints.includes(i));return}
 if(d.preset){Object.assign(S.q,PRESETS[d.preset]);if(d.preset==='family'){S.prof.party='Family with children'}runSearch();return}
 if(d.catnav!==undefined){const c=CATNAV[+d.catnav][1];if(c.go){go(c.go);return}S.q.active=false;S.f=freshF(c.types?{types:[...c.types]}:{int:c.int});go('find');return}
 if(d.fx){const k=d.fx,v=d.v;if(k==='budget')S.f.budget=v;else if(k==='types'&&v==='stays')S.f.types=[...STAYS];else if(k==='types'&&t.classList.contains('lnk'))S.f.types=[v];else S.f[k]=S.f[k].includes(v)?S.f[k].filter(x=>x!==v):[...S.f[k],v];render(false);return}
 if(d.clear!==undefined){S.f=freshF();render(false);return}
 if(d.int){S.q.active=false;S.f=freshF({int:d.int});if(!S.prof.int.includes(d.int))S.prof.int.push(d.int);go('find');return}
 if(d.region){S.q.active=false;S.f=freshF({regions:[d.region]});go('find');return}
 if(d.cat){S.q.active=false;S.f=freshF({types:[d.cat]});go('find');return}
 if(d.view){S.view=d.view;render(false);return}
 if(d.addtrip){e.preventDefault();addToTrip(d.addtrip);return}
 if(d.buildtrip!==undefined){const n=nights();if(n){S.plan.d=Array.from({length:Math.min(10,n+1)},(_,i)=>S.plan.d[i]||[])}S.trip=(S.q.region!=='all'?RG(S.q.region).name+' trip':'My Jamaica trip');S.tab='plan';go('my');toast('Your trip planner is ready. Add places from your search.');return}
 if(d.tab){S.tab=d.tab;render(false);return}
 if(d.tpl){loadTpl(d.tpl);return}
 if(d.need){const k=d.need;if(['pickup','car','return'].includes(k)){const id=k==='car'?'island-wheels':'island-drivers';const day=k==='return'?S.plan.d.length-1:0;S.plan.d[day].push({id,kind:k});toast(`${KINDN[k]} added with ${L(id).name}`);render(false);return}const rg=S.q.region!=='all'?[S.q.region]:[];S.q.active=false;S.f=freshF({types:k==='stay'?[...STAYS]:k==='nightlife'?['nightlife','culture']:[k],regions:rg});go('find');toast('Tap “+ Add to trip” on anything you like');return}
 if(d.unstay!==undefined){S.plan.stay=null;render(false);return}
 if(d.days){const n=S.plan.d.length+(+d.days);if(n<1||n>10)return;if(+d.days>0)S.plan.d.push([]);else{const last=S.plan.d.pop();S.plan.d[S.plan.d.length-1].push(...last)}if(S.q.arr){const x=new Date(S.q.arr+'T12:00');x.setDate(x.getDate()+S.plan.d.length-1);S.q.dep=x.toISOString().slice(0,10)}render(false);return}
 if(d.mv){const [i,j,dir]=d.mv.split(':').map(Number);const day=S.plan.d[i];const [x]=day.splice(j,1);day.splice(j+dir,0,x);render(false);return}
 if(d.rm){const [i,j]=d.rm.split(':').map(Number);S.plan.d[i].splice(j,1);render(false);return}
 if(d.findday){S.addDay=+d.findday;S.q.active=false;S.f=freshF({regions:S.q.region!=='all'?[S.q.region]:[],types:['tour','beach','eat','wellness','culture','nightlife']});go('find');toast(`Tap “+ Add to trip” to add to ${dayLabel(+d.findday)}`);return}
 if(d.cleartrip!==undefined){S.plan={stay:null,d:[[],[],[],[],[]]};S.trip='My Jamaica trip';render(false);return}
 if(d.loadtrip){const x=S.trips[+d.loadtrip];S.plan=JSON.parse(JSON.stringify(x.plan));S.trip=x.name;Object.assign(S.q,x.q||{});render(false);toast('Trip opened');return}
 if(d.consent!==undefined){S.consent=S.consent==='all'?'essential':'all';render(false);toast(S.consent==='all'?'Personalisation on (demo)':'Personalisation off. We won\'t remember your browsing.');return}
 if(d.cons){S.consent=d.cons;$('#consentbar')?.remove();toast(d.cons==='all'?'Thanks. Personalisation on (demo, nothing is tracked)':'Essential only. Nothing is remembered.');return}
 if(d.forget!==undefined){S.intent={searches:[],viewed:[],visits:1};render(false);toast('Browsing history cleared');return}
 if(d.pm){const k=d.pm,v=d.v;S.prof[k]=S.prof[k].includes(v)?S.prof[k].filter(x=>x!==v):[...S.prof[k],v];render(false);return}
 if(d.onb){const o=S.onb;$$('[data-o]').forEach(x=>o.d[x.dataset.o]=x.value);const a=$('#o_auth');if(a)o.d.auth=a.checked;if(+d.onb>0&&o.step===1&&!o.d.name){toast('Add your business name');return}if(+d.onb>0&&o.step===4&&!o.d.auth){toast('Confirm you\'re authorised to list this business');return}o.step+=+d.onb;render(false);document.getElementById('onboard')?.scrollIntoView();return}
 if(d.onbdemo!==undefined){S.onb.d={name:'Hibiscus House',cat:'boutique',region:'portland',town:'Port Antonio',web:'hibiscushouse.example',line:'Eight garden rooms above a quiet cove, ten minutes from the river.',svc:'Rooms, breakfast, river trips arranged with local guides.',am:['Breakfast included','Wi-Fi','Parking'],status:'Open and welcoming visitors',offer:'Fourth night free in September',ints:['Featured listing','Newsletter'],cn:'Ana Brown',cr:'Owner',ce:'ana@hibiscushouse.example',cp:'+1 876 555 0100',own:'Brown family',loc:'Yes'};render(false);return}
 if(d.oam||d.oint){const k=d.oam?'am':'ints',v=d.oam||d.oint;$$('[data-o]').forEach(x=>S.onb.d[x.dataset.o]=x.value);const a=S.onb.d[k]||[];S.onb.d[k]=a.includes(v)?a.filter(x=>x!==v):[...a,v];render(false);return}
 if(d.onbreset!==undefined){S.onb={step:1,d:{}};render(false);return}
 if(d.lead){['wedding','stay','group','corporate','concierge','tour','transport'].includes(d.lead)?wizStart(d.lead,d.to):leadModal(d.lead,d.to);return}
 if(d.wdemo!==undefined){const P=W.type==='corporate'?{company:'Northwind Studio',date:'October',guests:'30',region:'mobay'}:W.type==='wedding'?{date:'May next year',guests:'90',region:'negril',budget:'US$50,000–100,000'}:W.type==='group'?{date:'Late June',guests:'14',region:'ochi'}:{date:'12–16 March',guests:'2',region:'south'};Object.assign(W.d,{name:S.user?.name||'Maya',email:S.user?.email||'maya@example.com'},P);wiz();return}
 if(d.wnext!==undefined){if(W.step===1){wread();if(!/.+@.+\..+/.test(W.d.email||'')){toast('Add an email so members can reply');$('#w_email')?.focus();return}W.sel=W.to?[]:[]}if(W.step===2){W.sel=[...$$('[data-wsel]:checked')].map(x=>x.value);if(!W.sel.length){toast('Choose at least one member');return}}W.step++;wiz();return}
 if(d.wback!==undefined){if(W.step===2)W.sel=[...$$('[data-wsel]:checked')].map(x=>x.value);if(W.step===3){const m=$('#w_msg');if(m)W.d.msg=m.value}W.step--;wiz();return}
 if(d.wsend!==undefined){const m=$('#w_msg');if(m)W.d.msg=m.value;if(!$('#wOk').checked){toast('Tick the permission box to send');return}if($('#wNews')?.checked)S.comms.news=true;if(!S.user)S.user={email:W.d.email,name:W.d.name};S.leads.push({type:W.type,to:[...W.sel],data:{...W.d}});if(W.type==='concierge')S.m.concierge++;W.step=4;setMy();wiz();return}
 if(d.ad){const a=D.ads[d.ad];S.adclicks=(S.adclicks||0)+1;if(a.go){S.src='ad';go(a.go);toast(`Ad click: ${a.adv}, a member. It's a referral the member can see.`)}else toast(`Ad click (simulated). In production this opens ${a.adv}'s site. Nothing is tracked here.`);return}
 if(d.invtoggle!==undefined){S.inv=!S.inv;document.body.classList.toggle('inv',S.inv);render(false);toast(S.inv?'Ad inventory view on: placements are outlined across the site':'Ad inventory view off');return}
 if(d.joindemo!==undefined){$('#jEmail').value='alex@example.com';$('#jNews').checked=true;return}
 if(d.partner!==undefined){toast('The partnerships team would follow up (demo). Nothing was sent.');return}
 if(d.page3!==undefined){S.page=2}
 if(d.demolead!==undefined){$('#lN').value=S.user?.name||'Alex';$('#lE').value=S.user?.email||'alex@example.com';const m=$('#lM');if(m)m.value='We\'d love to hear what you can offer for our dates.';$('#lOk').checked=true;return}
 if(d.out){outModal(d.out);return}
 if(d.page){S.page=Math.max(0,Math.min(PAGES.length-1,S.page+ +d.page));swap(()=>render(false));return}
 if(t.id==='scan'){t.classList.add('go');S.src='qr';setTimeout(()=>go('story'),1100);return}
 if(d.src){S.src=d.src;render(false);return}
 if(d.port){S.port=d.port;render(false);return}
 if(d.step){S.step=+d.step;render(false);return}
 if(d.savetrip!==undefined){if(!S.user){regModal('trip')}else{saveTrip();render(false)}return}
 if(d.claim!==undefined){toast('Listing claimed (demo). Our team would be in touch to set it up.');return}
 if(d.reset!==undefined){S=fresh();setMy();go('home');toast('Demo reset');return}
 if(d.back!==undefined){history.length>1?history.back():go('find');return}
 if(d.go){closeModal();go(d.go);return}
});
document.addEventListener('change',e=>{const t=e.target;
 if(t.dataset.sort!==undefined){S.f.sort=t.value;render(false);return}
 if(t.dataset.mvday){const [i,j]=t.dataset.mvday.split(':').map(Number);const [x]=S.plan.d[i].splice(j,1);S.plan.d[+t.value].push(x);render(false);return}
 if(t.dataset.addday!==undefined){if(t.value){S.plan.d[+t.dataset.addday].push({id:t.value});render(false)}return}
 if(t.id==='pArr'||t.id==='pDep'){S.q[t.id==='pArr'?'arr':'dep']=t.value;const n=nights();if(n){const want=Math.min(10,n+1);while(S.plan.d.length<want)S.plan.d.push([]);while(S.plan.d.length>want){const last=S.plan.d.pop();S.plan.d[S.plan.d.length-1].push(...last)}}render(false);return}
 if(t.dataset.portal!==undefined){S.portalM=t.value;render(false);return}
 if(t.dataset.o){S.onb.d[t.dataset.o]=t.value;render(false);return}
 if(t.dataset.prof){S.prof[t.dataset.prof]=t.value;if(curView()==='my')render(false);snap();return}
 if(t.dataset.seg){S.seg[t.dataset.seg]=t.value;render(false);return}
});
document.addEventListener('input',e=>{if(e.target.id==='tripName'){S.trip=e.target.value;snap()}if(e.target.dataset.o){S.onb.d[e.target.dataset.o]=e.target.value}});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target;
 if(f.id==='tsearch'){const q=S.q;q.region=$('#sRegion').value;q.arr=$('#sArr').value;q.dep=$('#sDep').value;q.ad=+$('#sAd').value;q.ch=+$('#sCh').value;q.type=$('#sType').value;q.budget=$('#sBud').value.replace('all','any');q.rooms=+$('#sRooms').value;q.tb=$('#sTb').value.replace('all','any');if(q.arr&&q.dep&&q.dep<=q.arr){toast('Departure needs to be after arrival');return}runSearch();return}
 if(f.id==='qform'){S.f.q=$('#q').value.trim();if(S.consent==='all'&&S.f.q)S.intent.searches.push('“'+S.f.q+'”');render(false);return}
 if(f.id==='regForm'){S.user={email:$('#rEmail').value.trim(),name:$('#rName').value.trim()};S.comms.news=$('#rNews').checked;if($('#rSpon')?.checked)S.comms.sponsor=true;setMy();regStep2();return}
 if(f.id==='leadForm'){const to=f.dataset.to?[f.dataset.to]:[...f.querySelectorAll('input[name=to]:checked')].map(x=>x.value).slice(0,3);if(!to.length){toast('Choose at least one member');return}
  if(!S.user)S.user={email:$('#lE').value.trim(),name:$('#lN').value.trim()};if($('#lNews')?.checked)S.comms.news=true;S.leads.push({type:f.dataset.type,to});setMy();
  openModal(`<div class="kick">Enquiry sent · simulated</div><h2>Sent to ${esc(to.map(id=>L(id).name).join(', '))}</h2><p style="margin:8px 0 14px">They'll reply to you directly. Your details went only to ${to.length>1?'them':'this member'}; nothing goes to advertisers.</p><div class="rec"><span class="n">+${to.length}</span><span>Qualified lead${to.length>1?'s':''} recorded for ${to.length>1?'these members':'this member'}, shown in their monthly report.</span></div><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" data-go="my">See it in My Jamaica</button><button class="btn ghost" data-close>Keep browsing</button></div>`);return}
 if(f.id==='magJoin'){const v=$('#mEmail').value.trim();if(!S.user)S.user={email:v,name:''};else S.user.email=v;if($('#mNews').checked){S.comms.news=true;S.comms.offers=true}S.edition=true;setMy();render(false);toast('Digital edition on its way (demo). Nothing was sent.');return}
 if(f.id==='joinInline'){S.user={email:$('#jEmail').value.trim(),name:''};S.comms.news=$('#jNews').checked;S.comms.offers=$('#jNews').checked;setMy();regStep2();return}
 if(f.id==='footNews'){const v=$('#footEmail').value.trim();if(!v){toast('Add an email to join');return}if(!S.user)S.user={email:v,name:''};S.comms.news=true;$('#footEmail').value='';toast('You\'re on the list (demo). Nothing was sent.');setMy();return}
 if(f.id==='editor')return;
});
document.addEventListener('toggle',e=>{if(e.target.id==='fpanel')S.fopen=e.target.open},true);
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('[role=link][data-go]')){e.preventDefault();go(e.target.dataset.go);return}if(e.key==='Escape')closeModal();if(curView()==='magazine'&&(e.key==='ArrowRight'||e.key==='ArrowLeft')&&$('#ov').hidden){S.page=Math.max(0,Math.min(PAGES.length-1,S.page+(e.key==='ArrowRight'?1:-1)));swap(()=>render(false))}});
$('#ov').addEventListener('click',e=>{if(e.target.id==='ov')closeModal()});
const preview=()=>{const p=$('#preview');if(!p)return;const l={id:'x',name:$('#eName').value||'Your business',line:$('#eLine').value,cat:$('#eCat').value,region:$('#eReg').value,area:RG($('#eReg').value).name,int:[],art:$('#eCat').value};
 p.innerHTML=`<div class="kick" style="margin-bottom:8px">Live preview</div><div class="card">${art(l.cat)}<div class="t"><b>${esc(l.name)}</b><span class="meta">${esc(C(l.cat).name)} · ${esc(l.area)}</span><span class="ln">${esc(l.line)}</span>${$('#eOffer').value?`<span class="badge paid" style="margin-top:6px">${esc($('#eOffer').value)}</span>`:''}<span class="cf"><span class="badge free">JHTA member · free basic listing</span></span></div></div>`};

// ---------- routing ----------
const curView=()=>{const h=location.hash.slice(1)||'home';return h.split('-')[0]==='member'?'member':h.startsWith('itin-')?'itin':h};
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const swap=fn=>{if(document.startViewTransition&&!reduce){try{const v=document.startViewTransition(fn);v.ready.catch(()=>{});v.finished.catch(()=>{});v.updateCallbackDone.catch(()=>{})}catch(e){fn()}}else fn()};
const go=h=>{closeModal();if(location.hash.slice(1)===h)swap(()=>render(true));else location.hash=h};
const render=(top=true)=>{const h=location.hash.slice(1)||'home';let html;
 const y=scrollY;
 if(h.startsWith('member-'))html=V.member(h.slice(7));
 else if(h.startsWith('itin-'))html=V.itin(h.slice(5));
 else html=(V[h]||V.home)();
 const app=$('#app');app.innerHTML=html;if(top)app.firstElementChild?.classList.add('view-in');
 const nv=curView();$$('[data-nav]').forEach(b=>{if(b.dataset.nav===nv)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 if(top)scrollTo(0,0);else scrollTo(0,y);
 const ti=S.plan.d.flat().length+(S.plan.stay?1:0);if(ti&&!S.m._st){S.m.started++;S.m._st=1}if(!ti)S.m._st=0;if(CHECK.every(c=>checkDone(c[0]))&&!S.m._cp){S.m.completed++;S.m._cp=1}if(!CHECK.every(c=>checkDone(c[0])))S.m._cp=0;
 setMy();
 if(S.consent===null&&!$('#consentbar'))document.body.insertAdjacentHTML('beforeend','<div class="consentbar" id="consentbar" role="region" aria-label="Privacy choices"><p><b>Make Our Jamaica yours?</b> We can remember your searches and the places you look at to tailor recommendations. Marketing emails are asked for separately. <span class="note">Prototype: no tracking is installed.</span></p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn sm" data-cons="all">Allow personalisation</button><button class="btn sm ghost" data-cons="essential">Essential only</button></div></div>');
 document.body.classList.toggle('inv',!!S.inv);let ib=$('#invbar');if(S.inv&&!ib){document.body.insertAdjacentHTML('beforeend','<button class="invbar" id="invbar" data-invtoggle>Ad inventory view · turn off</button>')}else if(!S.inv&&ib)ib.remove();
};
if(V.board)document.querySelector('.foot .grid>div:last-child')?.insertAdjacentHTML('beforeend','<button data-go="board" style="color:#9fb3a7">Presentation team (private build)</button>');
addEventListener('hashchange',()=>{closeModal();swap(()=>render(true))});
addEventListener('claude:export',e=>e.detail.setRows('#app',D.listings.map(l=>({Name:l.name,Type:C(l.cat).name,Region:RG(l.region).name,Area:l.area,Description:l.line,Placement:l.featured?'Featured (paid example)':'Free basic listing'}))));

// ---------- hot reload state ----------
const snap=()=>{};
const hot=window.claude?.hot;
if(hot){hot.snapshot(()=>JSON.parse(JSON.stringify(S)));hot.ready(d=>{if(d&&d.saved)S=Object.assign(fresh(),d);render(true)})}else render(true);
}
