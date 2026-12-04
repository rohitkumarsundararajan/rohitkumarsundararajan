import fs from 'node:fs';
fs.mkdirSync('assets',{recursive:true});

const css=`
:root{--bg:#0d1117;--cd:#111826;--ln:#2a3447;--tx:#e6edf3;--mu:#8b949e;--c1:#22d3ee;--c2:#a855f7;--c3:#f472b6;--yl:#facc15;--g1:#facc15;--g2:#cbd5e1;--g3:#fb923c}
@media (prefers-color-scheme: light){:root{--bg:#ffffff;--cd:#f6f8fa;--ln:#d0d7de;--tx:#1f2328;--mu:#59636e;--c1:#0891b2;--c2:#7c3aed;--c3:#db2777;--yl:#ca8a04;--g1:#ca8a04;--g2:#64748b;--g3:#c2410c}}
text{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,'Liberation Mono',monospace}
.sans{font-family:'Segoe UI',system-ui,-apple-system,Helvetica,Arial,sans-serif}
.bg{fill:var(--bg)}.cd{fill:var(--cd)}.tx{fill:var(--tx)}.mu{fill:var(--mu)}.c1{fill:var(--c1)}.c2{fill:var(--c2)}.c3{fill:var(--c3)}.yl{fill:var(--yl)}.g1{fill:var(--g1)}.g2{fill:var(--g2)}.g3{fill:var(--g3)}
.ln{stroke:var(--ln)}.sc1{stroke:var(--c1)}.sc2{stroke:var(--c2)}.sg1{stroke:var(--g1)}.sg2{stroke:var(--g2)}.sg3{stroke:var(--g3)}
@keyframes draw{to{stroke-dashoffset:0}}
@keyframes fillin{to{fill-opacity:1;stroke-opacity:0}}
@keyframes up{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes blink{50%{opacity:0}}
.bk{animation:blink 1s steps(1) infinite}
.nm{fill:url(#g);fill-opacity:0;stroke:var(--c1);stroke-width:1.4;stroke-dasharray:1400;stroke-dashoffset:1400;animation:draw 2.6s ease-out forwards,fillin .9s 2.2s forwards}
`;
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const wrap=(w,h,defs,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" fill="none" role="img"><style>${css}</style><defs>${defs}</defs>${body}</svg>`;
const save=(n,s)=>{fs.writeFileSync(`assets/${n}.svg`,s);console.log('wrote assets/'+n+'.svg')};
const G=`<linearGradient id="g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" style="stop-color:var(--c1)"/><stop offset=".55" style="stop-color:var(--c2)"/><stop offset="1" style="stop-color:var(--c3)"/></linearGradient>`;
const rnd=(s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296})(7);

/* ---------- Pac-Man strip (used in hero + reusable) ---------- */
const OPEN='M0,0 L15.6,-9 A18,18 0 1,0 15.6,9 Z', SHUT='M0,0 L17.9,-1.5 A18,18 0 1,0 17.9,1.5 Z';
const ghost=(y,off,cls,dur)=>`<g><animateTransform attributeName="transform" type="translate" from="${40-off} ${y}" to="${960-off} ${y}" dur="${dur}s" repeatCount="indefinite"/><path class="${cls}" d="M-14,14 V-2 A14,14 0 0 1 14,-2 V14 L9,9 L4.5,14 L0,9 L-4.5,14 L-9,9 Z"/><circle cx="-5" cy="-3" r="3.6" fill="#fff"/><circle cx="5" cy="-3" r="3.6" fill="#fff"/><circle cx="-3.6" cy="-3" r="1.7" fill="#1e3a8a"/><circle cx="6.4" cy="-3" r="1.7" fill="#1e3a8a"/></g>`;
const pacStrip=(y,dur=9)=>{
  let s='';
  for(let x=70;x<=930;x+=40){const t=(x-40)/920;
    s+=`<circle cx="${x}" cy="${y}" r="4" class="yl"><animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;${(t-.02).toFixed(3)};${t.toFixed(3)};.995;1" dur="${dur}s" repeatCount="indefinite"/></circle>`;}
  s+=`<g><animateTransform attributeName="transform" type="translate" from="40 ${y}" to="960 ${y}" dur="${dur}s" repeatCount="indefinite"/><path class="yl" d="${OPEN}"><animate attributeName="d" values="${OPEN};${SHUT};${OPEN}" dur=".45s" repeatCount="indefinite"/></path><circle cx="2" cy="-9" r="2.4" class="cd"/></g>`;
  s+=ghost(y,80,'c3',dur)+ghost(y,135,'c1',dur);
  return s;
};

/* ---------- HERO ---------- */
{
  const defs=G+`<clipPath id="cp"><rect width="1000" height="380" rx="22"/></clipPath><filter id="bl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="55"/></filter><pattern id="gr" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" class="ln" stroke-width="1"/></pattern><clipPath id="tw"><rect x="190" y="218" height="40" width="0"><animate attributeName="width" from="0" to="620" dur="2.6s" begin="2.4s" fill="freeze"/></rect></clipPath>`;
  let b=`<g clip-path="url(#cp)"><rect width="1000" height="380" class="cd"/><rect width="1000" height="380" fill="url(#gr)" opacity=".35"/>
<g filter="url(#bl)" opacity=".55">
<circle r="140" cx="200" cy="120" class="c1"><animateTransform attributeName="transform" type="translate" values="0 0;120 60;0 0" dur="14s" repeatCount="indefinite"/></circle>
<circle r="170" cx="800" cy="260" class="c2"><animateTransform attributeName="transform" type="translate" values="0 0;-140 -60;0 0" dur="17s" repeatCount="indefinite"/></circle>
<circle r="110" cx="520" cy="60" class="c3" opacity=".6"><animateTransform attributeName="transform" type="translate" values="0 0;-80 90;0 0" dur="11s" repeatCount="indefinite"/></circle>
</g>`;
  for(let i=0;i<34;i++){const x=(rnd()*960+20).toFixed(0),y=(rnd()*250+30).toFixed(0),r=(rnd()*1.8+.8).toFixed(1),d=(4+rnd()*6).toFixed(1);
    b+=`<circle cx="${x}" cy="${y}" r="${r}" class="${i%2?'c1':'c2'}"><animate attributeName="cy" values="${y};${y-28};${y}" dur="${d}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".15;.9;.15" dur="${d}s" repeatCount="indefinite"/></circle>`;}
  b+=`</g><rect x="1" y="1" width="998" height="378" rx="22" class="ln" stroke-width="1.5"/>
<circle cx="40" cy="38" r="5" class="c3"/><circle cx="58" cy="38" r="5" class="yl"/><circle cx="76" cy="38" r="5" class="c1"/>
<text x="96" y="43" font-size="13" class="mu">~/rohitkumarsundararajan</text><rect x="284" y="31" width="8" height="15" class="c1 bk"/>
<text x="500" y="178" text-anchor="middle" font-size="78" font-weight="800" letter-spacing="7" class="sans nm">ROHIT KUMAR S</text>
<rect x="500" y="196" height="3" rx="1.5" width="0" fill="url(#g)"><animate attributeName="width" from="0" to="240" dur=".9s" begin="2.2s" fill="freeze"/><animate attributeName="x" from="500" to="380" dur=".9s" begin="2.2s" fill="freeze"/></rect>
<text x="500" y="244" text-anchor="middle" font-size="22" letter-spacing="1" class="mu" clip-path="url(#tw)">Java Developer &#183; Full-Stack Builder &#183; DSA</text>
<rect x="205" y="222" width="3" height="26" class="c1 bk"><animate attributeName="x" from="205" to="795" dur="2.6s" begin="2.4s" fill="freeze"/></rect>`;
  b+=pacStrip(322);
  save('hero',wrap(1000,380,defs,b));
}

/* ---------- SECTION BANNERS ---------- */
[['experience','EXPERIENCE'],['projects','PROJECTS'],['arena','COMPETITIVE PROGRAMMING'],['skyline','CONTRIBUTION SKYLINE'],['wins','WINS'],['skills','SKILLS'],['arcade','ARCADE']].forEach(([k,l],i)=>{
  const hw=l.length*23/2+28,L=500-hw,R=500+hw,len=Math.round(L-40);
  const ln=(x1,x2)=>`<line x1="${x1}" y1="42" x2="${x2}" y2="42" class="ln" stroke-width="2" stroke-linecap="round"/><line x1="${x1}" y1="42" x2="${x2}" y2="42" class="sc1" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="60 ${len}"><animate attributeName="stroke-dashoffset" from="60" to="${-len}" dur="3.4s" repeatCount="indefinite"/></line>`;
  const dia=x=>`<rect x="${x-4}" y="38" width="8" height="8" transform="rotate(45 ${x} 42)" class="c1"><animate attributeName="opacity" values="1;.3;1" dur="2s" repeatCount="indefinite"/></rect>`;
  const b=ln(40,L)+ln(960,R)+dia(40)+dia(960)
   +`<text x="500" y="14" text-anchor="middle" font-size="11" letter-spacing="5" class="mu">// 0${i+1}</text>`
   +`<text x="500" y="51" text-anchor="middle" font-size="26" font-weight="800" letter-spacing="5" class="sans" fill="url(#g)">${l}</text>`;
  save('div-'+k,wrap(1000,80,G,b));
});

/* ---------- CARDS ---------- */
const card=(name,idx,title,sub,bullets,tags)=>{
  const n=bullets.length,ty=124+(n-1)*30+24,H=ty+28+24;
  let b=`<rect x="2" y="2" width="996" height="${H-4}" rx="18" class="cd ln" stroke-width="1.5"/>`
   +`<rect x="2" y="2" width="996" height="${H-4}" rx="18" stroke="url(#g)" stroke-width="2.5" stroke-linecap="round" pathLength="1000" stroke-dasharray="130 870"><animate attributeName="stroke-dashoffset" from="0" to="-1000" dur="7s" repeatCount="indefinite"/></rect>`
   +`<text x="925" y="100" text-anchor="end" font-size="88" font-weight="800" class="sans c2" opacity=".07">${idx}</text>`
   +`<text x="44" y="60" font-size="30" font-weight="800" class="sans" fill="url(#g)">${esc(title)}</text>`
   +`<text x="44" y="84" font-size="14" class="mu sans">${esc(sub)}</text>`
   +`<circle cx="960" cy="50" r="5" class="c1"/><circle cx="960" cy="50" r="5" class="sc1" stroke-width="1.5"><animate attributeName="r" values="5;16" dur="2s" repeatCount="indefinite"/><animate attributeName="opacity" values=".8;0" dur="2s" repeatCount="indefinite"/></circle>`;
  bullets.forEach((t,i)=>{const y=124+i*30;
    b+=`<g style="animation:up .7s ${(.3+i*.18).toFixed(2)}s both"><rect x="44" y="${y-9}" width="7" height="7" transform="rotate(45 47.5 ${y-5.5})" class="c1"/><text x="66" y="${y}" font-size="15" class="sans tx">${esc(t)}</text></g>`;});
  let x=44;
  tags.forEach((t,i)=>{const w=Math.round(t.length*7.9+30);
    b+=`<rect x="${x}" y="${ty}" width="${w}" height="28" rx="14" class="${i%2?'sc2':'sc1'}" stroke-width="1.2"/><text x="${x+w/2}" y="${ty+18}" text-anchor="middle" font-size="12.5" class="${i%2?'c2':'c1'}">${esc(t)}</text>`;x+=w+10;});
  save(name,wrap(1000,H,G,b));
};
card('card-wincredible','01','Wincredible Technologies','Web Developer Intern  |  Mar 2026 - Jun 2026',
 ['Built an end-to-end service booking platform for a client, working cross-functionally to deliver on time.',
  'Developed and maintained responsive WordPress websites, customizing themes and plugins to client needs.'],
 ['WordPress','Web Development','Client Delivery']);
card('card-devlatch','02','DevLatch','API Contract Drift Guard',
 ['Go reverse proxy that learns API schemas from live traffic and fails CI on breaking changes.',
  'Rename detector: 100% precision and recall on a held-out set; name matching alone gets 62% recall.',
  'TypeScript impact scanner (ts-morph) with auto-fix: 88% recall at 100% precision.',
  'Embedded React dashboard, GitHub Action PR comments, 113 tests, CI on Linux, macOS and Windows.'],
 ['Go','TypeScript','React','GitHub Actions']);
card('card-repodna','03','RepoDNA','Code Architecture & Quality Analyzer',
 ['Turns a GitHub/GitLab URL or ZIP into a repo health report with 3 DNA scores (0-100).',
  'Event-driven: Spring Boot API (12 REST endpoints, JWT) queues jobs on Redis for a Python worker.',
  'Tree-sitter AST analysis completes in 6-8 s.',
  'PostgreSQL model with 6 Flyway migrations and JSONB; React dashboard; 28 Testcontainers tests.'],
 ['Java','Spring Boot','Python','PostgreSQL','Redis','Docker','React']);

/* ---------- RATINGS ---------- */
{
  const R=[['LEETCODE','1859','MAX RATING',1859/2500],['CODECHEF CP','1555','MAX RATING',1555/2500],['CODECHEF DSA','1951','MAX RATING',1951/2500],['CODEFORCES','1136','NEWBIE',1136/2500],['CODESTUDIO','1506','ACHIEVER',1506/2500],['PROBLEMS','1835+','SOLVED',.92]];
  const C=2*Math.PI*46; let b='';
  R.forEach(([nm,v,cap,p],i)=>{const x=i*169.6,cx=x+76,cy=100,a=i%2?'2':'1',begin=(.2+i*.15).toFixed(2);
    b+=`<rect x="${x.toFixed(1)}" y="1" width="152" height="230" rx="16" class="cd ln" stroke-width="1.5"/>`
     +`<circle cx="${cx}" cy="${cy}" r="46" class="ln" stroke-width="8"/>`
     +`<circle cx="${cx}" cy="${cy}" r="46" class="sc${a}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${C.toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${C.toFixed(2)}" transform="rotate(-90 ${cx} ${cy})"><animate attributeName="stroke-dashoffset" from="${C.toFixed(2)}" to="${(C*(1-p)).toFixed(2)}" dur="1.8s" begin="${begin}s" fill="freeze" calcMode="spline" keySplines=".2 .8 .2 1" keyTimes="0;1"/></circle>`
     +`<text x="${cx}" y="${cy+9}" text-anchor="middle" font-size="${v.length>4?21:26}" font-weight="800" class="sans tx" opacity="0"><animate attributeName="opacity" from="0" to="1" dur=".6s" begin="${begin}s" fill="freeze"/>${v}</text>`
     +`<text x="${cx}" y="184" text-anchor="middle" font-size="12" letter-spacing="2" class="mu">${nm}</text>`
     +`<text x="${cx}" y="208" text-anchor="middle" font-size="12" font-weight="700" letter-spacing="1" class="c${a}">${cap}</text>`;});
  save('ratings',wrap(1000,232,'',b));
}

/* ---------- WINS ---------- */
{
  const W=[['1ST','1ST PLACE','g1','sg1','RRR Coding Contest',['INTELLINA 2K26','Coimbatore Institute of Technology']],
           ['1ST','1ST PLACE','g1','sg1','STRUCTX HACK',['Dept. of AI & DS, KIT']],
           ['2ND','RUNNER-UP','g2','sg2','CodeVerse',['Karpagam College of Engineering']],
           ['3RD','3RD PLACE','g3','sg3','CodeXtreme',['24-hour hackathon, KIT','400+ participants']]];
  let b='';
  W.forEach(([m,lab,f,s,ev,sub],i)=>{const x=i*256,cx=x+116;
    b+=`<rect x="${x+1}" y="1" width="230" height="198" rx="18" class="cd ln" stroke-width="1.5"/>`
     +`<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -5;0 0" dur="3s" begin="${(i*.4).toFixed(1)}s" repeatCount="indefinite"/>`
     +`<circle cx="${cx}" cy="62" r="34" class="${s}" stroke-width="3"/><circle cx="${cx}" cy="62" r="26" class="${f}" opacity=".14"/>`
     +`<text x="${cx}" y="69" text-anchor="middle" font-size="19" font-weight="800" class="sans ${f}">${m}</text></g>`
     +`<circle cx="${cx+44}" cy="30" r="2.5" class="${f}"><animate attributeName="opacity" values="0;1;0" dur="2.2s" begin="${i*.5}s" repeatCount="indefinite"/></circle>`
     +`<circle cx="${cx-46}" cy="88" r="2" class="${f}"><animate attributeName="opacity" values="0;1;0" dur="2.6s" begin="${i*.3+.8}s" repeatCount="indefinite"/></circle>`
     +`<text x="${cx}" y="118" text-anchor="middle" font-size="11" letter-spacing="3" class="mu">${lab}</text>`
     +`<text x="${cx}" y="146" text-anchor="middle" font-size="17" font-weight="800" class="sans tx">${esc(ev)}</text>`;
    sub.forEach((t,j)=>{b+=`<text x="${cx}" y="${168+j*17}" text-anchor="middle" font-size="12" class="sans mu">${esc(t)}</text>`;});});
  b+=`<rect x="1" y="224" width="998" height="62" rx="16" class="cd ln" stroke-width="1.5"/><text x="30" y="261" font-size="14" font-weight="800" letter-spacing="3" class="c1">NPTEL</text>`
   +`<line x1="112" y1="240" x2="112" y2="270" class="ln" stroke-width="1.5"/><line x1="335" y1="240" x2="335" y2="270" class="ln" stroke-width="1.5"/><line x1="640" y1="240" x2="640" y2="270" class="ln" stroke-width="1.5"/>`
   +`<text x="132" y="260" font-size="14" class="sans tx">Java <tspan class="c2" font-weight="700">98%</tspan> &#183; Top 1%</text>`
   +`<text x="355" y="260" font-size="14" class="sans tx">Cloud Computing <tspan class="c2" font-weight="700">90%</tspan> &#183; Top 5%</text>`
   +`<text x="660" y="260" font-size="14" class="sans tx">Algorithmic Graph Theory <tspan class="c2" font-weight="700">67%</tspan> &#183; Elite</text>`;
  save('wins',wrap(1000,288,'',b));
}

/* ---------- SKILLS (marquee rows) ---------- */
{
  const rows=[['LANGUAGES',['C','C++','Java','Python','SQL','HTML5','CSS3','JavaScript','TypeScript']],
              ['FRAMEWORKS & LIBRARIES',['Spring Boot','Spring Security','React','Maven','Flyway','Testcontainers']],
              ['DATABASES & TOOLS',['MySQL','PostgreSQL','Redis','Docker','GitHub Actions','JWT','REST APIs','Git','GitHub','VS Code','WordPress']],
              ['CORE COMPETENCIES',['DSA','Data Analysis','Data Modeling','Data Visualization','OOP','Software Design','Design Patterns']]];
  const pitch=92,H=rows.length*pitch+12;
  const defs=G+`<linearGradient id="fg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000"/><stop offset=".07" stop-color="#fff"/><stop offset=".93" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="fm"><rect width="1000" height="${H}" fill="url(#fg)"/></mask>`;
  let labels='',tracks='';
  rows.forEach(([lab,items],r)=>{const y0=r*pitch+6; let x=0,chips='';
    items.forEach((t,i)=>{const w=Math.round(t.length*8+36),a=i%2?'2':'1';
      chips+=`<g transform="translate(${x},0)"><rect width="${w}" height="32" rx="16" class="cd sc${a}" stroke-width="1.3"/><circle cx="17" cy="16" r="3.5" class="c${a}"/><text x="29" y="21" font-size="13" class="tx">${esc(t)}</text></g>`;x+=w+14;});
    const T=x,ty=y0+30,from=r%2?`${-T} ${ty}`:`0 ${ty}`,to=r%2?`0 ${ty}`:`${-T} ${ty}`;
    labels+=`<text x="40" y="${y0+16}" font-size="11" letter-spacing="4" class="mu">${esc(lab)}</text><rect x="${40+lab.length*11+8}" y="${y0+11}" width="30" height="2" rx="1" fill="url(#g)"/>`;
    tracks+=`<g><animateTransform attributeName="transform" type="translate" from="${from}" to="${to}" dur="${(T/36).toFixed(1)}s" repeatCount="indefinite"/>${[0,1,2].map(k=>`<g transform="translate(${k*T},0)">${chips}</g>`).join('')}</g>`;});
  save('skills',wrap(1000,H,defs,labels+`<g mask="url(#fm)">${tracks}</g>`));
}

/* ---------- FOOTER ---------- */
{
  const H=230;
  const wave=(y,amp,seg,dur,cls,op,rev)=>{const n=Math.ceil((1000+2*seg)/seg)+1;
    return `<path d="M0,${y} q${seg/2},${-amp} ${seg},0${(' t'+seg+',0').repeat(n-1)} L${n*seg},${H} L0,${H} Z" class="${cls}" opacity="${op}"><animateTransform attributeName="transform" type="translate" from="${rev?-2*seg:0} 0" to="${rev?0:-2*seg} 0" dur="${dur}s" repeatCount="indefinite"/></path>`;};
  const b=wave(120,18,150,7,'c1',.18,false)+wave(138,22,200,10,'c2',.16,true)+wave(156,14,120,5,'c3',.12,false)
   +`<text x="500" y="84" text-anchor="middle" font-size="24" font-style="italic" class="sans" fill="url(#g)">Building today what my future self will thank me for.</text>`
   +`<text x="500" y="206" text-anchor="middle" font-size="12" letter-spacing="6" class="mu bk">INSERT COIN TO CONTINUE</text>`;
  save('footer',wrap(1000,H,G,b));
}