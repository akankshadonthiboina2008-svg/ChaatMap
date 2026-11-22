/* ============ DATA ============ */
const WEIGHTS = { water:.40, covered:.25, glove:.20, surr:.15 };
const FACTORS = [
  {key:'water',  icon:'💧', label:'Clean / RO Water Used',      q:'Did they use RO / packaged drinking water?', w:'40%'},
  {key:'covered',icon:'🛡️', label:'Covered Food Display',       q:'Was food kept covered from dust & flies?',   w:'25%'},
  {key:'glove',  icon:'🧤', label:'Gloves / Headgear Usage',    q:'Did the vendor wear gloves or a cap?',       w:'20%'},
  {key:'surr',   icon:'🧹', label:'Surroundings Cleanliness',   q:'Was the area around the stall clean?',       w:'15%'}
];

// base = [water, covered, glove, surroundings]
const VENDORS = [
 {id:1, name:'Mahalaxmi Chaat Center', area:'Sindhi Colony', lm:'Opposite State Bank, Near Gandhi Statue', lat:17.4412,lng:78.4872, spec:['Chaat','Pani Puri'], em:'🥣', time:'4 PM – 10 PM', fssai:true, base:[5,4.8,4.8,5], dishes:[['Pani Puri',40],['Dahi Puri',50],['Sev Puri',50],['Raj Kachori',70]]},
 {id:2, name:'Sindhi Sai Pav Bhaji', area:'Sindhi Colony', lm:'Next to Sindhi Colony Temple', lat:17.4427,lng:78.4859, spec:['Pav Bhaji'], em:'🍛', time:'5 PM – 11 PM', fssai:true, base:[4.6,4.5,4.4,4.2], dishes:[['Pav Bhaji',90],['Cheese Pav Bhaji',120],['Masala Pav',60]]},
 {id:3, name:'Gupta Ji Golgappa', area:'Sindhi Colony', lm:'Beside PG Road Bus Stop', lat:17.4398,lng:78.4888, spec:['Pani Puri','Chaat'], em:'🥣', time:'3 PM – 9 PM', fssai:false, base:[3.2,3.5,3.0,3.4], dishes:[['Pani Puri',30],['Bhel Puri',40],['Aloo Tikki',50]]},
 {id:4, name:'Charminar Mirchi Bajji', area:'Old City', lm:'Lad Bazaar Entrance, Near Charminar', lat:17.3616,lng:78.4747, spec:['Mirchi Bajji','Snacks'], em:'🌶️', time:'4 PM – 11 PM', fssai:true, base:[4.2,3.9,3.8,3.6], dishes:[['Mirchi Bajji',30],['Punugulu',40],['Onion Pakoda',40]]},
 {id:5, name:'Nimrah Irani Chai & Samosa', area:'Old City', lm:'Opp. Mecca Masjid Gate 2', lat:17.3604,lng:78.4735, spec:['Snacks','Chai'], em:'🫖', time:'6 AM – 10 PM', fssai:true, base:[4.4,4.3,4.0,4.0], dishes:[['Irani Chai',20],['Osmania Biscuit',30],['Samosa',30]]},
 {id:6, name:'Pista House Haleem Stall', area:'Old City', lm:'Near Shalibanda Circle', lat:17.3589,lng:78.4768, spec:['Haleem','Biryani'], em:'🍲', time:'6 PM – 1 AM', fssai:true, base:[4.5,4.4,4.3,3.9], dishes:[['Haleem',120],['Mutton Samosa',60]]},
 {id:7, name:'Madhapur Momo Junction', area:'Madhapur', lm:'Opp. Inorbit Mall Gate 3', lat:17.4352,lng:78.3862, spec:['Momos'], em:'🥟', time:'12 PM – 11 PM', fssai:true, base:[4.7,4.6,4.8,4.4], dishes:[['Veg Momos',70],['Chicken Momos',90],['Schezwan Momos',100]]},
 {id:8, name:'Durgam Cheruvu Dosa Cart', area:'Madhapur', lm:'Near Durgam Cheruvu Cable Bridge', lat:17.4357,lng:78.3917, spec:['Dosa'], em:'🫓', time:'5 PM – 10 PM', fssai:false, base:[3.8,3.6,3.5,3.9], dishes:[['Masala Dosa',60],['Egg Dosa',70],['Podi Idli',50]]},
 {id:9, name:'HITEC Evening Chaat', area:'Madhapur', lm:'Behind Cyber Towers', lat:17.4506,lng:78.3811, spec:['Chaat','Pani Puri'], em:'🥣', time:'4 PM – 9 PM', fssai:true, base:[4.4,4.2,4.0,4.1], dishes:[['Pani Puri',40],['Papdi Chaat',60],['Samosa Chaat',60]]},
 {id:10,name:'Kukatpally Tiffin Bandi', area:'Kukatpally', lm:'KPHB Phase 3 Circle', lat:17.4849,lng:78.3942, spec:['Dosa','Tiffins'], em:'🫓', time:'6 AM – 11 AM', fssai:true, base:[4.3,4.0,4.2,3.8], dishes:[['Idli Vada',40],['Ghee Dosa',70],['Pesarattu',60]]},
 {id:11,name:'JNTU Bajji Bandi', area:'Kukatpally', lm:'Near JNTU Metro Pillar 724', lat:17.4937,lng:78.3919, spec:['Mirchi Bajji','Snacks'], em:'🌶️', time:'4 PM – 9 PM', fssai:false, base:[3.1,3.0,2.8,3.2], dishes:[['Mirchi Bajji',25],['Alu Bonda',30]]},
 {id:12,name:'Jubilee Hills Roll Express', area:'Jubilee Hills', lm:'Road No. 36, Near Peddamma Temple', lat:17.4306,lng:78.4085, spec:['Rolls','Momos'], em:'🌯', time:'6 PM – 12 AM', fssai:true, base:[4.5,4.4,4.6,4.3], dishes:[['Paneer Kathi Roll',100],['Egg Roll',80],['Fried Momos',90]]},
 {id:13,name:'Banjara Bhel Wala', area:'Banjara Hills', lm:'Opp. GVK One Mall', lat:17.4189,lng:78.4488, spec:['Chaat'], em:'🥗', time:'4 PM – 9 PM', fssai:true, base:[4.1,4.0,3.9,4.0], dishes:[['Bhel Puri',50],['Sev Puri',50],['Dahi Papdi',60]]},
 {id:14,name:'Ameerpet Corn & Chaat', area:'Ameerpet', lm:'Below Ameerpet Metro Station', lat:17.4372,lng:78.4482, spec:['Chaat','Snacks'], em:'🌽', time:'3 PM – 10 PM', fssai:false, base:[3.5,3.3,3.4,3.1], dishes:[['Masala Corn',40],['Chana Chaat',40],['Aloo Chaat',50]]},
 {id:15,name:'Begumpet Pani Puri Point', area:'Begumpet', lm:'Opp. Shoppers Stop Lane', lat:17.4439,lng:78.4678, spec:['Pani Puri','Chaat'], em:'🥣', time:'4 PM – 10 PM', fssai:true, base:[4.8,4.7,4.6,4.5], dishes:[['Pani Puri',40],['Ragda Puri',60],['Dahi Batata Puri',60]]},
 {id:16,name:'Secunderabad Station Dosa', area:'Secunderabad', lm:'Gate 1, Near Railway Station', lat:17.4338,lng:78.5013, spec:['Dosa','Tiffins'], em:'🫓', time:'5 AM – 11 PM', fssai:true, base:[4.0,3.8,3.6,3.5], dishes:[['Masala Dosa',55],['Upma',35],['Idli',30]]},
 {id:17,name:'Paradise Corner Kebabs', area:'Secunderabad', lm:'Near Paradise Circle Flyover', lat:17.4417,lng:78.4872, spec:['Kebabs'], em:'🍢', time:'6 PM – 12 AM', fssai:true, base:[4.3,4.1,4.4,4.0], dishes:[['Chicken Seekh',120],['Paneer Tikka',100]]},
 {id:18,name:'Abids Jalebi & Fafda', area:'Abids', lm:'GPO Lane, Near Gokul Chat', lat:17.3921,lng:78.4741, spec:['Snacks','Sweets'], em:'🍯', time:'7 AM – 9 PM', fssai:true, base:[4.2,4.4,4.1,4.0], dishes:[['Jalebi',40],['Fafda',50],['Khaman',40]]},
 {id:19,name:'Gachibowli Maggi & Momos', area:'Gachibowli', lm:'Opp. DLF Cyber City', lat:17.4412,lng:78.3510, spec:['Momos','Snacks'], em:'🥟', time:'5 PM – 12 AM', fssai:false, base:[3.9,3.7,3.6,3.5], dishes:[['Veg Momos',60],['Cheese Maggi',70]]},
 {id:20,name:'Dilsukhnagar Pav Bhaji Hub', area:'Dilsukhnagar', lm:'Near Konark Theatre', lat:17.3688,lng:78.5247, spec:['Pav Bhaji','Chaat'], em:'🍛', time:'5 PM – 11 PM', fssai:true, base:[4.2,4.0,4.2,3.8], dishes:[['Pav Bhaji',80],['Pani Puri',30],['Masala Pav',50]]}
];

const TRAILS = [
 {id:'chaat', name:'Top Hygiene Chaat Trail', area:'Sindhi Colony → Begumpet', emoji:'🥣', desc:'Pani puri, dahi puri and raj kachori across Hyderabad\'s chaat heartland.', stops:[1,3,2,15]},
 {id:'old', name:'Old City Heritage Bites', area:'Charminar & Lad Bazaar', emoji:'🕌', desc:'Chai, bajji and haleem around the Charminar lanes.', stops:[4,5,6]},
 {id:'it', name:'Madhapur Evening Munchies', area:'HITEC City', emoji:'🌆', desc:'Momos, chaat and dosa after office hours.', stops:[9,7,8]}
];

const NAMES=['Ananya','Rahul','Sneha','Imran','Priya','Karthik','Fatima','Vikram','Divya','Arjun','Meera','Sai','Zoya','Nikhil'];
const COMMENTS=['Used bottled water for the puris, felt safe.','Clean counter and a tidy cart.','Food was kept under a glass cover.','Gloves on while serving – loved it!','Great taste and visible cleanliness.','Surroundings could be a bit cleaner.','Would eat here again for sure.','Fresh batch and neat setup.'];

/* ============ STATE ============ */
const LS='chaatmap_v1';
let store = {reviews:{}, status:{}, mine:{}};
try{ store = Object.assign(store, JSON.parse(localStorage.getItem(LS)||'{}')); }catch(e){}
function save(){ try{ localStorage.setItem(LS, JSON.stringify(store)); }catch(e){ toast('Storage full – photo not saved'); } }

// deterministic seeded reviews (sample data)
function seedReviews(){
  let n=0;
  VENDORS.forEach(v=>{
    const count = 2 + (v.id%3===0?1:0) + (v.id%5===0?1:0); // ~50 total
    v.seed=[];
    for(let i=0;i<count;i++){
      const off=[0.1,-0.1,0.0,-0.2,0.1][ (i+v.id)%5 ];
      const f={};
      ['water','covered','glove','surr'].forEach((k,idx)=>{
        f[k]=Math.max(1,Math.min(5, +(v.base[idx]+off+((i+idx)%2?0.05:-0.05)).toFixed(1)));
      });
      v.seed.push({user:NAMES[(v.id+i*3)%NAMES.length], ...f, comment:COMMENTS[(v.id+i)%COMMENTS.length], date:'2026-10-'+String(10+((v.id+i*4)%18)).padStart(2,'0'), seed:true, fssai:v.fssai});
      n++;
    }
  });
}
seedReviews();

const allReviews = v => [...(store.reviews[v.id]||[]).slice().reverse(), ...v.seed];
const calc = r => +(WEIGHTS.water*r.water + WEIGHTS.covered*r.covered + WEIGHTS.glove*r.glove + WEIGHTS.surr*r.surr).toFixed(2);
function stats(v){
  const rs=allReviews(v), n=rs.length;
  const avg={}; FACTORS.forEach(f=>avg[f.key]=rs.reduce((a,r)=>a+r[f.key],0)/n);
  return {n, avg, score:+calc(avg).toFixed(1), raw:calc(avg)};
}
const isOpen = v => (v.id in store.status) ? store.status[v.id] : true;
const minPrice = v => Math.min(...v.dishes.map(d=>d[1]));
const stars = s => `<span class="stars" style="--p:${(s/5*100).toFixed(0)}%">★★★★★</span>`;
const hasFssai = v => v.fssai || (store.reviews[v.id]||[]).filter(r=>r.fssai).length>=2;

/* ============ FILTERS ============ */
let F = {area:'All', spec:'All', q:'', fssai:false, ro:false, open:false, sort:'score'};
const areas = ['All',...new Set(VENDORS.map(v=>v.area))];
const specs = ['All',...new Set(VENDORS.flatMap(v=>v.spec))];

function buildPills(){
  const mk=(el,arr,key)=>{
    arr.forEach(a=>{
      const b=document.createElement('button'); b.className='pill'+(F[key]===a?' active':''); b.textContent=a;
      b.onclick=()=>{F[key]=a; el.querySelectorAll('.pill').forEach(p=>p.classList.toggle('active',p===b)); render();};
      el.appendChild(b);
    });
  };
  mk(document.getElementById('areaPills'),areas,'area');
  mk(document.getElementById('specPills'),specs,'spec');
}
function filtered(){
  const q=F.q.trim().toLowerCase();
  let r=VENDORS.filter(v=>{
    if(F.area!=='All' && v.area!==F.area) return false;
    if(F.spec!=='All' && !v.spec.includes(F.spec)) return false;
    if(F.fssai && !hasFssai(v)) return false;
    if(F.ro && stats(v).avg.water<4.5) return false;
    if(F.open && !isOpen(v)) return false;
    if(q){
      const hay=(v.name+' '+v.area+' '+v.lm+' '+v.spec.join(' ')+' '+v.dishes.map(d=>d[0]).join(' ')).toLowerCase();
      if(!q.split(/\s+/).every(w=>hay.includes(w))) return false;
    }
    return true;
  });
  const s={score:(a,b)=>stats(b).raw-stats(a).raw, price:(a,b)=>minPrice(a)-minPrice(b), reviews:(a,b)=>stats(b).n-stats(a).n};
  return r.sort(s[F.sort]);
}

/* ============ MAP ============ */
let map, cluster, markers={};
function initMap(){
  map=L.map('map',{zoomControl:true}).setView([17.42,78.45],11);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap',maxZoom:19}).addTo(map);
  cluster=L.markerClusterGroup({showCoverageOnHover:false,maxClusterRadius:45});
  map.addLayer(cluster);
}
function pinIcon(v){
  const s=stats(v).score, cls=s>=4.5?'great':s<3.5?'low':'';
  return L.divIcon({className:'',html:`<div class="pin ${cls}"><span>${v.em}</span></div>`,iconSize:[36,36],iconAnchor:[18,36],popupAnchor:[0,-34]});
}
function updateMarkers(list){
  cluster.clearLayers(); markers={};
  list.forEach(v=>{
    const st=stats(v);
    const m=L.marker([v.lat,v.lng],{icon:pinIcon(v)});
    m.bindPopup(`<div class="pop"><h4>${v.name}</h4><div style="font-size:.78rem;color:#8a6d1f">${v.area} • from ₹${minPrice(v)}</div>
      <div>${stars(st.score)} <b>${st.score.toFixed(1)}</b></div>
      <div style="font-size:.75rem">⏰ ${v.time}</div>
      <button onclick="openVendor(${v.id})">View hygiene details</button></div>`);
    cluster.addLayer(m); markers[v.id]=m;
  });
  if(list.length){
    const b=L.latLngBounds(list.map(v=>[v.lat,v.lng]));
    map.fitBounds(b.pad(0.2),{maxZoom:15,animate:true});
  }
}

/* ============ RENDER ============ */
function render(){
  const list=filtered();
  document.getElementById('count').textContent=list.length+' vendor'+(list.length!==1?'s':'')+' found';
  const el=document.getElementById('list');
  if(!list.length){ el.innerHTML='<div class="empty"><div>🔍</div><b>No vendors match.</b><br>Try another area or dish.</div>'; }
  else el.innerHTML=list.map((v,i)=>{
    const st=stats(v);
    return `<div class="card" style="animation-delay:${Math.min(i,10)*40}ms" data-id="${v.id}">
      <div class="emoji">${v.em}</div>
      <div style="flex:1;min-width:0">
        <h3>${v.name}</h3>
        <div class="meta">📍 ${v.area} • ₹${minPrice(v)}–₹${Math.max(...v.dishes.map(d=>d[1]))} • ⏰ ${v.time}</div>
        <div>${stars(st.score)} <small class="meta">(${st.n})</small></div>
        <div class="tags">
          ${v.spec.map(s=>`<span class="tag">${s}</span>`).join('')}
          ${hasFssai(v)?'<span class="tag green">✅ FSSAI</span>':''}
          ${st.avg.water>=4.5?'<span class="tag green">💧 RO Water</span>':''}
          <span class="tag ${isOpen(v)?'green':'red'}">${isOpen(v)?'🟢 Open':'🔴 Closed'}</span>
        </div>
      </div>
      <div class="score-chip">${st.score.toFixed(1)}</div>
    </div>`;
  }).join('');
  el.querySelectorAll('.card').forEach(c=>c.onclick=()=>{
    const v=VENDORS.find(x=>x.id==c.dataset.id);
    if(window.innerWidth>900){ map.setView([v.lat,v.lng],16,{animate:true}); }
    openVendor(v.id);
  });
  updateMarkers(list);
  renderStats(); renderMonth();
}
function renderStats(){
  document.getElementById('stV').textContent=VENDORS.length;
  document.getElementById('stR').textContent=VENDORS.reduce((a,v)=>a+stats(v).n,0);
  document.getElementById('stS').textContent=VENDORS.filter(v=>stats(v).score>=4.5).length;
}
function renderMonth(){
  const best=[...VENDORS].filter(v=>stats(v).n>=2).sort((a,b)=>stats(b).raw-stats(a).raw)[0];
  const el=document.getElementById('monthBanner'), st=stats(best);
  el.innerHTML=`<span class="trophy">🏆</span><div style="flex:1"><small>Clean Street Food Vendor of the Month</small><br><b>${best.name}</b> — ${best.area}</div><div style="font-size:1.6rem;font-weight:800;color:var(--yellow)">${st.score.toFixed(1)} ★</div>`;
  el.onclick=()=>openVendor(best.id);
}

/* ============ DRAWER ============ */
let currentV=null;
function openVendor(id){
  const v=VENDORS.find(x=>x.id===id); currentV=v;
  const st=stats(v), rs=allReviews(v);
  const photos=(store.reviews[v.id]||[]).filter(r=>r.photo).map(r=>r.photo);
  const shield = st.score>=4.5;
  const dr=document.getElementById('drawer');
  dr.innerHTML=`
   <div class="d-head">
     <button class="close" onclick="closeDrawer()">✕</button>
     <div style="font-size:2.2rem">${v.em}</div>
     <h2>${v.name}</h2>
     <div style="font-size:.85rem;color:var(--brown)">📍 ${v.area} — ${v.lm}</div>
     <div class="big-score">
       <div class="num" id="bigNum">${st.score.toFixed(1)}</div>
       <div><div style="font-size:1.3rem">${stars(st.score)}</div><small style="color:var(--brown)">${st.n} hygiene reviews</small></div>
       ${shield?'<span class="shield">🛡️ Hygiene Shield</span>':''}
     </div>
   </div>
   <div class="d-body">
     <div class="sect" style="margin-top:0">
       <div class="badges">
         <span class="badge ${st.avg.water>=4.5?'':'no'}">${st.avg.water>=4.5?'💧 100% RO Purified Water':'💧 RO water not verified'}</span>
         <span class="badge ${st.avg.glove>=4.5?'':'no'}">${st.avg.glove>=4.5?'🧤 Gloves Used':'🧤 Gloves not consistent'}</span>
         <span class="badge ${st.avg.covered>=4.5?'':'no'}">${st.avg.covered>=4.5?'🛡️ Food Covered':'🛡️ Cover not consistent'}</span>
         <span class="badge ${hasFssai(v)?'':'no'}">${hasFssai(v)?'✅ FSSAI Verified':'❓ FSSAI unverified'}</span>
       </div>
     </div>
     <div class="sect">
       <h4>Hygiene breakdown</h4>
       ${FACTORS.map(f=>`<div class="bar"><div class="row"><span>${f.icon} ${f.label} <small>(weight ${f.w})</small></span><span>${st.avg[f.key].toFixed(1)}</span></div><div class="track"><div class="fill" data-w="${st.avg[f.key]/5*100}"></div></div></div>`).join('')}
       <small style="color:var(--muted)">Score = 0.40×Water + 0.25×Covered + 0.20×Gloves + 0.15×Surroundings</small>
     </div>
     <div class="sect">
       <h4>Signature dishes</h4>
       ${v.dishes.map(d=>`<div class="dish"><span>${d[0]}</span><b>₹${d[1]}</b></div>`).join('')}
       <div style="font-size:.85rem;margin-top:6px">⏰ ${v.time} &nbsp; <span class="tag ${isOpen(v)?'green':'red'}">${isOpen(v)?'🟢 Open at usual spot':'🔴 Not at spot now'}</span></div>
     </div>
     <div class="sect">
       <h4>Community photos</h4>
       <div class="gallery">${photos.length?photos.map(p=>`<img src="${p}" alt="stall photo">`).join(''):`<div class="ph">${v.em}</div><div class="ph">📷</div><div class="ph">${v.em}</div>`}</div>
       ${photos.length?'':'<small style="color:var(--muted)">No community photos yet — be the first!</small>'}
     </div>
     <div class="d-actions">
       <button class="btn" onclick="openRate()">⭐ Rate hygiene</button>
       <button class="btn alt" onclick="toggleStatus()">📡 ${isOpen(v)?'Report: not here':'Report: open now'}</button>
       <button class="btn ghost" onclick="window.open('https://www.google.com/maps?q=${v.lat},${v.lng}')">🧭 Directions</button>
     </div>
     <div class="sect">
       <h4>Recent reviews</h4>
       ${rs.slice(0,6).map(r=>`<div class="review"><div class="top"><span>${r.user}</span><span>${calc(r).toFixed(1)} ★</span></div><small>${r.date}${r.fssai&&!r.seed?' • ✅ FSSAI seen':''}</small><div>${r.comment||'<i style="color:#aaa">No comment</i>'}</div>${r.lapse?`<div class="flag">⚠️ Lapse reported: ${r.lapse}</div>`:''}</div>`).join('')}
     </div>
   </div>`;
  document.getElementById('overlay').classList.add('show');
  dr.classList.add('show'); dr.scrollTop=0;
  setTimeout(()=>dr.querySelectorAll('.fill').forEach(f=>f.style.width=f.dataset.w+'%'),60);
  if(map) map.closePopup();
}
function closeDrawer(){document.getElementById('drawer').classList.remove('show');document.getElementById('overlay').classList.remove('show');}
document.getElementById('overlay').onclick=closeDrawer;
function toggleStatus(){ store.status[currentV.id]=!isOpen(currentV); save(); toast(isOpen(currentV)?'Thanks! Marked as open 🟢':'Thanks! Marked as not at spot 🔴'); openVendor(currentV.id); render(); }

/* ============ RATING MODAL ============ */
let draft={};
function openRate(){
  const v=currentV, prev=(store.mine[v.id]);
  draft = prev ? {...prev} : {water:0,covered:0,glove:0,surr:0};
  document.getElementById('mTitle').textContent='Rate '+v.name;
  document.getElementById('rComment').value=prev?.comment||'';
  document.getElementById('rLapse').value=prev?.lapse||'';
  document.getElementById('rFssai').checked=!!prev?.fssai;
  document.getElementById('rPhoto').value=''; document.getElementById('rPrev').innerHTML=''; draft.photo=null;
  document.getElementById('rateQs').innerHTML=FACTORS.map(f=>`
    <div class="rate-q"><div class="lbl"><span>${f.icon} ${f.label}</span><small>weight ${f.w}</small></div>
    <small style="color:var(--muted)">${f.q}</small>
    <div class="starpick" data-k="${f.key}">${[1,2,3,4,5].map(n=>`<button type="button" data-n="${n}">★</button>`).join('')}</div></div>`).join('');
  document.querySelectorAll('.starpick').forEach(sp=>{
    const paint=()=>sp.querySelectorAll('button').forEach(b=>b.classList.toggle('on',+b.dataset.n<=draft[sp.dataset.k]));
    sp.querySelectorAll('button').forEach(b=>b.onclick=()=>{draft[sp.dataset.k]=+b.dataset.n;paint();livePrev();});
    paint();
  });
  livePrev();
  document.getElementById('mOverlay').classList.add('show'); document.getElementById('modal').classList.add('show');
}
function closeRate(){document.getElementById('mOverlay').classList.remove('show');document.getElementById('modal').classList.remove('show');}
function livePrev(){
  const ok=FACTORS.every(f=>draft[f.key]>0);
  document.getElementById('livePreview').textContent= ok?`Your score for this visit: ${calc(draft).toFixed(2)} ★`:'Rate all 4 factors to see your score';
}
document.getElementById('rCancel').onclick=closeRate;
document.getElementById('mOverlay').onclick=closeRate;
document.getElementById('rPhoto').onchange=e=>{
  const f=e.target.files[0]; if(!f) return;
  const img=new Image(), fr=new FileReader();
  fr.onload=()=>{ img.onload=()=>{ // downscale to keep storage small
      const c=document.createElement('canvas'), s=Math.min(1,400/Math.max(img.width,img.height));
      c.width=img.width*s; c.height=img.height*s; c.getContext('2d').drawImage(img,0,0,c.width,c.height);
      draft.photo=c.toDataURL('image/jpeg',.7);
      document.getElementById('rPrev').innerHTML=`<img src="${draft.photo}">`;
    }; img.src=fr.result; };
  fr.readAsDataURL(f);
};
document.getElementById('rSubmit').onclick=()=>{
  if(!FACTORS.every(f=>draft[f.key]>0)) return toast('Please rate all 4 hygiene factors ⭐');
  const v=currentV, before=stats(v).score;
  const rev={user:'You', water:draft.water, covered:draft.covered, glove:draft.glove, surr:draft.surr,
    comment:document.getElementById('rComment').value.trim(), lapse:document.getElementById('rLapse').value,
    fssai:document.getElementById('rFssai').checked, photo:draft.photo||(store.mine[v.id]?.photo)||null,
    date:new Date().toISOString().slice(0,10)};
  store.reviews[v.id]=(store.reviews[v.id]||[]).filter(r=>r.user!=='You'); // one review per device per vendor
  store.reviews[v.id].push(rev); store.mine[v.id]=rev; save();
  closeRate(); render(); openVendor(v.id);
  const after=stats(v).score;
  toast(`Score recalculated: ${before.toFixed(1)} → ${after.toFixed(1)} ★  Thanks for helping! 💛`);
  const num=document.getElementById('bigNum'); if(num){num.style.transition='transform .4s';num.style.transform='scale(1.4)';setTimeout(()=>num.style.transform='',500);}
};

/* ============ TRAILS ============ */
let tmap, tLayer;
function renderTrails(){
  document.getElementById('trailGrid').innerHTML=TRAILS.map(t=>{
    const vs=t.stops.map(id=>VENDORS.find(v=>v.id===id));
    const avg=(vs.reduce((a,v)=>a+stats(v).raw,0)/vs.length).toFixed(1);
    const km=trailKm(vs).toFixed(1);
    return `<div class="trail"><div style="font-size:2rem">${t.emoji}</div><h3>${t.name}</h3>
      <small style="color:var(--muted)">${t.area}</small><p style="font-size:.88rem;margin-top:6px">${t.desc}</p>
      <ol>${vs.map(v=>`<li><b>${v.name}</b> — ${v.spec[0]} <small>(${stats(v).score.toFixed(1)}★)</small></li>`).join('')}</ol>
      <div class="trail-meta" style="margin-bottom:12px"><span class="tag">⭐ Avg ${avg}</span><span class="tag">🚶 ~${km} km</span><span class="tag">${vs.length} stops</span></div>
      <div class="trail-actions"><button class="btn small" onclick="showTrail('${t.id}')">Show on map</button></div></div>`;
  }).join('');
}
function trailKm(vs){let d=0;for(let i=1;i<vs.length;i++)d+=L.latLng(vs[i-1].lat,vs[i-1].lng).distanceTo([vs[i].lat,vs[i].lng]);return d/1000;}
function showTrail(id){
  const t=TRAILS.find(x=>x.id===id), vs=t.stops.map(i=>VENDORS.find(v=>v.id===i));
  if(!tmap){ tmap=L.map('trailMap').setView([17.42,78.45],12);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap'}).addTo(tmap); }
  if(tLayer) tmap.removeLayer(tLayer);
  tLayer=L.layerGroup().addTo(tmap);
  const pts=vs.map(v=>[v.lat,v.lng]);
  L.polyline(pts,{color:'#F59E0B',weight:6,opacity:.9,dashArray:'10 10'}).addTo(tLayer);
  vs.forEach((v,i)=>{
    L.marker([v.lat,v.lng],{icon:L.divIcon({className:'',html:`<div style="background:#451A03;color:#FFD43B;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-weight:800;border:3px solid #FFD43B;box-shadow:0 3px 8px rgba(0,0,0,.4)">${i+1}</div>`,iconSize:[34,34],iconAnchor:[17,17]})})
     .bindPopup(`<b>${i+1}. ${v.name}</b><br>${v.lm}<br>${stats(v).score.toFixed(1)} ★`).addTo(tLayer);
  });
  tmap.fitBounds(L.latLngBounds(pts).pad(.3)); setTimeout(()=>tmap.invalidateSize(),50);
  document.getElementById('trailMapWrap').scrollIntoView({behavior:'smooth',block:'center'});
}

/* ============ UI WIRING ============ */
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('show'),3200);}
document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>{
  document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x===t));
  document.querySelectorAll('.view').forEach(v=>v.classList.toggle('active',v.id==='view-'+t.dataset.view));
  if(t.dataset.view==='explore') setTimeout(()=>map.invalidateSize(),100);
  else { renderTrails(); if(!tmap) showTrail('chaat'); else setTimeout(()=>tmap.invalidateSize(),100); window.scrollTo({top:0,behavior:'smooth'}); }
});
const searchEl=document.getElementById('search');
searchEl.oninput=()=>{F.q=searchEl.value;render();};
document.getElementById('searchBtn').onclick=()=>{F.q=searchEl.value;render();document.getElementById('exploreGrid').scrollIntoView({behavior:'smooth'});};
searchEl.onkeydown=e=>{if(e.key==='Enter')document.getElementById('searchBtn').click();};
document.getElementById('sort').onchange=e=>{F.sort=e.target.value;render();};
document.getElementById('fFssai').onchange=e=>{F.fssai=e.target.checked;render();};
document.getElementById('fRO').onchange=e=>{F.ro=e.target.checked;render();};
document.getElementById('fOpen').onchange=e=>{F.open=e.target.checked;render();};
const grid=document.getElementById('exploreGrid');
document.getElementById('tgMap').onclick=()=>{grid.classList.add('showmap');setTimeout(()=>map.invalidateSize(),50);document.getElementById('tgMap').className='btn small alt';document.getElementById('tgList').className='btn small ghost';};
document.getElementById('tgList').onclick=()=>{grid.classList.remove('showmap');document.getElementById('tgList').className='btn small alt';document.getElementById('tgMap').className='btn small ghost';};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeRate();closeDrawer();}});

buildPills(); initMap(); render();
