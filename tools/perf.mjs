import fs from 'node:fs';
const cut=(s,a,b)=>{const i=s.indexOf(a);if(i<0){console.log('MISS:',a.slice(0,60));return s}const j=s.indexOf(b,i);if(j<0){console.log('MISS end:',b);return s}return s.slice(0,i)+s.slice(j+b.length)};
const sub=(s,a,b)=>s.includes(a)?s.replace(a,()=>b):(console.log('MISS:',a.slice(0,60)),s);

let t=fs.readFileSync('tools/build-assets.mjs','utf8');
t=t.replace(/^const sweep=.*$/m,()=>'const sweep=(x1,x2,y)=>`<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" class="ln" stroke-width="2" stroke-linecap="round"/>`;');
t=t.replace(/^const dia=.*$/m,()=>'const dia=(x,y)=>`<rect x="${x-4}" y="${y-4}" width="8" height="8" transform="rotate(45 ${x} ${y})" class="c1"/>`;');
t=cut(t,'<circle cx="960" cy="50" r="5" class="sc1"','</circle>');
t=cut(t,'+`<rect x="1" y="${y+1}" width="998" height="158" rx="18" stroke="url(#g)"','</rect>`');
t=cut(t,'<animateTransform attributeName="transform" type="translate" values="${ix} ${iy};','repeatCount="indefinite"/>');
t=cut(t,'<animate attributeName="r" values="66;82;66"','repeatCount="indefinite"/>');
t=sub(t,'+spark(cx-56,100,f,2.6,i*.3+.8)+spark(cx+40,118,f,3,i*.2+1.4)','');
t=sub(t,'<g><animateTransform attributeName="transform" type="translate" values="${cx} 82;${cx} 74;${cx} 82" dur="3s" begin="${(i*.4).toFixed(1)}s" repeatCount="indefinite"/>','<g transform="translate(${cx} 82)">');
t=cut(t,'<animate attributeName="r" values="3;5;3"','repeatCount="indefinite"/>');
fs.writeFileSync('tools/build-assets.mjs',t);

let h=fs.readFileSync('tools/hero.mjs','utf8');
h=sub(h,'values="1000;0;0;1000" keyTimes="0;.32;.94;1" calcMode="spline" keySplines=".45 0 .25 1;0 0 1 1;0 0 1 1" dur="${CYCLE}s" repeatCount="indefinite"','values="1000;0" keyTimes="0;1" calcMode="spline" keySplines=".45 0 .25 1" dur="3.8s" fill="freeze"');
h=sub(h,'<g><animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;.86;.93;.999;1" dur="${CYCLE}s" repeatCount="indefinite"/>','<g>');
h=cut(h,'<path d="${all}" class="c2"','filter="url(#hz)"/>');
h=sub(h,'<g filter="url(#ro)">','<g>');
h=cut(h,'<filter id="ro"','</filter>');
h=cut(h,'<filter id="hz"','</filter>');
h=sub(h,'<path d="${all}" fill="url(#g)"/>','<path d="${all}" fill="url(#g)" stroke="url(#g)" stroke-width="1.6" stroke-linejoin="round"/>');
fs.writeFileSync('tools/hero.mjs',h);
console.log('patched');