import fs from 'node:fs';
import opentype from 'opentype.js';

const FONT='mr-dafoe';          // try: mansalva | permanent-marker | yellowtail | sacramento | mrs-saint-delafield
const TEXT='Rohit Kumar S', W=1000, TARGET=860, PAD=50, CYCLE=11;

const res=await fetch(`https://cdn.jsdelivr.net/npm/@fontsource/${FONT}@5/files/${FONT}-latin-400-normal.woff`);
if(!res.ok) throw new Error('font download failed ('+res.status+') - try another FONT');
const font=opentype.parse(await res.arrayBuffer());

const size=100*TARGET/font.getAdvanceWidth(TEXT,100,{kerning:true});
const collect=(x,y)=>{const out=[];font.forEachGlyph(TEXT,x,y,size,{kerning:true},(g,gx,gy,s)=>{const p=g.getPath(gx,gy,s);if(p.commands.length)out.push({p,b:p.getBoundingBox()})});return out};

let gl=collect(0,0);
const minX=Math.min(...gl.map(g=>g.b.x1)),maxX=Math.max(...gl.map(g=>g.b.x2)),minY=Math.min(...gl.map(g=>g.b.y1)),maxY=Math.max(...gl.map(g=>g.b.y2));
const dx=(W-(maxX-minX))/2-minX, dy=PAD-minY, H=Math.ceil(maxY-minY+2*PAD);
gl=collect(dx,dy);

const all=gl.map(g=>g.p.toPathData(2)).join(' ');

// zigzag "pen stroke" that sweeps over every letter in order
const step=size*0.3, sw=Math.round(step*0.9);
const pts=[]; let tg=false;
gl.forEach(({b})=>{const top=b.y1-10,bot=b.y2+10;for(let x=b.x1-10;x<b.x2+step;x+=step/2){pts.push([x.toFixed(1),(tg?top:bot).toFixed(1)]);tg=!tg}});
const pen='M'+pts.map(p=>p.join(',')).join(' L');

const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" fill="none" role="img" aria-label="Rohit Kumar S">
<style>:root{--tx:#e6edf3;--c1:#22d3ee;--c2:#a855f7;--c3:#f472b6}@media (prefers-color-scheme: light){:root{--tx:#1f2328;--c1:#0891b2;--c2:#7c3aed;--c3:#db2777}}.tx{fill:var(--tx)}.c2{fill:var(--c2);stroke:var(--c2)}</style>
<defs>
<linearGradient id="g" x1="0" y1="0" x2="1" y2="0.3"><stop offset="0" style="stop-color:var(--c1)"/><stop offset=".55" style="stop-color:var(--c2)"/><stop offset="1" style="stop-color:var(--c3)"/></linearGradient>
<filter id="ro" x="-5%" y="-10%" width="110%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.5"/></filter>
<filter id="hz" x="-10%" y="-20%" width="120%" height="140%"><feGaussianBlur stdDeviation="5"/></filter>
<mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><path d="${pen}" stroke="#fff" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" pathLength="1000" stroke-dasharray="1000" stroke-dashoffset="1000"><animate attributeName="stroke-dashoffset" values="1000;0;0;1000" keyTimes="0;.32;.94;1" calcMode="spline" keySplines=".45 0 .25 1;0 0 1 1;0 0 1 1" dur="${CYCLE}s" repeatCount="indefinite"/></path></mask>
</defs>
<g><animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;.86;.93;.999;1" dur="${CYCLE}s" repeatCount="indefinite"/>
<g mask="url(#m)">
<path d="${all}" class="c2" stroke-width="6" stroke-linejoin="round" opacity=".28" filter="url(#hz)"/>
<g filter="url(#ro)"><path d="${all}" class="tx"/><path d="${all}" fill="url(#g)"/></g>
</g></g></svg>`;
fs.writeFileSync('assets/hero.svg',svg);
console.log(`wrote assets/hero.svg (${W}x${H}, font: ${FONT})`);