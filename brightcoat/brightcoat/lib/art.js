// Original BrightCoat artwork, drawn in SVG (animated)
const N='#171a3a',Y='#f7c212',T='#e0603f',G='#3fa796',W='#fff',B='#2f55c9';
const r=(x,y,w,h,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`;
const c=(x,y,q,f)=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}"/>`;
const p=(d,f,e='')=>`<path d="${d}" fill="${f}" ${e}/>`;
const move=(v,d)=>`<animateTransform attributeName="transform" type="translate" values="0 0;${v};0 0" dur="${d}s" repeatCount="indefinite"/>`;
const glow=`<animate attributeName="opacity" values=".45;1;.45" dur="3s" repeatCount="indefinite"/>`;
const swipe=(d,col,w,t)=>`<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" pathLength="1" stroke-dasharray="1"><animate attributeName="stroke-dashoffset" values="1;0;0;1" keyTimes="0;.45;.9;1" dur="${t}s" repeatCount="indefinite"/></path>`;
const roller=(x,y,col)=>`<g>${move('0 -130',3)}${r(x,y,120,38,col,'rx="16"')}${p(`M${x+120} ${y+19}h20v45h-80v30`,'none',`stroke="${N}" stroke-width="8"`)}${r(x+48,y+90,24,80,N,'rx="10"')}</g>`;
const brush=(x,y,col)=>`<g>${move('120 30',4)}<g transform="translate(${x} ${y}) rotate(35)">${r(0,0,70,34,col,'rx="8"')}${r(0,30,70,18,'#b9bdc9')}${r(23,48,24,100,'#a96f3d','rx="12"')}</g></g>`;
const sofa=(col)=>r(150,300,300,80,col,'rx="24"')+r(130,340,340,60,col,'rx="20"')+r(160,398,16,30,N)+r(424,398,16,30,N);
const lamp=(x)=>p(`M${x} 0v70`,'none',`stroke="${N}" stroke-width="3"`)+p(`M${x-30} 100l30-34 30 34z`,Y)+`<g>${glow}${c(x,108,10,'#fff3b0')}</g>`;
const svg=(bg,body)=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450">${r(0,0,600,450,bg)}${body}</svg>`);
const floor=r(0,400,600,50,'#c9a27a');

export const art={
  painting:svg('#e9ecf7',swipe('M150 380V90',B,110,6)+swipe('M270 380V90',T,110,7)+roller(330,230,Y)+floor),
  exterior:svg('#bfe3f2',c(510,80,40,Y)+r(110,190,380,220,W)+p('M80 200 300 60l220 140z',T)+r(270,290,60,120,N)+r(150,240,80,70,B)+r(370,240,80,70,B)+brush(120,120,G)+r(0,400,600,50,G)),
  ceiling:svg('#3a3f6b',p('M0 0h600L480 130H120z',W)+`<g>${glow}${p('M80 25h440l-70 75H150z','none',`stroke="${Y}" stroke-width="10"`)}</g>`+[220,300,380].map((x)=>c(x,62,9,'#ffe58a')).join('')+sofa(G)+floor),
  finishes:svg(B,p('M0 400 260 0h110L150 400z',W)+p('M150 400 370 0h90L330 400z',Y)+p('M600 120V400H420z',T)+floor+brush(60,90,G)),
  panels:svg('#5b3a29',Array.from({length:20},(_,i)=>r(i*31,0,18,400,'#8a5a3b')).join('')+`<g>${glow}${r(132,72,336,226,Y,'rx="8"')}</g>`+r(145,85,310,200,'#eee9e2')+r(190,125,220,125,N,'rx="6"')+r(110,330,380,50,W)+floor),
  interior:svg('#f6d9c9',lamp(300)+r(60,90,110,140,W)+c(115,145,30,T)+sofa(B)+r(490,340,45,60,T)+c(512,300,40,G)+floor),
  wallpaper:svg(G,Array.from({length:35},(_,i)=>c(45+(i%7)*85,45+Math.floor(i/7)*85,22,i%2?Y:W)).join('')+`<g>${move('0 60',5)}${r(230,-60,130,340,W,'opacity=".9"')}${c(295,90,40,T)}</g>`+floor),
  commercial:svg('#dfe6ee',lamp(150)+lamp(450)+r(0,60,600,60,N)+r(140,270,320,130,Y,'rx="12"')+r(120,250,360,30,N,'rx="8"')+r(250,180,100,70,B,'rx="8"')+floor),
  message:svg('#dff1ee',r(190,40,220,370,N,'rx="36"')+r(205,75,190,290,W,'rx="12"')+`<g>${move('0 -14',3)}${r(225,100,120,50,'#e9ecf7','rx="20"')}${r(255,170,120,50,Y,'rx="20"')}${r(225,240,150,90,B,'rx="16"')}</g>`+brush(60,140,T)),
  visit:svg('#fde9c8',r(70,70,460,300,W)+r(100,150,130,220,'#dfe6ee')+r(320,130,150,110,B)+`<g>${move('0 40',4)}${r(70,300,460,46,Y,'rx="10"')}${Array.from({length:22},(_,i)=>r(90+i*20,300,3,i%5?14:26,N)).join('')}</g>`+floor),
  quote:svg('#e4e0fa',r(160,35,280,380,W,'rx="18"')+[100,150,200,250].map((y,i)=>c(205,y,14,G)+r(235,y-8,160-i*15,16,'#c9cde0','rx="8"')).join('')+swipe('M220 345l40 35 90-80',G,22,4)+brush(470,70,Y)),
  before:svg('#c9c5bd',p('M90 0l30 90-20 60 35 80M470 40l-25 80 30 70','none','stroke="#8d877c" stroke-width="4"')+c(250,120,45,'#b5b0a6')+c(420,260,30,'#b5b0a6')+sofa('#8b8b8b')+floor),
  brushes:svg('#fff6d6',swipe('M60 110C200 30 360 200 540 90',T,60,5)+swipe('M60 230C220 150 380 320 540 210',B,60,6)+swipe('M60 350C200 270 360 440 540 330',G,60,7)+brush(90,60,Y)+brush(300,240,T)),
};
