{
const D=window.OJ;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const L=id=>D.listings.find(x=>x.id===id);
const C=id=>D.cats.find(x=>x.id===id);
const RG=id=>D.regions.find(x=>x.id===id);

// ---------- state ----------
const fresh=()=>({saved:[],itin:{1:[],2:[],3:[]},trip:'My Jamaica trip',trips:[],user:null,prof:{int:[],regions:[],market:'',month:'',accom:'',party:''},comms:{news:false,offers:false,sponsor:false},leads:[],clicks:[],src:'site',f:{q:'',region:'all',cat:'all',int:'all'},member:'coral-finch',unlocked:[],port:'mobay',page:0,giveaway:false,guide:false,seg:{int:'Weddings & honeymoons',mkt:'United States',win:'Next 6 months'},step:0,inv:false,adclicks:0});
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
.filters{position:sticky;top:64px;z-index:5;background:rgba(248,244,233,.97);border-bottom:1px solid var(--line);padding:10px 0}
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
 const fy=S.prof.int.length||S.prof.regions.length;
 const wed=isWed();
 const stay=D.listings.filter(l=>['resort','boutique','villa'].includes(l.cat));
 const eat=D.listings.filter(l=>l.cat==='eat');
 const todo=D.listings.filter(l=>['tour','wellness','shop'].includes(l.cat));
 const cult=D.listings.filter(l=>l.cat==='culture');
 const feat=[L('tidewater'),L('lantern-cove'),L('coral-finch')];
 const offers=myOffers().slice(0,3);
 return `
 <section class="hero"><div class="ph"><img src="img/river.jpg" alt="River running through green Jamaican hills at golden hour"><span class="tag" style="z-index:2;top:80px;bottom:auto;left:auto;right:12px">Concept image</span></div>
  <div class="wrap in">
   <div class="kick" style="color:var(--gold)">${S.user?'Welcome back'+(S.user.name?', '+esc(S.user.name):''):'Stories, places and people, all year'}</div>
   <h1>Find your Jamaica.</h1>
   <p class="sub">Where to stay, eat and explore, chosen by the people who live here. Every listing links straight to the business itself.</p>
   <form class="search" id="hsearch">
    <label>Where<select id="hsRegion">${opt(D.regions.map(r=>[r.id,r.name]),S.f.region,'Anywhere in Jamaica')}</select></label>
    <label>Interested in<select id="hsInt">${opt(D.interests.map(i=>[i,i]),S.f.int,'Everything')}</select></label>
    <label>Looking for<select id="hsCat">${opt(D.cats.map(c=>[c.id,c.name]),S.f.cat,'Any type')}</select></label>
    <button class="btn gold" type="submit">Search</button>
   </form>
   <div class="quick">${['Beaches','Food & drink','Weddings & honeymoons','Music & culture','Adventure'].map(i=>`<button data-int="${esc(i)}">${esc(i)}</button>`).join('')}<button data-go="day">Here for the day?</button></div>
  </div></section>
 ${S.user?'':`<section class="joinband"><div class="wrap"><div><div class="kick">My Jamaica · free</div><h2>Your Jamaica starts here.</h2><p style="color:var(--mute);margin-top:8px;max-width:30em">Insider guides, member offers and a trip planner that remembers what you love.</p><div class="jperks"><span>Save places and itineraries</span><span>Exclusive member offers</span><span>The South Coast guide</span></div></div>
  <form id="joinInline"><input type="email" id="jEmail" placeholder="you@example.com" aria-label="Email address" required><button class="btn" type="submit">Join My Jamaica, free</button><label class="ck"><input type="checkbox" id="jNews"><span>Yes, send me travel inspiration and member offers. Optional; unsubscribe any time.</span></label><p class="note" style="grid-column:1/-1">Prototype: nothing is sent or stored. <button class="lnk" type="button" data-joindemo style="padding:0;min-height:0;font-size:13px">Use demo traveler</button></p></form></div></section>`}

 <section class="foryou"><div class="wrap">
  <div class="head"><div><div class="kick">${fy?'Picked for you':'Make it yours'}</div>
   <h2>${fy?(wed?'For your Jamaica wedding':'Your Jamaica, so far'):'What do you love?'}</h2>
   ${fy?`<p class="note" style="font-size:15px;margin-top:4px">Because you chose: ${esc([...S.prof.int,...S.prof.regions.map(r=>RG(r).name)].join(', '))}. <button class="lnk" data-go="my" style="padding:0;min-height:0">Change</button></p>`:''}</div>
   <div class="chips" id="likeChips">${D.interests.map(i=>`<button class="chip" data-like="${esc(i)}" aria-pressed="${S.prof.int.includes(i)}">${esc(i)}</button>`).join('')}</div></div>
  ${fy?`<div class="rail">${(wed?D.listings.filter(l=>l.wed).concat(recs(6).filter(l=>!l.wed)).slice(0,6):recs(6)).map(l=>card(l)).join('')}</div>
   ${wed?`<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px"><button class="btn" data-lead="wedding">Get matched with venues and planners</button><button class="btn ghost" data-go="itin-honeymoon">See the honeymoon itinerary</button></div>`:''}`
  :`<p class="note" style="font-size:15px">Tap a few and this section changes to suit you. No account needed.</p>`}
 </div></section>

 <section class="wrap sec"><div class="sh"><div><h2>Explore by region</h2><p>Seven ways to see the island, from the airport city to the coffee hills.</p></div></div>
  <div class="rail">${D.regions.map(r=>`<button class="region" data-region="${r.id}"><div class="ph"><img src="img/${r.img}" alt="" style="object-position:${r.pos}"></div><span><b>${esc(r.name)}</b><i>${esc(r.line)}</i></span></button>`).join('')}</div></section>

 <section class="wrap"><div class="openbar"><b class="n">${D.listings.length}</b><div><b style="font-family:var(--serif);font-weight:400;font-size:22px;color:var(--g)">Open and welcoming visitors</b><p class="note" style="font-size:15px">In production, members confirm what they're ready to offer before it's shown here. In this prototype, every business is a fictional example.</p></div><button class="btn ghost" data-go="find">See what's open</button></div></section>

 <section class="wrap sec"><div class="sh"><div><h2>Where to stay</h2><p>Major resorts, independent hotels, guesthouses and villas.</p></div><button class="lnk" data-cat="boutique">All stays →</button></div>
  <div class="rail">${stay.map(l=>card(l)).join('')}</div></section>

 <section class="wrap">${slot('home-billboard','bb','air')}</section>

 <section class="wrap sec"><div class="sh"><div><h2>Where to eat and drink</h2></div><button class="lnk" data-cat="eat">All food and drink →</button></div>
  ${takeover('bev','Eat and drink')}
  <div class="rail">${eat.map(l=>card(l)).join('')}</div></section>

 <section class="wrap sec"><div class="sh"><div><h2>Things to do</h2><p>Rivers, trails, spas and the people who make things by hand.</p></div><button class="lnk" data-cat="tour">All experiences →</button></div>
  <div class="rail">${todo.map(l=>card(l)).join('')}</div></section>

 <section class="wedband"><div class="ph"><img src="img/sunset.jpg" alt="Palm trees against a sunset sky"><span class="tag">Concept image</span></div>
  <div class="t"><span class="badge">Sponsored guide · example</span><h2>Weddings and celebrations</h2><p style="color:#d9e1d6;max-width:30em">Clifftop vows, garden receptions and honeymoons that start the morning after. Venues, planners and hosts, in one place.</p>
  <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn gold" data-go="weddings">Plan a Jamaica wedding</button><button class="btn line" data-lead="wedding">Get matched</button></div>
  <span class="note" style="color:var(--lime)">Weddings and honeymoons presented by Bluewing Air · fictional advertiser.</span></div></section>

 <section class="wrap sec"><div class="sh"><div><h2>Culture, music and nightlife</h2><p>Small rooms, big sound, and the artists behind them.</p></div><button class="lnk" data-go="events">Culture and events →</button></div>
  <div class="rail">${cult.map(l=>card(l)).join('')}${card(L('rum-room'))}${card(L('breadfruit'))}</div></section>

 <section class="wrap sec"><div class="sh"><div><h2>Featured local businesses</h2><p>Members who bought a featured placement. Always marked.</p></div></div>
  <div class="feat3">${feat.map((l,i)=>card(l,{label:i<2})).join('')}</div></section>

 <section class="band"><div class="wrap"><div class="sh"><div><h2>Seasonal experiences and offers</h2><p>From members, for Our Jamaica readers. ${S.prof.int.length?'Matched to what you told us.':'Tell us what you like and these get more relevant.'}</p></div></div>
  <div class="offers">${offers.map(o=>offerCard(o,true)).join('')}</div>
  <p class="note" style="color:#9fb3a7;margin-top:14px">Sample member offers, fictional.</p></div></section>

 <section class="wrap">${slot('home-leaderboard','lb','fin')}</section>
 <section class="wrap sec"><div class="sh"><div><h2>Curated weekend itineraries</h2><p>Plans you can save, change and take with you.</p></div><button class="lnk" data-go="itineraries">All itineraries →</button></div>
  <div class="rail">${D.itins.map(itinCard).join('')}</div></section>

 <section class="band" style="background:var(--g2)"><div class="wrap mag">
  <button class="cover" data-go="magazine" aria-label="Open the annual edition"><span class="mast">Our Jamaica</span><span class="ed">The commemorative annual edition</span><div class="ph"><img src="img/cover.jpg" alt="Cliffs and turquoise sea"></div><span class="lines"><span>A weekend on the South Coast</span><span>Concept cover</span></span></button>
  <div><div class="kick" style="color:var(--gold)">The annual edition</div><h2>The magazine, and every place in it.</h2><p style="color:#cfd8cc;margin:14px 0 22px;max-width:34em">A commemorative edition built around Jamaican hospitality. Every story links to the members in it, and a QR code on the page opens the same guide on your phone.</p>
  <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn gold" data-go="magazine">Read the digital edition</button><button class="btn line" data-go="story">Read the South Coast story</button></div></div>
 </div></section>

 <section class="wrap sec"><div class="join">
  <div><div class="kick">My Jamaica · free</div><h2>Plan it, save it, come back to it.</h2>
   <div class="perks"><div><b>Save anything</b><span>Stays, tables, trails and itineraries</span></div><div><b>Build your days</b><span>Drop saves into a day-by-day plan</span></div><div><b>Offers that fit</b><span>Member offers matched to your trip</span></div><div><b>Guides to keep</b><span>The South Coast guide, and more each season</span></div></div>
   <div style="display:flex;gap:10px;flex-wrap:wrap">${S.user?`<button class="btn" data-go="my">Open My Jamaica</button>`:`<button class="btn" data-reg="join">Create My Jamaica, free</button>`}<button class="btn ghost" data-reg="guide">Get the South Coast guide</button></div>
   <p class="note" style="margin-top:10px">Browse and save without an account. Marketing emails only if you say yes.</p></div>
  <div class="phone"><div class="scr">${miniMy()}</div></div>
 </div>
 <div class="give"><span class="badge">Sponsored giveaway · example</span><div><b style="font-family:var(--serif);font-weight:400;font-size:24px;color:var(--g)">Win a South Coast weekend for two</b><p class="note" style="font-size:15px">How a sponsor-funded giveaway would look. Illustrative only: no real prize, no entries collected.</p></div><button class="btn" data-reg="giveaway">${S.giveaway?'You\'re entered (demo)':'Enter (demo)'}</button></div>
 </section>
 <section class="wrap sec"><div class="box" style="display:flex;gap:16px;justify-content:space-between;align-items:center;flex-wrap:wrap"><div><b style="font-family:var(--serif);font-weight:400;font-size:24px;color:var(--g)">Planning for a group?</b><p class="note" style="font-size:15px">Family reunions, retreats and company trips. Tell us once and we'll pass it to the members you choose.</p></div><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn ghost" data-lead="group">Group travel</button><button class="btn ghost" data-lead="corporate">Corporate retreat</button></div></div></section>`;
};
const offerCard=(o,dark)=>{const m=L(o.m);const un=S.unlocked.includes(o.id);return `<div class="offer"${dark?'':''}><span class="badge paid">Member offer · sample</span><h3>${esc(o.t)}</h3><p class="note" style="font-size:15px">${esc(o.d)}</p>${un?`<span class="code">OJ-${o.id.toUpperCase()}-DEMO</span><button class="lnk" data-go="member-${m.id}" style="text-align:left">Use it with ${esc(m.name)} →</button>`:`<button class="btn sm" data-unlock="${o.id}">Unlock offer</button>`}</div>`};
const itinCard=i=>`<button class="itin" data-go="${i.go||'itin-'+i.id}"><div class="ph"><img src="img/${i.img}" alt=""></div><span>${i.sp?'<em class="badge">Sponsored itinerary</em>':''}<b>${esc(i.t)}</b><i style="font-style:normal;color:#dfe6da;font-size:14px">${esc(i.d)}</i></span></button>`;
const miniMy=()=>`<div style="background:var(--g);color:var(--cream);padding:18px 16px"><div style="font-family:var(--serif);font-size:24px">My Jamaica</div><div style="font-size:12px;color:var(--gold)">${S.saved.length} saved · ${[1,2,3].reduce((a,d)=>a+S.itin[d].length,0)} planned</div></div>
 <div style="padding:12px 14px;display:grid;gap:8px">${(S.saved.length?S.saved.map(L):[L('coral-finch'),L('pepperleaf'),L('blue-canoe')]).slice(0,4).map((l,i)=>`<div style="display:grid;grid-template-columns:56px 1fr;gap:10px;align-items:center;background:var(--paper);border:1px solid var(--line);padding:6px"><div style="height:44px">${l.img?`<div class="ph" style="height:44px"><img src="img/${l.img}" alt=""></div>`:art(l.art||l.cat)}</div><div style="font-size:13px"><b style="font-family:var(--serif);font-weight:400;font-size:15px;color:var(--g)">${esc(l.name)}</b><br>Day ${i%3+1}</div></div>`).join('')}
 <div style="background:var(--sand);padding:10px;font-size:12px"><b>Offer for you</b><br>${esc(myOffers()[0].t)}</div>${S.saved.length?'':'<p class="note" style="font-size:11px">Example. Your saves appear here.</p>'}</div>`;

V.find=()=>{const f=S.f;
 const list=D.listings.filter(l=>(f.region==='all'||l.region===f.region)&&(f.cat==='all'||l.cat===f.cat)&&(f.int==='all'||l.int.includes(f.int))&&(!f.q||(l.name+' '+l.line+' '+l.area+' '+C(l.cat).name).toLowerCase().includes(f.q.toLowerCase())));
 const feat=list.filter(l=>l.featured),rest=list.filter(l=>!l.featured);
 const sp=f.cat==='eat'?takeover('bev','Eat and drink'):f.cat==='wedding'?takeover('air','Weddings and honeymoons'):'';
 return `<div class="phead"><div class="wrap"><div class="kick" style="color:var(--gold)">Member marketplace</div><h1>Stay, eat and do</h1><p>Filter by region, type and interest. Every listing links to the business's own site. Our Jamaica doesn't take bookings or charge commission on them.</p></div></div>
 <div class="filters"><div class="wrap">
  <form class="qbox" id="qform"><input type="text" id="q" placeholder="Search by name, place or thing to do" value="${esc(f.q)}" aria-label="Search"><button class="btn sm" type="submit">Search</button></form>
  <div class="frow"><span>Region</span>${[['all','All regions'],...D.regions.map(r=>[r.id,r.name])].map(([v,t])=>`<button class="chip" data-f="region" data-v="${v}" aria-pressed="${f.region===v}">${esc(t)}</button>`).join('')}</div>
  <div class="frow"><span>Type</span>${[['all','Everything'],...D.cats.map(c=>[c.id,c.name])].map(([v,t])=>`<button class="chip" data-f="cat" data-v="${v}" aria-pressed="${f.cat===v}">${esc(t)}</button>`).join('')}</div>
  <div class="frow"><span>Interest</span>${[['all','Any'],...D.interests.map(i=>[i,i])].map(([v,t])=>`<button class="chip" data-f="int" data-v="${esc(v)}" aria-pressed="${f.int===v}">${esc(t)}</button>`).join('')}</div>
 </div></div>
 <div class="wrap" style="padding-top:20px">${sp}
  <p class="note" style="font-size:15px;margin-bottom:14px">${list.length} ${list.length===1?'place':'places'}${f.region!=='all'?' in '+esc(RG(f.region).name):''}${f.q?' matching “'+esc(f.q)+'”':''} ${(f.region!=='all'||f.cat!=='all'||f.int!=='all'||f.q)?'· <button class="lnk" data-clear style="min-height:0;padding:0">Clear filters</button>':''}</p>
  <div class="grid">${list.length?feat.map(l=>card(l,{wide:feat.length===1})).join('')+rest.map((l,i)=>card(l)+(i===3?`<div style="display:grid;place-items:center">${slot('marketplace-infeed','mpu','exp')}</div>`:'')).join(''):'<div class="empty">No sample members match that yet. Try another region or clear the filters.</div>'}</div>
  <p class="note" style="margin-top:20px">All businesses are fictional examples. Featured cards are paid placements and always marked; basic listings are free for eligible JHTA members.</p></div>`;
};

const LEADNAME={stay:'Hotel enquiry',wedding:'Wedding enquiry',group:'Group travel enquiry',corporate:'Corporate retreat enquiry',tour:'Tour or experience enquiry',table:'Table or group dinner enquiry',event:'Event enquiry'};
V.member=id=>{const l=L(id)||L('coral-finch');S.member=l.id;const reg=RG(l.region);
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
  <div class="chips"><span class="badge free">${l.featured?'JHTA member':'JHTA member · free basic listing'}</span><span class="badge open">Open to visitors</span>${l.featured?'<span class="badge paid">Featured · paid example</span>':''}${l.story?'<span class="badge free">In the annual edition</span>':''}</div>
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
V.magazine=()=>{const p=Math.min(S.page,PAGES.length-1);return `<div class="phead" style="padding-bottom:10px"><div class="wrap"><div class="kick" style="color:var(--gold)">The commemorative annual edition · Digital preview</div><h1>Our Jamaica, the magazine</h1><p>Turn the pages. Anything that glows is a link to the members and guides inside.</p><div style="margin-top:14px" data-inv><i class="invtag">Digital edition sponsorship</i><span class="badge">Digital edition sponsor</span> <span style="color:#cfd8cc;font-size:14px">Presented by <b style="color:var(--cream)">Harbour &amp; Hill Bank</b> · fictional advertiser</span></div></div></div>
 <div class="flip"><div class="wrap"><div class="book" id="book">${PAGES[p]()}</div>
 <div class="pager"><button class="btn line sm" data-page="-1" ${p===0?'disabled':''} aria-label="Previous spread">←</button><span>Spread ${p+1} of ${PAGES.length}</span><button class="btn line sm" data-page="1" ${p===PAGES.length-1?'disabled':''} aria-label="Next spread">→</button></div>
 <p class="note" style="text-align:center;color:#9fb3a7;margin-top:10px">Editorial mockup · concept images · fictional businesses · sample QR. Print run and distribution depend on funding.</p></div></div>`};

V.itineraries=()=>`<div class="phead"><div class="wrap"><div class="kick" style="color:var(--gold)">Itineraries</div><h1>Plans you can borrow</h1><p>Weekend and week-long plans from the people who live here. Save one and change it in My Jamaica.</p></div></div>
 <div class="wrap sec"><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(260px,1fr))">${D.itins.map(itinCard).join('')}</div></div>`;
V.itin=id=>{const i=D.itins.find(x=>x.id===id)||D.itins[1];return `<div class="shero" style="height:min(50vh,440px)"><img src="img/${i.img}" alt="" style="view-transition-name:none"><div class="cap"><div class="wrap">${i.sp?'<span class="badge">Sponsored itinerary · example</span>':'<div class="kick" style="color:var(--gold)">Itinerary</div>'}<h1>${esc(i.t)}</h1><p class="dek">${esc(i.d)}</p></div></div></div>
 <div class="wrap sec">${i.sp?sponsorTag(i.sp):''}<div class="days">${i.days.map(([t,ids])=>`<div class="day"><h3>${esc(t)}</h3><ul>${ids.map(id=>`<li><button data-go="member-${id}" style="color:var(--g);font-weight:600;text-align:left">${esc(L(id).name)}</button><span class="note">${esc(L(id).area)}</span></li>`).join('')}</ul></div>`).join('')}</div>
 <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:20px"><button class="btn" data-saveall="${i.id}">Save this itinerary to My Jamaica</button><button class="btn ghost" data-go="itineraries">More itineraries</button></div>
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

V.my=()=>{const pr=S.prof;const filled=[S.user,pr.int.length,pr.regions.length,pr.month,pr.market,pr.accom].filter(Boolean).length;const pct=Math.round(filled/6*100);
 const next=!S.user?null:!pr.int.length?['int','What do you love most?']:!pr.month?['month','When are you thinking of travelling?']:!pr.market?['market','Where will you be travelling from?']:!pr.accom?['accom','What kind of place do you like to stay in?']:!pr.regions.length?['regions','Any regions you have your heart set on?']:null;
 const days=[1,2,3];
 return `<div class="myhead"><div class="wrap" style="display:flex;justify-content:space-between;gap:20px;align-items:end;flex-wrap:wrap"><div><div class="kick" style="color:var(--gold)">${S.user?'Signed in as '+esc(S.user.email)+' (demo)':'Free · no account needed to browse'}</div><h1>My Jamaica</h1><p style="color:#cfd8cc;margin-top:8px;max-width:36em">${S.user?'Your saves, plans, offers and preferences in one place.':'Save places and plan your days now. Create My Jamaica to keep them, get matched offers and pick up where you left off on any device.'}</p></div>
  ${S.user?'':'<button class="btn gold" data-reg="join">Create My Jamaica, free</button>'}</div></div>
 <div class="wrap mygrid"><div>
  ${next?`<div class="panel" style="background:var(--sand);border-color:#e3cf9d"><div class="kick">One more thing · optional</div><h2>${next[1]}</h2>${profField(next[0])}<p class="note" style="margin-top:8px">It helps us show you the right places and offers. Skip it if you like.</p></div>`:''}
  <div class="panel"><h2>Saved (${S.saved.length})</h2>${S.saved.length?S.saved.map(id=>{const l=L(id);const d=days.find(x=>S.itin[x].includes(id))||'';return `<div class="minicard">${l.img?`<div class="ph"><img src="img/${l.img}" alt=""></div>`:art(l.art||l.cat)}<div><button data-go="member-${id}" style="all:unset;cursor:pointer"><b>${esc(l.name)}</b></button><span class="note" style="display:block">${esc(C(l.cat).name)} · ${esc(l.area)}</span></div><div style="display:flex;gap:6px;align-items:center"><select data-day="${id}" aria-label="Add ${esc(l.name)} to a day"><option value="">Add to day</option>${days.map(x=>`<option value="${x}"${d==x?' selected':''}>Day ${x}</option>`).join('')}</select><button class="save" style="position:static" data-save="${id}" aria-pressed="true" aria-label="Remove">${heart}</button></div></div>`}).join(''):`<p class="note" style="font-size:15px">Nothing saved yet. Tap the heart on any place, or <button class="lnk" data-go="find" style="padding:0;min-height:0">start exploring</button>.</p>`}</div>
  <div class="panel"><div style="display:flex;justify-content:space-between;gap:12px;align-items:center;flex-wrap:wrap"><h2>Itinerary</h2><input type="text" id="tripName" value="${esc(S.trip)}" aria-label="Trip name" style="max-width:280px"></div>
   <div class="days" style="margin-top:12px">${days.map(x=>`<div class="day"><h3>Day ${x}</h3><ul>${S.itin[x].map(id=>`<li><button data-go="member-${id}" style="all:unset;cursor:pointer;font-weight:600;color:var(--g)">${esc(L(id).name)}</button><button data-unday="${x}:${id}" aria-label="Remove from day">×</button></li>`).join('')||'<li style="background:none;padding:0" class="note">Add saved places to this day</li>'}</ul></div>`).join('')}</div>
   <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px"><button class="btn sm" data-savetrip>Save this trip</button><button class="btn sm ghost" data-go="itineraries">Borrow an itinerary</button></div>
   ${S.trips.length?`<h3 style="font-size:20px;color:var(--g);margin-top:18px">Upcoming trips</h3>${S.trips.map(t=>`<div class="lead"><b>${esc(t.name)}</b> · ${t.n} places${t.month?' · '+esc(t.month):''}</div>`).join('')}`:''}</div>
  <div class="panel"><h2>Offers for you</h2><div class="offers" style="grid-template-columns:repeat(auto-fill,minmax(220px,1fr))">${myOffers().slice(0,3).map(o=>offerCard(o)).join('')}</div></div>
  <div class="panel"><h2>Your enquiries</h2>${S.leads.length?S.leads.map(x=>`<div class="lead"><b>${esc(LEADNAME[x.type]||'Enquiry')}</b> to ${esc(x.to.map(id=>L(id)?.name||'Our Jamaica events team').join(', '))} <span class="note">· sent just now (simulated). They'll reply to you directly.</span></div>`).join(''):'<p class="note" style="font-size:15px">When you enquire with a member, it appears here.</p>'}</div>
 </div><div>
  <div class="panel"><h2>Your profile</h2><div class="meter"><i style="width:${pct}%"></i></div><p class="note">${pct}% complete · everything here is optional</p>
   <h3 style="font-size:18px;color:var(--g);margin:16px 0 8px">Interests</h3>${profField('int')}
   <h3 style="font-size:18px;color:var(--g);margin:16px 0 8px">Regions</h3>${profField('regions')}
   <div class="f" style="margin-top:14px"><label class="note" for="pmonth" style="font-weight:700;color:var(--g2)">Travel month</label>${profField('month')}</div>
   <div class="f" style="margin-top:10px"><label class="note" for="pmarket" style="font-weight:700;color:var(--g2)">Travelling from</label>${profField('market')}</div>
   <div class="f" style="margin-top:10px"><label class="note" for="paccom" style="font-weight:700;color:var(--g2)">Places to stay</label>${profField('accom')}</div>
  </div>
  <div class="panel"><h2>Messages from us</h2>${comms()}<p class="note" style="margin-top:10px">Separate from enquiries: members only get your details when you send them an enquiry. Advertisers never receive your details.</p><button class="lnk" data-go="privacy">Privacy and preferences →</button><details style="margin-top:10px"><summary class="lnk" style="cursor:pointer">See a sample newsletter</summary><div style="margin-top:10px">${newsletter()}</div></details></div>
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
 <div class="wrap sec"><div class="sh"><div><h2>Updating your listing takes minutes</h2><p>Edit on the left, see it on the right. In production, our team helps you set up and checks what goes live.</p></div></div>
  <div class="editor"><form class="panel" id="editor" style="margin:0"><div class="f"><label for="eName">Business name</label><input type="text" id="eName" value="Your business name"></div><div class="f"><label for="eLine">One line about you</label><input type="text" id="eLine" value="What makes a visit special, in a sentence."></div><div class="row2"><div class="f"><label for="eCat">Type</label><select id="eCat">${D.cats.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select></div><div class="f"><label for="eReg">Region</label><select id="eReg">${D.regions.map(r=>`<option value="${r.id}">${esc(r.name)}</option>`).join('')}</select></div></div><div class="f"><label for="eOffer">Current offer (optional)</label><input type="text" id="eOffer" value=""></div><p class="note">Prototype: nothing is saved or sent.</p></form>
  <div id="preview" style="max-width:420px"></div></div></div>
 <div class="wrap sec"><div class="sh"><div><h2>Enquiries, straight to you</h2><p>Travelers who ask you something directly. Fictional examples.</p></div></div>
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
  <div class="plans" style="grid-template-columns:repeat(5,minmax(0,1fr))">${[['In print','A full page in the annual edition, with a QR code','magazine',1],['On the website','Display ads on beach and wedding pages','find'],['In an itinerary','Day one of the Negril long weekend','itin-negril-long'],['On its listing','A featured listing that sends travelers to its own site','member-lantern-cove'],['In an audience campaign','Video and mobile to opted-in beach and honeymoon travelers','board']].map(([t,d,g,pg])=>`<div class="planc"><h3>${t}</h3><p class="note" style="font-size:15px">${d}</p><button class="lnk" data-go="${g}"${pg?' data-page3':''} style="text-align:left">See it →</button></div>`).join('')}</div>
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

// board
const months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const reg=[1600,2900,4400,6000,7700,9500,11400,13500,15800,18400,21500,24850];
const line=(arr,w=600,h=200)=>{const mx=Math.max(...arr);const pts=arr.map((v,i)=>[i*(w/(arr.length-1)),h-8-(v/mx)*(h-24)]);return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" style="width:100%;height:180px;display:block"><path d="M${pts.map(p=>p.join(' ')).join(' L')} L${w} ${h} L0 ${h}Z" fill="#c9a24a" opacity=".22"/><path d="M${pts.map(p=>p.join(' ')).join(' L')}" fill="none" stroke="#c9a24a" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>`};
const bars=(rows,unit='%')=>{const mx=Math.max(...rows.map(r=>r[1]));return rows.map(([k,v])=>`<div class="bar"><span>${esc(k)}</span><i style="width:${v/mx*100}%"></i><span>${typeof v==='number'&&unit!=='%'?v.toLocaleString('en-US'):v+unit}</span></div>`).join('')};
const JOURNEY=[
 ['Connected TV','Before the trip','A 15-second film runs on streaming TV in a source market, ending on the Our Jamaica guide.',()=>`<div class="tv"><div class="ph"><img src="img/river.jpg" alt=""></div><div class="pl"><i>▶</i></div><span class="cap2">Find your Jamaica.</span></div><p class="note" style="margin-top:6px">Video concept, not a live placement</p>`],
 ['Mobile ad','Days later','The same traveler sees a mobile ad for the South Coast weekend.',()=>`<div class="mphone"><div class="scr"><div style="padding:10px;font-size:11px;color:var(--mute)">News article text…</div><div style="margin:8px;background:var(--g);color:var(--cream)"><div class="ph" style="height:110px"><img src="img/coast-wide.jpg" alt=""></div><div style="padding:10px;font-family:var(--serif);font-size:16px">A weekend on the South Coast<div style="font-family:var(--sans);font-size:11px;color:var(--gold);margin-top:4px">Plan it with Our Jamaica · Ad</div></div></div><div style="padding:10px;font-size:11px;color:var(--mute)">More article text…</div></div></div>`],
 ['Sponsored editorial','Reading','They read a labelled sponsored story on the platform.',()=>`<div class="box"><span class="badge">Sponsored · example</span><h3 style="margin-top:8px">Getting married in Jamaica</h3><p class="note">Presented by a partner. Placeholder.</p><div class="ph" style="height:140px;margin-top:8px"><img src="img/sunset.jpg" alt=""></div></div>`],
 ['Landing page','Planning','The guide opens with members filtered to what they came for.',()=>`<div class="box"><div class="kick">South Coast · 3 places</div>${['coral-finch','pepperleaf','blue-canoe'].map(id=>`<div class="lead">${esc(L(id).name)}</div>`).join('')}</div>`],
 ['Save','Planning','They save Coral Finch to My Jamaica and create a free profile, with marketing opt-in.',()=>`<div class="box"><div style="display:flex;gap:10px;align-items:center"><span class="save" style="position:static" aria-hidden="true" data-x="1">${heart}</span><b style="font-family:var(--serif);font-weight:400;font-size:22px;color:var(--g)">Saved to My Jamaica</b></div><p class="note" style="margin-top:8px">✓ Travel inspiration: yes · Partner offers: no</p></div>`],
 ['Direct referral','Booking',"They click through to the member's own site. Tagged as a referral, not a booking.",()=>`<div class="box"><div class="urlbar" style="margin:-20px -20px 14px"><i></i><i></i><i></i><span>coralfinch.example · member's own site (simulated)</span></div><div class="rec" style="margin:0"><span class="n">+1</span><span>Referral recorded for Coral Finch</span></div></div>`],
 ['Follow-up offer','After the stay','Months later, an opted-in traveler gets a return-stay offer. Only because they said yes.',()=>`<div class="mphone"><div class="scr"><div style="background:var(--g);color:var(--cream);padding:12px;font-family:var(--serif);font-size:18px">Our Jamaica</div><div style="padding:12px"><b style="font-family:var(--serif);font-weight:400;font-size:18px;color:var(--g)">Come back to Treasure Beach</b><p style="font-size:12px;margin-top:6px">Coral Finch has a third-night offer for returning guests this spring.</p><div style="background:var(--g);color:var(--cream);padding:8px;text-align:center;margin-top:10px;font-size:12px">See the offer</div><p style="font-size:10px;color:var(--mute);margin-top:10px">You're getting this because you opted in. Unsubscribe any time.</p></div></div></div>`]
];
const segSize=()=>{const base={'Weddings & honeymoons':2140,'Food & drink':5320,'Beaches':7810,'Music & culture':3460,'Adventure':2980,'Wellness':2210,'Family':4120,'Luxury':3050}[S.seg.int]||2000;const m={'United States':.52,'Canada':.18,'United Kingdom':.14,'All markets':1}[S.seg.mkt];const w={'Next 3 months':.35,'Next 6 months':.6,'Any time':1}[S.seg.win];return Math.round(base*m*w/10)*10};
V.board=()=>`<div class="phead" style="background:#071d16"><div class="wrap"><div class="kick" style="color:var(--gold)">Presentation team · not part of the public site</div><h1>Our Jamaica, behind the scenes</h1><p>An illustrative dashboard for JHTA leadership. <b style="color:var(--gold)">All figures are fictional demonstration data</b>, not actual or projected performance.</p><div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px"><button class="btn gold sm" data-invtoggle>${S.inv?'Hide':'Show'} ad inventory across the site</button><button class="btn line sm" data-go="advertise">Advertise and partner page</button></div></div></div>
 <nav class="subnav"><div class="wrap">${[['b-dash','Dashboard'],['b-aud','Audience'],['b-journey','Campaign journey'],['b-camp','Advertiser campaign'],['b-act','Audience activation'],['b-grow','How it grows'],['b-part','The partnership']].map(([h,t])=>`<a href="#board" data-jump="${h}">${t}</a>`).join('')}</div></nav>
 <div class="wrap">
 <section class="sec" id="b-dash"><div class="sh"><div><h2>Audience intelligence</h2><p>A sample month, twelve months after launch. Fictional demonstration figures, not actual performance or forecasts.</p></div><span class="badge dark">Demonstration data</span></div>
  <div class="kpis"><div class="kpi big"><span>Registered community members</span><b>24,850</b><div>${line(reg)}</div><em>+3,350 this month · audience growth</em></div>
   <div class="kpi"><b>18,420</b><span>Permissioned email subscribers</span><em>74% of members opted in</em></div><div class="kpi"><b>8,460</b><span>Referrals to member businesses</span></div>
   <div class="kpi"><b>1,275</b><span>Qualified enquiries to members</span></div><div class="kpi"><b>96.5k</b><span>Website visits this month</span></div></div>
  <div class="live"><div style="grid-column:1/-1"><span class="badge">This demo session, live</span></div><div><b>${S.user?1:0}</b><span>Registrations</span></div><div><b>${S.saved.length}</b><span>Saves</span></div><div><b>${S.leads.reduce((a,x)=>a+x.to.length,0)}</b><span>Leads routed to members</span></div><div><b>${S.clicks.length}</b><span>Referrals to members</span></div><div><b>${S.unlocked.length}</b><span>Offers unlocked</span></div></div>
  <div class="dgrid">
   <div class="box"><h3>Popular regions</h3>${bars([['South Coast',24],['Montego Bay',21],['Negril & West',18],['Ocho Rios',15],['Kingston',12],['Portland',10]])}</div>
   <div class="box"><h3>Popular categories</h3>${bars([['Boutique stays',27],['Restaurants',22],['Tours',19],['Resorts',14],['Weddings',10],['Culture',8]])}</div>
   <div class="box"><h3>Sponsored content engagement</h3><table><thead><tr><th>Placement</th><th class="n">Views</th><th class="n">Clicks to members</th></tr></thead><tbody><tr><td>Weddings guide</td><td class="n">14,200</td><td class="n">930</td></tr><tr><td>Negril itinerary</td><td class="n">9,800</td><td class="n">610</td></tr><tr><td>Rum &amp; Kitchen series</td><td class="n">7,400</td><td class="n">380</td></tr></tbody></table></div>
   <div class="box"><h3>Campaign performance</h3><table><thead><tr><th>Campaign</th><th class="n">Guide visits</th><th class="n">Sign-ups</th></tr></thead><tbody><tr><td>South Coast, video and mobile</td><td class="n">21,300</td><td class="n">1,140</td></tr><tr><td>Weddings, social</td><td class="n">8,900</td><td class="n">620</td></tr><tr><td>Day visitors, on-island mobile</td><td class="n">6,200</td><td class="n">180</td></tr></tbody></table></div>
   <div class="box"><h3>Member participation</h3>${bars([['Listings live',214],['Updated in 30 days',138],['With offers',61],['With paid promotion',23]],'')}</div>
   <div class="box"><h3>Offer engagement</h3>${bars([['Offers viewed',12400],['Offers unlocked',3150],['Redeemed (where tracked)',640]],'')}<p class="note">Redemptions count only where members track them.</p></div>
  </div></section>
 <section class="sec" id="b-aud"><div class="sh"><div><h2>The audience we're building, with permission</h2><p>Every person here chose to join. Fictional data.</p></div></div>
  <div class="box"><h3>Subscriber growth, monthly</h3>${line(reg.map((v,i)=>i?v-reg[i-1]:v))}<div style="display:flex;justify-content:space-between;font-size:12px;color:var(--mute)">${months.map(m=>`<span>${m}</span>`).join('')}</div></div>
  <div class="dgrid">
   <div class="box"><h3>Where members live</h3>${bars([['United States',52],['Canada',18],['United Kingdom',14],['Jamaica',8],['Caribbean',4],['Elsewhere',4]])}</div>
   <div class="box"><h3>Travel interests</h3>${bars([['Beaches',62],['Food & drink',48],['Music & culture',31],['Luxury',27],['Family',24],['Weddings',14]])}<p class="note">Members choose several, so these overlap.</p></div>
   <div class="box"><h3>Engagement</h3>${bars([['Returning visitors',31],['Profiles with travel dates',38],['Opted in to email',64],['Opted in to partner offers',27]])}</div>
   <div class="box"><h3>Email campaign performance</h3><table><thead><tr><th>Email</th><th class="n">Opens</th><th class="n">Clicks</th><th class="n">Referrals</th></tr></thead><tbody><tr><td>South Coast weekend</td><td class="n">44%</td><td class="n">7.1%</td><td class="n">410</td></tr><tr><td>Wedding season</td><td class="n">49%</td><td class="n">8.3%</td><td class="n">220</td></tr><tr><td>Member offers, May</td><td class="n">38%</td><td class="n">5.6%</td><td class="n">350</td></tr></tbody></table></div>
   <div class="box"><h3>Qualified leads by type</h3>${bars([['Hotel stays',560],['Weddings',248],['Tours',214],['Group travel',128],['Corporate retreats',76],['Events',49]],'')}</div>
   <div class="box"><h3>Direct member referrals</h3>${bars([['Check availability',5120],['Visit website',2240],['Reserve a table',1100]],'')}</div>
  </div></section>
 <section class="sec" id="b-journey"><div class="sh"><div><h2>One traveler, start to finish</h2><p>From a screen at home to a member's front door, and back again. Tap through.</p></div></div>
  <div class="steps">${JOURNEY.map((j,i)=>`<button data-step="${i}" aria-pressed="${S.step===i}">${i+1}. ${j[0]}</button>`).join('')}</div>
  <div class="stage"><div><div class="kick">${JOURNEY[S.step][1]}</div><h3>${JOURNEY[S.step][0]}</h3><p style="font-size:18px">${JOURNEY[S.step][2]}</p><div style="display:flex;gap:8px;margin-top:16px"><button class="btn sm ghost" data-step="${Math.max(0,S.step-1)}" ${S.step===0?'disabled':''}>← Back</button><button class="btn sm" data-step="${Math.min(JOURNEY.length-1,S.step+1)}" ${S.step===JOURNEY.length-1?'disabled':''}>Next →</button></div></div><div>${JOURNEY[S.step][3]()}</div></div>
  <p class="note" style="margin-top:8px">Illustrative creative and placements. Not live media.</p></section>
 <section class="sec" id="b-camp"><div class="sh"><div><h2>Example advertiser campaign</h2><p>Lantern Cove Lodge, a fictional Negril member, buys one package and appears everywhere a traveler plans.</p></div><span class="badge dark">Fictional</span></div>
  <div class="camp">
   <div><span class="badge free">1 · Print</span><div class="ph"><img src="img/veranda4.jpg" alt=""></div><b>Full page in the annual edition</b><span class="note">With a QR code to its listing</span><button class="lnk" data-go="magazine" data-page3 style="text-align:left">See the page →</button></div>
   <div><span class="badge free">2 · Website ads</span><div class="ph"><img src="img/coast-tall.jpg" alt=""></div><b>Display ads on beach and wedding pages</b><span class="note">300×250 and 970×250</span><button class="lnk" data-go="advertise" style="text-align:left">See the ads →</button></div>
   <div><span class="badge free">3 · Itinerary</span><div class="ph"><img src="img/sunset.jpg" alt=""></div><b>Day one of the Negril long weekend</b><span class="note">Sponsored itinerary</span><button class="lnk" data-go="itin-negril-long" style="text-align:left">See the itinerary →</button></div>
   <div><span class="badge free">4 · Referrals</span><div class="ph"><img src="img/veranda2.jpg" alt=""></div><b>Featured listing sends travelers to its site</b><span class="note">No commission</span><button class="lnk" data-go="member-lantern-cove" style="text-align:left">See the listing →</button></div>
   <div><span class="badge free">5 · Audience</span><div class="ph"><img src="img/river.jpg" alt=""></div><b>Video and mobile to opted-in beach and honeymoon travelers</b><span class="note">Cross-screen, reported back</span><button class="lnk" data-jump="b-act" style="text-align:left">See the audience →</button></div>
  </div>
  <div class="box" style="margin-top:16px"><h3>What Lantern Cove's report would show</h3><table><thead><tr><th>Channel</th><th class="n">Reach or views</th><th class="n">Referrals to its site</th><th class="n">Enquiries</th></tr></thead><tbody>
   <tr><td>Annual edition, full page</td><td class="n">~6,000 copies proposed</td><td class="n">210 via QR</td><td class="n">14</td></tr>
   <tr><td>Website display</td><td class="n">240,000 impressions</td><td class="n">380</td><td class="n">22</td></tr>
   <tr><td>Negril itinerary</td><td class="n">9,800 views</td><td class="n">290</td><td class="n">31</td></tr>
   <tr><td>Audience campaign, video and mobile</td><td class="n">58,000 completed views</td><td class="n">300</td><td class="n">29</td></tr>
   <tr><td><b>Total</b></td><td class="n"></td><td class="n"><b>1,180</b></td><td class="n"><b>96</b></td></tr></tbody></table>
   <p class="note" style="margin-top:8px">Fictional demonstration data. Referrals are clicks to the member's own site, not bookings. Print figure from the proposal's ~6,000-copy plan, subject to funding.</p></div></section>
 <section class="sec" id="b-act"><div class="sh"><div><h2>Putting the audience to work</h2><p>Choose a group of opted-in members to see what it could be used for. Fictional sizes.</p></div></div>
  <div class="editor"><div class="panel" style="margin:0"><div class="f"><label for="sgInt">Interested in</label><select id="sgInt" data-seg="int">${D.interests.map(i=>`<option${S.seg.int===i?' selected':''}>${esc(i)}</option>`).join('')}</select></div><div class="f"><label for="sgMkt">Living in</label><select id="sgMkt" data-seg="mkt">${['United States','Canada','United Kingdom','All markets'].map(i=>`<option${S.seg.mkt===i?' selected':''}>${i}</option>`).join('')}</select></div><div class="f"><label for="sgWin">Travelling</label><select id="sgWin" data-seg="win">${['Next 3 months','Next 6 months','Any time'].map(i=>`<option${S.seg.win===i?' selected':''}>${i}</option>`).join('')}</select></div>
   <div style="background:var(--g);color:var(--cream);padding:18px;margin-top:10px"><span style="font-size:13px;color:var(--gold);font-weight:700">Opted-in members in this group</span><b style="display:block;font-family:var(--serif);font-weight:400;font-size:52px;line-height:1">${segSize().toLocaleString('en-US')}</b><span style="font-size:13px;color:#cfd8cc">Fictional demonstration figure</span></div></div>
  <div class="uses">${[['Email marketing','Stories and offers to people who opted in.'],['Segmentation','Wedding planners see venues; food lovers see kitchens.'],['Eligible retargeting','Reminding recent visitors, where consent and platform rules allow.'],['Lookalike audiences','Finding new travelers who resemble the group, without sharing anyone\'s details.'],['Cross-screen advertising','The same story on TV, mobile and social.'],['Repeat visits','Bringing past visitors back for the next trip.'],['Sponsor-funded campaigns','A sponsor pays for an offer we send. The sponsor never receives the list.']].map(([t,d])=>`<div class="use"><i>✓</i><div><b>${t}</b><small>${d}</small></div></div>`).join('')}</div></div>
  <div class="give" style="background:var(--sage);border-color:var(--sage)"><span class="badge dark">The rules</span><p style="font-size:15px">Marketing consent is separate from enquiry permission. Personal details are never passed to advertisers or between members. Production data ownership, access, retention and activation rights are agreed separately with JHTA.</p><span></span></div></section>
 <section class="sec" id="b-grow"><div class="sh"><div><h2>Why it gets more valuable each year</h2><p>Each part feeds the next. No figures, just the mechanism.</p></div></div>
  <div class="wheel">${[['More members','List for free and add offers'],['More content','Stories, guides and itineraries'],['More travelers','Find Jamaica through the platform'],['More sign-ups','A growing, permissioned audience'],['More sponsor value','Brands pay to reach that audience'],['More member exposure','Sponsorship funds promotion for members']].map(([t,d],i)=>`<div><span class="note">${i+1} →</span><b>${t}</b><span class="note" style="font-size:14px">${d}</span></div>`).join('')}</div></section>
 <section class="sec" id="b-part"><div class="sh"><div><h2>How Our Jamaica would run</h2></div></div>
  <div class="tiers" style="grid-template-columns:repeat(2,minmax(0,1fr))"><div class="tier" style="background:var(--g);color:var(--cream)"><h3 style="color:var(--cream)">Paradis Media Group and Waverly One</h3><ul><li>Build and operate the website and marketplace</li><li>Produce the magazine and content</li><li>Manage dedicated social channels</li><li>Handle commercial sales and sponsorship</li><li>Report results to members and to JHTA</li></ul></div>
  <div class="tier" style="background:var(--sage)"><h3>JHTA</h3><ul><li>Owns the website and marketplace</li><li>Opens doors to sponsors and advertisers</li><li>Encourages members to take part</li><li>No staff to provide, no sales quota</li></ul></div></div>
  <div class="give" style="background:var(--sage);border-color:var(--sage)"><span class="badge dark">Complimentary packages</span><p style="font-size:15px">JHTA-nominated member packages can be filled with available website inventory, so they reach more travelers while extra delivery costs stay manageable. They're released once agreed sponsorship revenue is collected and delivery is funded.</p><span></span></div>
  <div class="tt" style="grid-template-columns:1fr;margin-top:20px"><div class="t"><h2 style="font-size:clamp(30px,3.6vw,44px)">The decision we're asking for</h2><p style="font-size:19px;color:#d9e1d6;max-width:40em">Select Paradis Media Group and Waverly One to negotiate terms for the relaunch. This is not approval to launch, and it authorises no production or media spend.</p></div></div>
  <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" data-go="home">Back to the site</button><button class="btn ghost" data-reset>Reset the demo</button></div></section>
 </div>`;

// ---------- modals ----------
let pending=null;
const openModal=(html,cls='')=>{$('#modal').className='modal '+cls;$('#modal').innerHTML='<button class="x" data-close aria-label="Close">×</button>'+html;$('#ov').hidden=false;document.body.style.overflow='hidden';setTimeout(()=>($('#modal input:not([type=checkbox])')||$('#modal .btn'))?.focus(),30)};
const closeModal=()=>{$('#ov').hidden=true;document.body.style.overflow=''};
const REASON={join:['Create My Jamaica','Keep your saves and plans, get offers matched to your trip and pick up on any device.'],save:['Keep what you save','You can save without an account. Create My Jamaica to keep your saves and build them into a trip.'],offer:['Unlock this offer','Members share offers with Our Jamaica readers. Tell us where to send it.'],guide:['Get the South Coast guide','A printable guide to the weekend, with every member in it. We\'ll email it to you.'],giveaway:['Enter the giveaway','How a sponsor-funded giveaway would work. Demo only: no prize, no entry stored.'],event:['Register interest','Be first to hear if Table & Territory goes ahead.'],trip:['Save your trip','Keep this trip and come back to it on any device.']};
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
const outModal=kind=>{const l=L(S.member);const what={availability:'check availability',website:'visit the website'}[kind]||'book';
 S.clicks.push({id:l.id,src:S.src,kind});
 openModal(`<div class="urlbar"><i></i><i></i><i></i><span>${l.id.replace(/-/g,'')}.example · ${esc(l.name)}'s own website (simulated)</span></div><div class="kick">Simulated outbound click</div><h2>Off to ${esc(l.name)}</h2><p class="note" style="font-size:16px">The traveler leaves Our Jamaica to ${what} directly with ${esc(l.name)}.</p><div class="rec"><span class="n">+1</span><span>Referral to ${esc(l.name)} recorded, tagged <b>our-jamaica · ${({qr:'magazine-qr',social:'social-post',ad:'digital-ad'})[S.src]||'site'}</b>. A click is a referral, not a booking.</span></div><p class="note">In the live site this opens the member's own booking page. Our Jamaica doesn't take the booking and charges no commission.</p><div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px"><button class="btn" data-go="report">See what ${esc(l.name)} sees</button><button class="btn ghost" data-close>Back to the listing</button></div>`,'out');setMy()};


// ---------- lead wizard ----------
const ROUTE={wedding:[['Venue and stay',['tidewater','lantern-cove','garden-vows','cliff-chapel']],['Planner',['island-planners']],['Photographer',['golden-hour']],['Florist',['bougainvillea']],['Catering',['yard-table']],['Transport',['island-drivers']]],
 group:[['Villas and hotels',['seagrape-villa','hilltop-villa','tidewater']],['Experiences',['riverlight','falls-trail','yard-studio']],['Catering',['yard-table']],['Transport',['island-drivers','coast-shuttle']]],
 corporate:[['Hotels and meeting space',['tidewater','harbour-view','seagrape-villa']],['Team experiences',['falls-trail','riddim-house','cockpit']],['Catering',['yard-table']],['Transport',['island-drivers']]]};
const WF={wedding:[['date','Preferred wedding date or season','text','e.g. May next year'],['guests','Number of guests','number','80'],['region','Preferred region','region'],['budget','Approximate budget (optional)','sel',['Not sure yet','Under US$25,000','US$25,000–50,000','US$50,000–100,000','Over US$100,000']]],
 stay:[['date','Dates','text','e.g. 12–16 March'],['guests','Guests','number','2'],['region','Region','region'],['room','Room preference','sel',['No preference','Sea view','Family room','Suite']]],
 group:[['date','Dates','text','e.g. late June'],['guests','Group size','number','14'],['region','Region','region'],['occ','Occasion','sel',['Family reunion',"Friends' trip",'Celebration','Other']]],
 corporate:[['company','Company','text',''],['date','Dates','text','e.g. October'],['guests','Attendees','number','30'],['region','Region','region'],['needs','You need','sel',['Rooms and meeting space','Team activities too','A full programme']]]};
const WT={wedding:'Plan a Jamaica wedding',stay:'Hotel enquiry',group:'Group travel',corporate:'Corporate retreat'};
let W=null;
const wgroups=()=>{let g;if(W.type==='stay'){const st=D.listings.filter(l=>['resort','boutique','villa'].includes(l.cat)&&(!W.d.region||l.region===W.d.region));g=[['Hotels and guesthouses',(st.length?st:D.listings.filter(l=>['resort','boutique'].includes(l.cat))).slice(0,5).map(l=>l.id)],['Getting there',['island-drivers']]]}else g=ROUTE[W.type].map(([a,b])=>[a,[...b].sort((x,y)=>(L(y).region===W.d.region)-(L(x).region===W.d.region))]);
 if(W.to&&!g.some(x=>x[1].includes(W.to)))g[0][1].unshift(W.to);return g};
const wizStart=(type,to)=>{W={type,to,step:1,d:{name:S.user?.name||'',email:S.user?.email||'',region:to?L(to).region:''},sel:[]};wiz()};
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
  <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px"><button class="btn" data-go="my">See it in My Jamaica</button><button class="btn ghost" data-go="board">See it on the board dashboard</button><button class="btn ghost" data-close>Keep browsing</button></div>`}
 openModal(bar+b,'wide')};
const wcat=id=>{for(const [c,ids] of wgroups())if(ids.includes(id))return c;return C(L(id).cat).name};
const wread=()=>{$$('[data-w]').forEach(e=>W.d[e.dataset.w]=e.value.trim());const m=$('#w_msg');if(m)W.d.msg=m.value};

// ---------- actions ----------
const toast=t=>{const e=$('#toast');e.textContent=t;e.hidden=false;clearTimeout(toast.h);toast.h=setTimeout(()=>e.hidden=true,2600)};
const setMy=()=>{$('#myN').textContent=S.saved.length;snap()};
const toggleSave=id=>{if(saved(id)){S.saved=S.saved.filter(x=>x!==id);[1,2,3].forEach(d=>S.itin[d]=S.itin[d].filter(x=>x!==id));toast('Removed from My Jamaica')}else{S.saved.push(id);toast(`Saved ${L(id).name} to My Jamaica`);if(!S.user&&S.saved.length===2)setTimeout(()=>regModal('save'),700)}setMy();refreshSaves()};
const refreshSaves=()=>{$$('[data-save]').forEach(b=>{const on=saved(b.dataset.save);b.setAttribute('aria-pressed',on);if(b.classList.contains('btn'))b.textContent=on?'Saved to My Jamaica ✓':'Save to My Jamaica'})};
const saveAll=id=>{let ids=[];if(id.startsWith('port-')){const [,p,i]=id.split('-');ids=D.ports.find(x=>x.id===p).plans[+i][1]}else{const it=D.itins.find(x=>x.id===id);ids=it.days.flatMap(d=>d[1]);it.days.forEach((d,i)=>{if(i<3)d[1].forEach(x=>{if(!S.itin[i+1].includes(x))S.itin[i+1].push(x)})})}
 ids.forEach(x=>{if(!saved(x))S.saved.push(x)});setMy();toast('Saved to My Jamaica, with days filled in');render(false)};
const doPending=()=>{const p=pending;pending=null;if(p==='guide'){S.guide=true;toast('South Coast guide sent to your email (demo)')}if(p==='giveaway'){S.giveaway=true;toast('You\'re entered (demo only, no prize)')}if(p==='event'){S.leads.push({type:'event',to:['events']});toast('Interest registered (demo)')}if(p&&p.startsWith('offer:')){S.unlocked.push(p.slice(6));toast('Offer unlocked')}if(p==='trip')saveTrip()};
const saveTrip=()=>{const n=[1,2,3].reduce((a,d)=>a+S.itin[d].length,0)||S.saved.length;S.trips=S.trips.filter(t=>t.name!==S.trip);S.trips.push({name:S.trip,n,month:S.prof.month});toast('Trip saved')};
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
 if(d.lead){['wedding','stay','group','corporate'].includes(d.lead)?wizStart(d.lead,d.to):leadModal(d.lead,d.to);return}
 if(d.wdemo!==undefined){const P=W.type==='corporate'?{company:'Northwind Studio',date:'October',guests:'30',region:'mobay'}:W.type==='wedding'?{date:'May next year',guests:'90',region:'negril',budget:'US$50,000–100,000'}:W.type==='group'?{date:'Late June',guests:'14',region:'ochi'}:{date:'12–16 March',guests:'2',region:'south'};Object.assign(W.d,{name:S.user?.name||'Maya',email:S.user?.email||'maya@example.com'},P);wiz();return}
 if(d.wnext!==undefined){if(W.step===1){wread();if(!/.+@.+\..+/.test(W.d.email||'')){toast('Add an email so members can reply');$('#w_email')?.focus();return}W.sel=W.to?[]:[]}if(W.step===2){W.sel=[...$$('[data-wsel]:checked')].map(x=>x.value);if(!W.sel.length){toast('Choose at least one member');return}}W.step++;wiz();return}
 if(d.wback!==undefined){if(W.step===2)W.sel=[...$$('[data-wsel]:checked')].map(x=>x.value);if(W.step===3){const m=$('#w_msg');if(m)W.d.msg=m.value}W.step--;wiz();return}
 if(d.wsend!==undefined){const m=$('#w_msg');if(m)W.d.msg=m.value;if(!$('#wOk').checked){toast('Tick the permission box to send');return}if($('#wNews')?.checked)S.comms.news=true;if(!S.user)S.user={email:W.d.email,name:W.d.name};S.leads.push({type:W.type,to:[...W.sel],data:{...W.d}});W.step=4;setMy();wiz();return}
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
 if(d.unday){const [dy,id]=d.unday.split(':');S.itin[dy]=S.itin[dy].filter(x=>x!==id);render(false);return}
 if(d.f){S.f[d.f]=d.v;render(false);return}
 if(d.clear!==undefined){S.f={q:'',region:'all',cat:'all',int:'all'};render(false);return}
 if(d.int){S.f={q:'',region:'all',cat:'all',int:d.int};if(!S.prof.int.includes(d.int))S.prof.int.push(d.int);go('find');return}
 if(d.region){S.f={q:'',region:d.region,cat:'all',int:'all'};go('find');return}
 if(d.cat){S.f={q:'',region:'all',cat:d.cat,int:'all'};go('find');return}
 if(d.claim!==undefined){toast('Listing claimed (demo). Our team would be in touch to set it up.');return}
 if(d.reset!==undefined){S=fresh();setMy();go('home');toast('Demo reset');return}
 if(d.back!==undefined){history.length>1?history.back():go('find');return}
 if(d.go){closeModal();go(d.go);return}
});
document.addEventListener('change',e=>{const t=e.target;
 if(t.dataset.day!==undefined){const id=t.dataset.day;[1,2,3].forEach(x=>S.itin[x]=S.itin[x].filter(y=>y!==id));if(t.value)S.itin[t.value].push(id);render(false);return}
 if(t.dataset.prof){S.prof[t.dataset.prof]=t.value;if(curView()==='my')render(false);snap();return}
 if(t.dataset.seg){S.seg[t.dataset.seg]=t.value;render(false);return}
 if(t.closest('#editor'))preview();
});
document.addEventListener('input',e=>{if(e.target.id==='tripName'){S.trip=e.target.value;snap()}if(e.target.closest('#editor'))preview()});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target;
 if(f.id==='hsearch'){S.f={q:'',region:$('#hsRegion').value,cat:$('#hsCat').value,int:$('#hsInt').value};go('find');return}
 if(f.id==='qform'){S.f.q=$('#q').value.trim();render(false);return}
 if(f.id==='regForm'){S.user={email:$('#rEmail').value.trim(),name:$('#rName').value.trim()};S.comms.news=$('#rNews').checked;if($('#rSpon')?.checked)S.comms.sponsor=true;setMy();regStep2();return}
 if(f.id==='leadForm'){const to=f.dataset.to?[f.dataset.to]:[...f.querySelectorAll('input[name=to]:checked')].map(x=>x.value).slice(0,3);if(!to.length){toast('Choose at least one member');return}
  if(!S.user)S.user={email:$('#lE').value.trim(),name:$('#lN').value.trim()};if($('#lNews')?.checked)S.comms.news=true;S.leads.push({type:f.dataset.type,to});setMy();
  openModal(`<div class="kick">Enquiry sent · simulated</div><h2>Sent to ${esc(to.map(id=>L(id).name).join(', '))}</h2><p style="margin:8px 0 14px">They'll reply to you directly. Your details went only to ${to.length>1?'them':'this member'}; nothing goes to advertisers.</p><div class="rec"><span class="n">+${to.length}</span><span>Qualified lead${to.length>1?'s':''} recorded for ${to.length>1?'these members':'this member'}, shown in their monthly report.</span></div><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" data-go="my">See it in My Jamaica</button><button class="btn ghost" data-close>Keep browsing</button></div>`);return}
 if(f.id==='joinInline'){S.user={email:$('#jEmail').value.trim(),name:''};S.comms.news=$('#jNews').checked;S.comms.offers=$('#jNews').checked;setMy();regStep2();return}
 if(f.id==='footNews'){const v=$('#footEmail').value.trim();if(!v){toast('Add an email to join');return}if(!S.user)S.user={email:v,name:''};S.comms.news=true;$('#footEmail').value='';toast('You\'re on the list (demo). Nothing was sent.');setMy();return}
 if(f.id==='editor')return;
});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('[role=link][data-go]')){e.preventDefault();go(e.target.dataset.go);return}if(e.key==='Escape')closeModal();if(curView()==='magazine'&&(e.key==='ArrowRight'||e.key==='ArrowLeft')&&$('#ov').hidden){S.page=Math.max(0,Math.min(PAGES.length-1,S.page+(e.key==='ArrowRight'?1:-1)));swap(()=>render(false))}});
$('#ov').addEventListener('click',e=>{if(e.target.id==='ov')closeModal()});
const preview=()=>{const p=$('#preview');if(!p)return;const l={id:'x',name:$('#eName').value||'Your business',line:$('#eLine').value,cat:$('#eCat').value,region:$('#eReg').value,area:RG($('#eReg').value).name,int:[],art:$('#eCat').value};
 p.innerHTML=`<div class="kick" style="margin-bottom:8px">Live preview</div><div class="card">${art(l.cat)}<div class="t"><b>${esc(l.name)}</b><span class="meta">${esc(C(l.cat).name)} · ${esc(l.area)}</span><span class="ln">${esc(l.line)}</span>${$('#eOffer').value?`<span class="badge paid" style="margin-top:6px">${esc($('#eOffer').value)}</span>`:''}<span class="cf"><span class="badge free">JHTA member · free basic listing</span></span></div></div>`};

// ---------- routing ----------
const curView=()=>{const h=location.hash.slice(1)||'home';return h.split('-')[0]==='member'?'member':h.startsWith('itin-')?'itin':h};
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const swap=fn=>{if(document.startViewTransition&&!reduce)document.startViewTransition(fn);else fn()};
const go=h=>{closeModal();if(location.hash.slice(1)===h)swap(()=>render(true));else location.hash=h};
const render=(top=true)=>{const h=location.hash.slice(1)||'home';let html;
 const y=scrollY;
 if(h.startsWith('member-'))html=V.member(h.slice(7));
 else if(h.startsWith('itin-'))html=V.itin(h.slice(5));
 else html=(V[h]||V.home)();
 const app=$('#app');app.innerHTML=html;if(top)app.firstElementChild?.classList.add('view-in');
 const nv=curView();$$('[data-nav]').forEach(b=>{if(b.dataset.nav===nv)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 if(nv==='members')preview();
 if(top)scrollTo(0,0);else scrollTo(0,y);
 setMy();
 document.body.classList.toggle('inv',!!S.inv);let ib=$('#invbar');if(S.inv&&!ib){document.body.insertAdjacentHTML('beforeend','<button class="invbar" id="invbar" data-invtoggle>Ad inventory view · turn off</button>')}else if(!S.inv&&ib)ib.remove();
};
addEventListener('hashchange',()=>{closeModal();swap(()=>render(true))});
addEventListener('claude:export',e=>e.detail.setRows('#app',D.listings.map(l=>({Name:l.name,Type:C(l.cat).name,Region:RG(l.region).name,Area:l.area,Description:l.line,Placement:l.featured?'Featured (paid example)':'Free basic listing'}))));

// ---------- hot reload state ----------
const snap=()=>{};
const hot=window.claude?.hot;
if(hot){hot.snapshot(()=>JSON.parse(JSON.stringify(S)));hot.ready(d=>{if(d&&d.saved)S=Object.assign(fresh(),d);render(true)})}else render(true);
}
