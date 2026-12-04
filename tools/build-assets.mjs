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


/* ---------- shared ---------- */
const sweep=(x1,x2,y)=>{const len=Math.round(Math.abs(x2-x1));return `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" class="ln" stroke-width="2" stroke-linecap="round"/><line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" class="sc1" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="60 ${len}"><animate attributeName="stroke-dashoffset" from="60" to="${-len}" dur="3.4s" repeatCount="indefinite"/></line>`};
const dia=(x,y)=>`<rect x="${x-4}" y="${y-4}" width="8" height="8" transform="rotate(45 ${x} ${y})" class="c1"><animate attributeName="opacity" values="1;.3;1" dur="2s" repeatCount="indefinite"/></rect>`;

/* ---------- HERO ---------- */
{
  const rg=(id,c)=>`<radialGradient id="${id}"><stop offset="0" style="stop-color:var(--${c});stop-opacity:.5"/><stop offset="1" style="stop-color:var(--${c});stop-opacity:0"/></radialGradient>`;
  const defs=G+rg('r1','c1')+rg('r2','c2')+rg('r3','c3')
   +`<pattern id="dt" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" class="mu"/></pattern>`
   +`<radialGradient id="fd"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient><mask id="dm"><rect width="1000" height="400" fill="url(#fd)"/></mask>`
   +`<linearGradient id="sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>`
   +`<clipPath id="nmc"><text x="60" y="172" font-size="112" font-weight="900" letter-spacing="3" class="sans">ROHIT</text><text x="60" y="270" font-size="112" font-weight="900" letter-spacing="3" class="sans">KUMAR S</text></clipPath>`
   +`<clipPath id="tw"><rect x="56" y="296" height="38" width="0"><animate attributeName="width" from="0" to="640" dur="2.4s" begin="1.2s" fill="freeze"/></rect></clipPath>`;
  const drift=(dx,dy,d)=>`<animateTransform attributeName="transform" type="translate" values="0 0;${dx} ${dy};0 0" dur="${d}s" repeatCount="indefinite"/>`;
  let b=`<rect width="1000" height="400" fill="url(#dt)" mask="url(#dm)" opacity=".55"/>`
   +`<circle cx="250" cy="200" r="190" fill="url(#r1)">${drift(60,20,13)}</circle><circle cx="780" cy="200" r="200" fill="url(#r2)">${drift(-50,-20,16)}</circle><circle cx="560" cy="250" r="140" fill="url(#r3)">${drift(-40,-30,11)}</circle>`;
  [['</>',130,60],['{ }',430,40],['01',600,70],['=>',250,372],['::',520,368],['&&',930,52],['[]',690,374],['#',60,366]].forEach(([t,x,y],i)=>{
    b+=`<text x="${x}" y="${y}" font-size="20" font-weight="700" class="${i%2?'c1':'c2'}" opacity=".1"><animate attributeName="opacity" values=".08;.45;.08" dur="${5+i%4*1.5}s" begin="${i*.6}s" repeatCount="indefinite"/><animate attributeName="y" values="${y};${y-14};${y}" dur="${6+i%3*2}s" repeatCount="indefinite"/>${esc(t)}</text>`;});
  const ring=(r,dur,rev,dots,dash)=>`<g><animateTransform attributeName="transform" type="rotate" from="${rev?360:0}" to="${rev?0:360}" dur="${dur}s" repeatCount="indefinite"/><circle r="${r}" class="ln" stroke-width="1.5"${dash?` stroke-dasharray="${dash}"`:''}/>${dots}</g>`;
  b+=`<g transform="translate(790 200)">`
   +ring(80,14,false,`<circle cx="80" r="5" class="c1"/>`,'3 7')
   +ring(125,22,true,`<circle cx="125" r="6" class="c2"/><circle cx="-125" r="3.5" class="c3"/>`,'')
   +ring(170,34,false,`<circle cx="170" r="4.5" class="c3"/><circle cx="-170" r="3" class="c1"/>`,'2 9')
   +`<circle r="44" class="sc1" stroke-width="2"><animate attributeName="r" values="44;78" dur="3s" repeatCount="indefinite"/><animate attributeName="opacity" values=".6;0" dur="3s" repeatCount="indefinite"/></circle>`
   +`<polygon points="44,0 22,38.1 -22,38.1 -44,0 -22,-38.1 22,-38.1" class="cd" stroke="url(#g)" stroke-width="3" stroke-linejoin="round"/>`
   +`<text y="11" text-anchor="middle" font-size="30" font-weight="900" class="sans tx">RK</text><text y="11" text-anchor="middle" font-size="30" font-weight="900" class="sans" fill="url(#g)">RK</text></g>`;
  b+=`<g><animateTransform attributeName="transform" type="translate" from="-40 0" to="0 0" dur="1s" fill="freeze"/><animate attributeName="opacity" from="0" to="1" dur="1s" fill="freeze"/>`
   +`<text x="60" y="172" font-size="112" font-weight="900" letter-spacing="3" class="sans tx">ROHIT</text><text x="60" y="270" font-size="112" font-weight="900" letter-spacing="3" class="sans tx">KUMAR S</text>`
   +`<text x="60" y="172" font-size="112" font-weight="900" letter-spacing="3" class="sans" fill="url(#g)">ROHIT</text><text x="60" y="270" font-size="112" font-weight="900" letter-spacing="3" class="sans" fill="url(#g)">KUMAR S</text>`
   +`<g clip-path="url(#nmc)"><rect x="-200" y="60" width="140" height="240" fill="url(#sh)" transform="skewX(-20)"><animate attributeName="x" values="-200;800;800" keyTimes="0;.5;1" dur="6s" begin="1.2s" repeatCount="indefinite"/></rect></g></g>`
   +`<rect x="60" y="288" width="0" height="4" rx="2" fill="url(#g)"><animate attributeName="width" from="0" to="220" dur=".9s" begin=".8s" fill="freeze"/></rect>`
   +`<text x="60" y="324" font-size="22" letter-spacing="1" class="mu" clip-path="url(#tw)">Java Developer &#183; Full-Stack Builder &#183; DSA</text>`
   +`<rect x="58" y="300" width="3" height="28" class="c1 bk"><animate attributeName="x" from="58" to="650" dur="2.4s" begin="1.2s" fill="freeze"/></rect>`;
  save('hero',wrap(1000,400,defs,b));
}

/* ---------- SECTION BANNERS ---------- */
[['experience','EXPERIENCE'],['projects','PROJECTS'],['arena','COMPETITIVE PROGRAMMING'],['skyline','CONTRIBUTION SKYLINE'],['wins','WINS'],['skills','SKILLS'],['arcade','ARCADE']].forEach(([k,l])=>{
  const hw=l.length*23/2+28,L=500-hw,R=500+hw;
  const b=sweep(40,L,40)+sweep(960,R,40)+dia(40,40)+dia(960,40)
   +`<text x="500" y="49" text-anchor="middle" font-size="26" font-weight="800" letter-spacing="5" class="sans" fill="url(#g)">${l}</text>`;
  save('div-'+k,wrap(1000,80,G,b));
});

/* ---------- WINS (cups + medals) ---------- */
{
  const star='0,-17 2.6,-10.6 9.4,-10.2 4.1,-5.8 5.8,0.8 0,-3 -5.8,0.8 -4.1,-5.8 -9.4,-10.2 -2.6,-10.6';
  const cup=(f,s)=>`<path d="M-26,-34 H26 V-8 C26,14 14,26 0,26 C-14,26 -26,14 -26,-8 Z" class="${f} ${s}" fill-opacity=".2" stroke-width="3" stroke-linejoin="round"/>`
   +`<path d="M-26,-26 H-38 C-38,-6 -30,2 -21,5" class="${s}" stroke-width="3" stroke-linecap="round"/><path d="M26,-26 H38 C38,-6 30,2 21,5" class="${s}" stroke-width="3" stroke-linecap="round"/>`
   +`<rect x="-5" y="26" width="10" height="12" class="${f}"/><rect x="-20" y="38" width="40" height="9" rx="3" class="${f}"/><polygon points="${star}" class="${f}" transform="translate(0 -9)"/>`
   +`<path d="M-17,-27 V-12" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/>`;
  const medal=(f,s,n)=>`<path d="M-20,-48 H-6 L10,-10 H-4 Z" class="${f}" fill-opacity=".55"/><path d="M20,-48 H6 L-10,-10 H4 Z" class="${f}" fill-opacity=".9"/>`
   +`<circle cy="10" r="27" class="${s}" stroke-width="3.5"/><circle cy="10" r="20" class="${f}" fill-opacity=".2"/><text y="19" text-anchor="middle" font-size="24" font-weight="900" class="sans ${f}">${n}</text>`
   +`<path d="M-16,-2 A22,22 0 0 1 -4,-10" stroke="#fff" stroke-opacity=".6" stroke-width="3" stroke-linecap="round"/>`;
  const spark=(x,y,f,d,beg)=>`<path d="M0,-6 L1.6,-1.6 L6,0 L1.6,1.6 L0,6 L-1.6,1.6 L-6,0 L-1.6,-1.6 Z" class="${f}" transform="translate(${x} ${y})" opacity="0"><animate attributeName="opacity" values="0;1;0" dur="${d}s" begin="${beg}s" repeatCount="indefinite"/></path>`;
  const W=[['cup','1','1ST PLACE','g1','sg1','g1','RRR Coding Contest',['INTELLINA 2K26','Coimbatore Institute of Technology']],
           ['cup','1','1ST PLACE','g1','sg1','g1','STRUCTX HACK',['Dept. of AI & DS, KIT']],
           ['medal','2','RUNNER-UP','g2','sg2','g2','CodeVerse',['Karpagam College of Engineering']],
           ['medal','3','3RD PLACE','g3','sg3','g3','CodeXtreme',['24-hour hackathon, KIT','400+ participants']]];
  let defs='',b='';
  W.forEach(([kind,n,lab,f,s,gv,ev,sub],i)=>{const x=i*256,cx=x+116;
    defs+=`<radialGradient id="w${i}"><stop offset="0" style="stop-color:var(--${gv});stop-opacity:.4"/><stop offset="1" style="stop-color:var(--${gv});stop-opacity:0"/></radialGradient>`;
    b+=`<rect x="${x+1}" y="1" width="230" height="228" rx="18" class="cd ln" stroke-width="1.5"/>`
     +`<circle cx="${cx}" cy="84" r="76" fill="url(#w${i})"><animate attributeName="r" values="66;82;66" dur="3.6s" repeatCount="indefinite"/></circle>`
     +`<g><animateTransform attributeName="transform" type="translate" values="${cx} 82;${cx} 74;${cx} 82" dur="3s" begin="${(i*.4).toFixed(1)}s" repeatCount="indefinite"/><g transform="scale(1.2)">${kind==='cup'?cup(f,s):medal(f,s,n)}</g></g>`
     +spark(cx+52,38,f,2.2,i*.5)+spark(cx-56,100,f,2.6,i*.3+.8)+spark(cx+40,118,f,3,i*.2+1.4)
     +`<text x="${cx}" y="158" text-anchor="middle" font-size="11" letter-spacing="3" class="mu">${lab}</text>`
     +`<text x="${cx}" y="182" text-anchor="middle" font-size="17" font-weight="800" class="sans tx">${esc(ev)}</text>`;
    sub.forEach((t,j)=>{b+=`<text x="${cx}" y="${202+j*16}" text-anchor="middle" font-size="12" class="sans mu">${esc(t)}</text>`;});});
  b+=`<rect x="1" y="248" width="998" height="62" rx="16" class="cd ln" stroke-width="1.5"/><text x="30" y="285" font-size="14" font-weight="800" letter-spacing="3" class="c1">NPTEL</text>`
   +[112,335,640].map(x=>`<line x1="${x}" y1="264" x2="${x}" y2="294" class="ln" stroke-width="1.5"/>`).join('')
   +`<text x="132" y="284" font-size="14" class="sans tx">Java <tspan class="c2" font-weight="700">98%</tspan> &#183; Top 1%</text>`
   +`<text x="355" y="284" font-size="14" class="sans tx">Cloud Computing <tspan class="c2" font-weight="700">90%</tspan> &#183; Top 5%</text>`
   +`<text x="660" y="284" font-size="14" class="sans tx">Algorithmic Graph Theory <tspan class="c2" font-weight="700">67%</tspan> &#183; Elite</text>`;
  save('wins',wrap(1000,312,defs,b));
}

/* ---------- SKILLS (logo tiles) ---------- */
const GL={
 sql:'<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
 rest:'<path d="M4 8h15m-4-4 4 4-4 4M20 16H5m4-4-4 4 4 4"/>',
 dsa:'<circle cx="12" cy="5" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M11 7.3 7 15.7M13 7.3l4 8.4M8.5 18h7"/>',
 analysis:'<path d="M5 20V11m7 9V4m7 16v-6M3 20h18"/>',
 model:'<rect x="3" y="4" width="7" height="6" rx="1"/><rect x="14" y="14" width="7" height="6" rx="1"/><path d="M10 7h4v7"/>',
 viz:'<path d="M3 17l5-6 4 3 8-9M16 5h4v4"/><path d="M3 21h18"/>',
 oop:'<path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3zM4 7.5l8 4.5 8-4.5M12 12v9"/>',
 layers:'<path d="M12 3 3 8l9 5 9-5-9-5zM3 13l9 5 9-5M3 17.5 12 22l9-4.5"/>',
 grid:'<rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><path d="M17 13v8m-4-4h8"/>',
 code:'<path d="M8 7 3 12l5 5m8-10 5 5-5 5M14 4l-4 16"/>'};
const PAN=[
 ['LANGUAGES',[['C','c'],['C++','cplusplus'],['Java','openjdk'],['Python','python'],['SQL',null,'sql'],['HTML5','html5'],['CSS3','css3'],['JavaScript','javascript'],['TypeScript','typescript']]],
 ['FRAMEWORKS & LIBRARIES',[['Spring Boot','springboot'],['Spring Security','springsecurity'],['React','react'],['Maven','apachemaven'],['Flyway','flyway'],['Testcontainers','testcontainers']]],
 ['DATABASES & TOOLS',[['MySQL','mysql'],['PostgreSQL','postgresql'],['Redis','redis'],['Docker','docker'],['GitHub Actions','githubactions'],['JWT','jsonwebtokens'],['REST APIs',null,'rest'],['Git','git'],['GitHub','github'],['VS Code','visualstudiocode','code'],['WordPress','wordpress']]],
 ['CORE COMPETENCIES',[['DSA',null,'dsa'],['Data Analysis',null,'analysis'],['Data Modeling',null,'model'],['Data Visualization',null,'viz'],['OOP',null,'oop'],['Software Design',null,'layers'],['Design Patterns',null,'grid']]]];
const IC={};
await Promise.all([...new Set(PAN.flatMap(p=>p[1].map(i=>i[1]).filter(Boolean)))].map(async s=>{
  try{const r=await fetch(`https://cdn.jsdelivr.net/npm/simple-icons@13/icons/${s}.svg`);if(!r.ok)throw new Error(r.status);IC[s]=(await r.text()).match(/ d="([^"]+)"/)[1];}
  catch(e){console.log('icon missing, using glyph:',s)}}));
{
  let y=0,b='';
  PAN.forEach(([title,items],pi)=>{
    const n=items.length,step=Math.min(98,(960-80)/(n-1)),x0=(1000-((n-1)*step+80))/2;
    b+=`<rect x="1" y="${y+1}" width="998" height="158" rx="18" class="cd ln" stroke-width="1.5"/>`
     +`<rect x="1" y="${y+1}" width="998" height="158" rx="18" stroke="url(#g)" stroke-width="2" stroke-linecap="round" pathLength="1000" stroke-dasharray="90 910"><animate attributeName="stroke-dashoffset" from="0" to="-1000" dur="${8+pi*2}s" repeatCount="indefinite"/></rect>`
     +`<rect x="28" y="${y+23}" width="4" height="16" rx="2" fill="url(#g)"/><text x="42" y="${y+36}" font-size="13" font-weight="800" letter-spacing="4" class="sans tx">${esc(title)}</text>`;
    items.forEach(([lab,slug,gl],i)=>{
      const x=x0+i*step,ty=y+54,k=['c1','c2','c3'][(i+pi)%3],ix=(x+24.4).toFixed(1),iy=ty+12;
      const ic=slug&&IC[slug]?`<g transform="scale(1.3)"><path d="${IC[slug]}" class="${k}"/></g>`:`<g transform="scale(1.3)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="stroke:var(--${k})">${GL[gl||'code']}</g>`;
      const lines=lab.length>9&&lab.includes(' ')?lab.split(' '):[lab],fs=Math.max(...lines.map(l=>l.length))>11?9.8:11;
      b+=`<g style="animation:up .6s ${(.1+pi*.12+i*.06).toFixed(2)}s both"><rect x="${x.toFixed(1)}" y="${ty}" width="80" height="86" rx="14" class="cd ln" stroke-width="1.2"/>`
       +`<g transform="translate(${ix} ${iy})"><animateTransform attributeName="transform" type="translate" values="${ix} ${iy};${ix} ${iy-4};${ix} ${iy}" dur="${3+(i%4)*.5}s" begin="${(i*.3).toFixed(1)}s" repeatCount="indefinite"/>${ic}</g>`
       +lines.map((l,j)=>`<text x="${(x+40).toFixed(1)}" y="${ty+(lines.length>1?62:68)+j*13}" text-anchor="middle" font-size="${fs}" class="sans tx">${esc(l)}</text>`).join('')+`</g>`;});
    y+=176;});
  save('skills',wrap(1000,y-16,G,b));
}

/* ---------- FOOTER ---------- */
{
  const q='Building today what my future self will thank me for.';
  const b=sweep(40,190,50)+sweep(960,810,50)+dia(40,50)+dia(960,50)
   +`<text x="500" y="58" text-anchor="middle" font-size="22" font-style="italic" class="sans tx">${q}</text><text x="500" y="58" text-anchor="middle" font-size="22" font-style="italic" class="sans" fill="url(#g)">${q}</text>`
   +[['c1',488],['c2',500],['c3',512]].map(([c,x],i)=>`<circle cx="${x}" cy="92" r="3" class="${c}"><animate attributeName="r" values="3;5;3" dur="1.6s" begin="${i*.25}s" repeatCount="indefinite"/></circle>`).join('');
  save('footer',wrap(1000,110,G,b));
}