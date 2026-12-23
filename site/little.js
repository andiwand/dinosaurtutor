/* Picture games for children who cannot read yet: 'a' for the youngest, 'b' for preschool. Questions are read aloud. */
const SOLID=[[6,'red','rot'],[1,'blue','blau'],[4,'green','grün'],[7,'yellow','gelb'],[2,'purple','lila'],[0,'pink','rosa']];
const FORM=[
 ['circle','Kreis',c=>`<circle r="38" fill="${c}"/>`],
 ['square','Quadrat',c=>`<rect x="-34" y="-34" width="68" height="68" rx="4" fill="${c}"/>`],
 ['triangle','Dreieck',c=>`<path d="M0-40 43 34H-43Z" fill="${c}"/>`],
 ['star','Stern',c=>`<path transform="scale(3.8)" d="M0-11 3.500-4 11-3 5.500 2.500 7 10 0 6.500-7 10-5.500 2.500-11-3-3.500-4Z" fill="${c}"/>`],
 ['heart','Herz',c=>`<path d="M0 38C-66-6-38-48-12-36-4-32 0-26 0-20 0-26 4-32 12-36 38-48 66-6 0 38Z" fill="${c}"/>`],
 ['moon','Mond',c=>`<path d="M14-40A40 40 0 1 0 14 40 44 44 0 0 1 14-40Z" fill="${c}"/>`]];
const THING=[
 ['apples','Äpfel','<path d="M0-12C-8-20-21-14-20 0-19 14-9 21 0 17 9 21 19 14 20 0 21-14 8-20 0-12Z" fill="#e8483f"/><path d="M0-12Q0-19 4-23" stroke="#6b4a2a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M4-17Q11-27 18-21 14-12 4-17Z" fill="#5aa83a"/>'],
 ['eggs','Eier','<g transform="translate(0 20) scale(.52)">'+eggPic('#4b8df0')+'</g>'],
 ['stars','Sterne','<path transform="scale(1.9)" d="M0-11 3.500-4 11-3 5.500 2.500 7 10 0 6.500-7 10-5.500 2.500-11-3-3.500-4Z" fill="#f2b51d"/>'],
 ['flowers','Blumen',[0,72,144,216,288].map(a=>`<circle transform="rotate(${a})" cy="-12" r="9" fill="#e9559b"/>`).join('')+'<circle r="7" fill="#ffd04a"/>'],
 ['fish','Fische','<path d="M-8 0-22-12V12Z" fill="#275fb8"/><ellipse cx="4" rx="17" ry="12" fill="#4b8df0"/><circle cx="12" cy="-3" r="2.500" fill="#173b34"/>']];
const ASK={
 en:{color:'Which egg has the same colour?',form:'Find the same shape.',big:'Which dino is the biggest?',small:'Which dino is the smallest?',shade:'Which shadow belongs to the dino?',same:'Where are just as many?',count:w=>`How many ${w} are there?`,most:w=>`Where are the most ${w}?`,least:w=>`Where are the fewest ${w}?`,next:'What comes next?',num:'Which number is missing?',odd:'Which one is different?',sum:'How many are there together?',sumIs:(a,b)=>`${a} plus ${b} is ${a+b}`},
 de:{color:'Welches Ei hat dieselbe Farbe?',form:'Finde die gleiche Form.',big:'Welcher Dino ist am größten?',small:'Welcher Dino ist am kleinsten?',shade:'Welcher Schatten gehört zum Dino?',same:'Wo sind es gleich viele?',count:w=>`Wie viele ${w} sind das?`,most:w=>`Wo sind die meisten ${w}?`,least:w=>`Wo sind die wenigsten ${w}?`,next:'Was kommt als Nächstes?',num:'Welche Zahl fehlt?',odd:'Was passt nicht dazu?',sum:'Wie viele sind es zusammen?',sumIs:(a,b)=>`${a} plus ${b} ist ${a+b}`}};
const box=(s,v='-50 -50 100 100',c='')=>`<svg viewBox="${v}" class="${c}" aria-hidden="true">${s}</svg>`;
const at=(x,y,s)=>`<g transform="translate(${x} ${y})">${s}</g>`;
const figure=n=>`<text y="27" text-anchor="middle" font-size="78" font-weight="800" fill="#173b34">${n}</text>`;
const digit=n=>box(figure(n));
const littleDino=(k,c,z=1,cls='')=>box(`<g transform="scale(${z})">${babyPic({k,c})}</g>`,'-76 -104 140 110',cls);
const plainEgg=c=>box(`<path d="${EGG}" fill="${c}"/><path d="M-16-58Q-22-46-22-34" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>`,'-40 -84 80 90');
/* n things in rows of w, centred on 0,0 */
const rows=(n,s,w)=>{const h=Math.ceil(n/w);return[...Array(n).keys()].map(i=>{const r=Math.floor(i/w),m=r<h-1?w:n-w*(h-1);return at((i%w-(m-1)/2)*48,(r-(h-1)/2)*48,s)}).join('')};
const heap=(n,s)=>box(rows(n,s,n===4?2:3),'-76 -76 152 152');
const row=(n,s,w=5)=>{const c=Math.min(n,w),h=Math.ceil(n/w);return box(rows(n,s,w),`${-c*24} ${-h*24} ${c*48} ${h*48}`)};
const line3=(l,w=100)=>box(l.map((s,i)=>at(i*w+w/2,0,s)).join(''),`0 -50 ${l.length*w} 100`);
const GAP='<rect x="-40" y="-42" width="80" height="84" rx="14" fill="none" stroke="#c9b98c" stroke-width="5" stroke-dasharray="10 8"/>'+`<text y="22" text-anchor="middle" font-size="62" font-weight="800" fill="#b8330f">?</text>`;
/* shows without words what is asked for: the marked one of three */
const cue=(i,bars)=>box([0,1,2].map(k=>{const c=k===i?'#f2603c':'#dcd3ba';return bars?`<rect x="${k*44+4}" y="${50-(k*18+14)}" width="32" height="${k*18+14}" rx="5" fill="${c}"/>`:`<circle cx="${[14,50,102][k]}" cy="${50-(k*8+9)}" r="${k*8+9}" fill="${c}"/>`}).join(''),'0 -2 134 54');

function littleTasks(op,l,lang,N){
 const x=ASK[lang],w=lang==='de'?1:0,R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
 const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
 const span=(a,b)=>[...Array(b-a+1).keys()].map(i=>i+a);
 /* N entries of the list, all used before one returns and never twice in a row */
 const deal=a=>{const o=[];while(o.length<N){const m=mix(a);if(a.length>1&&m[0]===o.at(-1))m.reverse();o.push(...m)}return o.slice(0,N)};
 const task=(frage,pic,right,wrong,draw,tell,lab)=>{const o=mix([right,...wrong]);return{typ:'bild',frage,pic,opts:o.map(draw),lab:lab&&o.map(lab),right:o.indexOf(right),tell}};
 const others=(a,r,n=2)=>mix(a.filter(v=>v!==r)).slice(0,n);
 /* wrong numbers close to the right one */
 const near=(r,a,b)=>mix(span(a,b).filter(v=>v!==r&&Math.abs(v-r)<4)).slice(0,2);
 const col=s=>COL[s[0]], num=(f,pic,r,a,b,tell)=>task(f,pic,r,near(r,a,b),digit,tell||String(r),String);
 const things=deal(THING);
 const make={
  a:[
   ()=>deal(SOLID).map(s=>task(x.color,littleDino(R(0,5),col(s)),s,others(SOLID,s),o=>plainEgg(col(o)[0]),s[1+w],o=>o[1+w])),
   ()=>deal(FORM).map(f=>{const c=mix(SOLID);return task(x.form,box(f[2](col(c[3])[0])),f,others(FORM,f),o=>box(o[2](col(c[0])[0])),f[w],o=>o[w])}),
   ()=>deal([0,1,2,3,4,5]).map((k,i)=>{const c=col(SOLID[R(0,5)]),big=i%2===0;return task(big?x.big:x.small,cue(big?2:0),big?1:.4,big?[.4,.68]:[.68,1],z=>littleDino(k,c,z))}),
   ()=>deal([0,1,2,3,4,5]).map(k=>task(x.shade,littleDino(k,col(SOLID[R(0,5)])),k,others([0,1,2,3,4,5],k),o=>littleDino(o,COL[0],1,'shade'))),
   ()=>deal([1,2,3,4]).map((n,i)=>{const t=things[i],u=others(THING,t,1)[0];return task(x.same,row(n,t[2]),n,others([1,2,3,4],n),o=>heap(o,u[2]),String(n))}),
   ()=>deal([1,2,3,4,5]).map((n,i)=>num(x.count(things[i][w]),row(n,things[i][2]),n,1,5))],
  b:[
   ()=>deal(span(4,10)).map((n,i)=>num(x.count(things[i][w]),row(n,things[i][2]),n,3,10)),
   ()=>things.map((t,i)=>{const o=mix(span(2,9)).slice(0,3).sort((a,b)=>a-b),most=i%2===0,r=o[most?2:0];return task((most?x.most:x.least)(t[w]),cue(most?2:0,true),r,o.filter(v=>v!==r),n=>heap(n,t[2]),String(r))}),
   ()=>deal(['ab','aab','abb','abc']).map((p,i)=>{
    const f=mix(FORM),c=mix(SOLID),d='abc'.split('').map((_,j)=>f[j][2](col(c[j])[0])),n=p.length===2?R(4,5):R(5,6),q=j=>'abc'.indexOf(p[j%p.length]);
    return task(x.next,line3([...span(0,n-1).map(j=>d[q(j)]),GAP]),q(n),[0,1,2].filter(j=>j!==q(n)),j=>box(d[j]))}),
   ()=>deal(span(1,7)).map((a,i)=>{const g=i<4?3:R(0,3);return num(x.num,line3([0,1,2,3].map(j=>j===g?GAP:figure(a+j)),84),a+g,1,10)}),
   ()=>deal([0,1,2,3,4,5]).map((k,i)=>{const c=mix(SOLID).map(col),o=others([0,1,2,3,4,5],k,1)[0];return task(x.odd,'',0,[1,2,3],j=>littleDino(j?k:o,c[i<4?0:j]))}),
   ()=>deal(span(0,7)).map((_,i)=>{const s=i<4?R(2,5):R(5,8),a=R(Math.max(1,s-5),Math.min(5,s-1)),b=s-a,t=things[i][2],W=(s+1)*48;
    return num(x.sum,box([...span(0,s)].map(j=>at(j*48+24,0,j===a?'<path d="M-13 0H13M0-13V13" stroke="#173b34" stroke-width="7" stroke-linecap="round"/>':t)).join(''),`0 -26 ${W} 52`),s,1,9,x.sumIs(a,b))})]};
 return make[op][l]();
}
/* pictures for the level buttons */
const LITTLE_ICON={
 a:[box(at(-24,0,'<circle r="20" fill="#e8483f"/>')+at(24,0,'<circle r="20" fill="#3f7fe0"/>'),'-50 -24 100 48'),
  box(at(-26,0,`<g transform="scale(.5)">${FORM[2][2]('#8a4fd8')}</g>`)+at(26,0,`<g transform="scale(.5)">${FORM[3][2]('#f2b51d')}</g>`),'-50 -24 100 48'),
  cue(2),littleDino(3,COL[0],1,'shade'),
  box(rows(2,THING[0][2],3),'-60 -26 120 52'),box(`<g transform="scale(.52)">${at(-62,0,figure(1))}${figure(2)}${at(62,0,figure(3))}</g>`,'-54 -24 108 48')],
 b:[box(`<g transform="scale(.52)">${at(-45,0,figure(5))}${at(35,0,figure(10))}</g>`,'-54 -24 108 48'),cue(2,true),
  box([0,1,2].map(i=>at(i*34-34,0,`<g transform="scale(.36)">${FORM[i%2][2](i%2?'#3f7fe0':'#e8483f')}</g>`)).join(''),'-54 -20 108 40'),
  box(`<g transform="scale(.48)">${at(-90,0,figure(3))}${GAP}${at(90,0,figure(5))}</g>`,'-66 -24 132 48'),
  box([0,1,2].map(i=>at(i*34-34,0,`<circle r="13" fill="${i===1?'#f2603c':'#8fbdb0'}"/>`)).join(''),'-54 -20 108 40'),
  box(at(-34,0,THING[0][2])+'<path d="M-9 0H9M0-9V9" stroke="#173b34" stroke-width="6" stroke-linecap="round"/>'+at(34,0,THING[0][2]),'-60 -26 120 52')]};
