// Art kit for عزومات ليبية: every function returns a standalone SVG string.
(function(G){
var OL='#5a3a24';
var GR={};
function hx(c){c=c.replace('#','');return [parseInt(c.substr(0,2),16),parseInt(c.substr(2,2),16),parseInt(c.substr(4,2),16)];}
function mix(c,t,a){var x=hx(c),y=hx(t);return '#'+x.map(function(v,i){var n=Math.round(v+(y[i]-v)*a);return ('0'+n.toString(16)).slice(-2);}).join('');}
function L(c,a){return mix(c,'#ffffff',a);} function Dk(c,a){return mix(c,'#1a0d05',a);}
function gradSkin(c){var id='s'+c.replace('#','');if(!GR[id])GR[id]='<linearGradient id="'+id+'" x1=".3" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="'+L(c,.18)+'"/><stop offset=".6" stop-color="'+c+'"/><stop offset="1" stop-color="'+Dk(c,.09)+'"/></linearGradient>';return 'url(#'+id+')';}
function SK(d,c){return '<path d="'+d+'" fill="'+gradSkin(c)+'" stroke="'+Dk(c,.4)+'" stroke-width="1.7" stroke-opacity=".8" stroke-linejoin="round"/>';}
function grad(c){var id='v'+c.replace('#','');if(!GR[id])GR[id]='<linearGradient id="'+id+'" x1=".2" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="'+L(c,.28)+'"/><stop offset=".45" stop-color="'+c+'"/><stop offset="1" stop-color="'+Dk(c,.28)+'"/></linearGradient>';return 'url(#'+id+')';}
var DEFS='<defs>'+
'<linearGradient id="gShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#2a1205" stop-opacity=".2"/></linearGradient>'+
'<linearGradient id="gSide" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".16"/><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset=".75" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient>'+
'<radialGradient id="gFace" cx=".45" cy=".38" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#7a3d1e" stop-opacity=".22"/></radialGradient>'+
'<radialGradient id="gFaceSoft" cx=".45" cy=".35" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".4"/><stop offset=".65" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#c0785a" stop-opacity=".12"/></radialGradient>'+
'<linearGradient id="gSteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7d8894"/><stop offset=".22" stop-color="#d9e0e7"/><stop offset=".45" stop-color="#aab4bf"/><stop offset=".8" stop-color="#eef2f5"/><stop offset="1" stop-color="#8a96a3"/></linearGradient>'+
'<linearGradient id="gBrass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9c6b1d"/><stop offset=".3" stop-color="#f3cf6b"/><stop offset=".6" stop-color="#c9922e"/><stop offset=".85" stop-color="#ffe39a"/><stop offset="1" stop-color="#a87422"/></linearGradient>'+
'<linearGradient id="gWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9783f"/><stop offset="1" stop-color="#7f4a22"/></linearGradient>'+
'<radialGradient id="gPlate" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#ffffff"/><stop offset=".8" stop-color="#eef0f2"/><stop offset="1" stop-color="#c9ced4"/></radialGradient>'+
'<radialGradient id="gSoft" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>'+
'</defs>';
function svg(vb,body,w,h){var g='';for(var k in GR)g+=GR[k];GR={};return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+vb+'"'+(w?' width="'+w+'" height="'+h+'"':'')+'>'+DEFS.replace('</defs>',g+'</defs>')+body+'</svg>';}
function sh(cx,cy,rx,ry){return '<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="url(#gSoft)"/>';}
function P(d,f,extra){var hex=/^#[0-9a-f]{6}$/i.test(f);var st=hex?Dk(f,.55):OL;return '<path d="'+d+'" fill="'+(hex?grad(f):f)+'" stroke="'+st+'" stroke-width="1.9" stroke-opacity=".9" stroke-linejoin="round"'+(extra||'')+'/>';}
function gloss(cx,cy,rx,ry,o){return '<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="#fff" opacity="'+(o||.45)+'"/>';}
function shade(d){return '<path d="'+d+'" fill="url(#gShade)" opacity=".8"/>';}

// ---------- faces ----------
var EYE,FEM;
function eyes(ex,glasses){
  var s='';
  if(ex==='happy') s+='<path d="M80 92 q7 -8 14 0 M106 92 q7 -8 14 0" stroke="'+OL+'" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
  else{
    [87,113].forEach(function(x){
      s+='<ellipse cx="'+x+'" cy="91" rx="8.6" ry="10.4" fill="#fff" stroke="'+OL+'" stroke-width="1.4" stroke-opacity=".6"/>'+
         '<ellipse cx="'+x+'" cy="92.5" rx="6.4" ry="7.8" fill="'+(EYE||'#6b3a1a')+'"/><ellipse cx="'+x+'" cy="94" rx="3.6" ry="4.4" fill="#1a0d05"/>'+
         '<circle cx="'+(x+2.4)+'" cy="88.5" r="2.7" fill="#fff"/><circle cx="'+(x-2.4)+'" cy="96.5" r="1.2" fill="#fff" opacity=".85"/>';
    });
    if(FEM) s+='<path d="M78.5 84 l-4.5 -3.5 M81 81.5 l-2.4 -4.4 M121.5 84 l4.5 -3.5 M119 81.5 l2.4 -4.4" stroke="'+OL+'" stroke-width="2.2" stroke-linecap="round"/>';
  }
  if(ex==='angry') s+='<path d="M77 80 l17 6 M123 80 l-17 6" stroke="'+OL+'" stroke-width="3.6" stroke-linecap="round"/>';
  else if(ex==='happy') s+='<path d="M78 78 q9 -6 18 -1 M104 77 q9 -5 18 1" stroke="'+OL+'" stroke-width="3" fill="none" stroke-linecap="round"/>';
  else s+='<path d="M78 80 q9 -4 18 0 M104 80 q9 -4 18 0" stroke="'+OL+'" stroke-width="3" fill="none" stroke-linecap="round"/>';
  if(glasses) s+='<g fill="rgba(255,255,255,.18)" stroke="#6b4a1e" stroke-width="2.4"><rect x="74" y="81" width="24" height="20" rx="8"/><rect x="102" y="81" width="24" height="20" rx="8"/><path d="M98 89 h4" fill="none"/></g>';
  return s;
}
var LIPS;
function mouth(ex,y){
  y=y||112;
  if(LIPS){ if(ex==='angry') return '<path d="M89 '+(y+4)+' q11 -9 22 0" stroke="'+LIPS+'" stroke-width="4" fill="none" stroke-linecap="round"/>';
    return '<path d="M88 '+(y-1)+' q6 -4 12 -1 q6 -3 12 1 q-6 '+(ex==='happy'?11:7)+' -12 '+(ex==='happy'?11:7)+' q-6 0 -12 -'+(ex==='happy'?11:7)+'z" fill="'+LIPS+'" stroke="#6a0f16" stroke-width="1.4"/>'+(ex==='happy'?'<path d="M92 '+(y+2)+' q8 3 16 0" stroke="#fff" stroke-width="2.4" fill="none"/>':'')+'<ellipse cx="96" cy="'+(y+1)+'" rx="3" ry="1.2" fill="#fff" opacity=".5"/>';}
  if(ex==='happy') return '<path d="M88 '+(y-2)+' q12 14 24 0 q-12 5 -24 0z" fill="#8c2f22" stroke="'+OL+'" stroke-width="2.2" stroke-linejoin="round"/><path d="M93 '+(y+3)+' q7 4 14 0" stroke="#ff8a7a" stroke-width="3" fill="none"/>';
  if(ex==='angry') return '<path d="M89 '+(y+4)+' q11 -9 22 0" stroke="'+OL+'" stroke-width="3.2" fill="none" stroke-linecap="round"/>';
  return '<path d="M91 '+y+' q9 6 18 0" stroke="'+OL+'" stroke-width="3" fill="none" stroke-linecap="round"/>';
}
function face(o,ex){
  var s='';
  // neck
  s+=P('M88 118 h24 v20 h-24z',o.skin)+'<path d="M88 118 h24 v10 q-12 6 -24 0z" fill="#5a2a10" opacity=".22"/>';
  // ears for uncovered heads
  if(o.ears) s+=P('M58 96 q-10 -2 -8 10 q2 9 11 6z',o.skin)+P('M142 96 q10 -2 8 10 q-2 9 -11 6z',o.skin);
  var FD=o.oval?'M100 50 C124 50 140 66 141 90 C142 112 128 134 112 142 Q100 146 88 142 C72 134 58 112 59 90 C60 66 76 50 100 50Z':'M100 52 C128 52 144 70 144 96 C144 122 126 136 100 136 C74 136 56 122 56 96 C56 70 72 52 100 52Z';
  s+=SK(FD,o.skin);
  s+='<path d="'+FD+'" fill="url(#'+(o.oval?'gFaceSoft':'gFace')+')"/>';
  s+=eyes(ex,o.glasses);
  s+='<ellipse cx="76" cy="108" rx="8" ry="5" fill="#ff7b6b" opacity="'+(ex==='angry'?'.55':'.32')+'"/><ellipse cx="124" cy="108" rx="8" ry="5" fill="#ff7b6b" opacity="'+(ex==='angry'?'.55':'.32')+'"/>';
  s+='<path d="M98 98 q4 8 -2 10" stroke="#a8643c" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/>'+gloss(99,101,2.2,1.4,.6)+gloss(84,72,10,5,.18);
  if(o.wrinkle) s+='<path d="M70 98 l5 2 M130 98 l-5 2 M84 122 q16 6 32 0" stroke="#a8643c" stroke-width="1.6" fill="none" opacity=".7"/>';
  if(o.beard&&o.groom) s+=P('M63 100 C64 126 82 141 100 141 C118 141 136 126 137 100 C132 118 120 132 100 132 C80 132 68 118 63 100Z',o.beard)+P('M93 124 q7 5 14 0 q-2 6 -7 6 q-5 0 -7 -6z',o.beard);
  else if(o.beard) s+=P('M62 104 C64 132 82 146 100 146 C118 146 136 132 138 104 C128 118 116 120 100 120 C84 120 72 118 62 104Z',o.beard);
  if(o.mus||o.beard) s+=P('M84 112 q16 -9 32 0 q-16 -2 -32 0z',o.beard||o.mus);
  s+=mouth(ex,o.groom?115:o.beard?114:(o.oval?119:112));
  if(ex==='angry') s+='<path d="M140 62 l6 -6 m-2 10 l8 -2 m-14 -10 l2 -8" stroke="#e8434f" stroke-width="3.4" stroke-linecap="round"/>';
  return s;
}
// ---------- headwear ----------
function scarf(c,trim,gold){
  var s='';
  s+=P('M50 100 C46 52 72 36 100 36 C128 36 154 52 150 100 C152 128 140 146 122 150 L78 150 C60 146 48 128 50 100Z',c);
  s+=shade('M50 100 C46 52 72 36 100 36 C128 36 154 52 150 100 C152 128 140 146 122 150 L78 150 C60 146 48 128 50 100Z');
  return s;
}
function scarfFront(c,trim,gold){
  var s='';
  s+=P('M58 92 C58 66 76 52 100 52 C124 52 142 66 142 92 C134 70 120 62 100 62 C80 62 66 70 58 92Z',c);
  if(trim) s+='<path d="M60 88 C64 66 80 56 100 56 C120 56 136 66 140 88" stroke="'+trim+'" stroke-width="3.2" fill="none" stroke-dasharray="'+(gold?'3 4':'0')+'"/>';
  if(gold) s+='<circle cx="58" cy="122" r="4.5" fill="#f3cf6b" stroke="'+OL+'" stroke-width="1.6"/><circle cx="142" cy="122" r="4.5" fill="#f3cf6b" stroke="'+OL+'" stroke-width="1.6"/>';
  return s;
}
function shanna(c){
  return P('M66 70 C66 46 82 38 100 38 C118 38 134 46 134 70 C122 64 78 64 66 70Z',c)+shade('M66 70 C66 46 82 38 100 38 C118 38 134 46 134 70 C122 64 78 64 66 70Z')+
         '<path d="M100 38 q10 -4 14 4" stroke="#1d1d1d" stroke-width="2.6" fill="none"/><path d="M114 42 q4 8 0 14" stroke="#1d1d1d" stroke-width="2" fill="none"/>';
}
function hair(c,style){
  if(style==='styled') return P('M58 96 C52 58 74 40 102 40 C128 40 148 56 142 96 C138 74 126 66 104 66 C82 66 66 74 58 96Z',c)+P('M70 60 C78 34 112 28 132 44 C120 40 104 42 92 52 C86 56 78 58 70 60Z',c)+'<path d="M84 50 C96 40 114 38 126 44" stroke="#fff" stroke-width="2.4" opacity=".25" fill="none" stroke-linecap="round"/>';
  if(style==='short') return P('M58 92 C54 60 74 46 100 46 C126 46 146 60 142 92 C136 72 124 64 100 66 C80 64 64 72 58 92Z',c)+shade('M58 92 C54 60 74 46 100 46 C126 46 146 60 142 92 C136 72 124 64 100 66 C80 64 64 72 58 92Z');
  // girl with two puffs
  return P('M44 70 a16 16 0 1 1 22 -16 z',c)+P('M156 70 a16 16 0 1 0 -22 -16 z',c)+
    P('M58 96 C54 60 74 48 100 48 C126 48 146 60 142 96 C138 76 124 66 100 68 C78 66 62 76 58 96Z',c)+
    '<circle cx="62" cy="62" r="5" fill="#ff6fa8" stroke="'+OL+'" stroke-width="1.6"/><circle cx="138" cy="62" r="5" fill="#ff6fa8" stroke="'+OL+'" stroke-width="1.6"/>';
}
// ---------- bodies ----------
function body(o){
  var s='';
  var d='M28 220 C30 172 52 150 84 144 L116 144 C148 150 170 172 172 220Z';
  s+=P(d,o.cloth)+shade(d);
  s+='<path d="M56 172 C50 190 48 206 48 220 M144 172 C150 190 152 206 152 220" stroke="'+Dk(o.cloth,.45)+'" stroke-width="2.4" fill="none" opacity=".55" stroke-linecap="round"/>';
  s+='<path d="M86 176 q6 14 2 30 M116 178 q-5 14 -1 30" stroke="'+Dk(o.cloth,.35)+'" stroke-width="2" fill="none" opacity=".35" stroke-linecap="round"/>';
  if(o.kid) s+=P('M82 146 Q100 160 118 146 Q100 168 82 146Z','#ffffff');
  if(o.vest){ // libyan farmla
    s+=P('M62 154 C70 148 80 146 88 146 L94 220 L60 220 C58 196 58 170 62 154Z',o.vest)+P('M138 154 C130 148 120 146 112 146 L106 220 L140 220 C142 196 142 170 138 154Z',o.vest);
    s+='<path d="M70 160 q8 20 4 52 M130 160 q-8 20 -4 52" stroke="#f3cf6b" stroke-width="2.6" fill="none" stroke-dasharray="4 3"/>';
  }
  if(o.jacket){ // libyan embroidered wedding jacket, open over white shirt
    var jl='M30 220 C32 176 50 154 80 146 L90 150 L94 220Z',jr='M170 220 C168 176 150 154 120 146 L110 150 L106 220Z';
    s+=P(jl,o.jacket)+shade(jl)+P(jr,o.jacket)+shade(jr);
    s+='<path d="M82 150 L91 220 M118 150 L109 220" stroke="'+o.jTrim+'" stroke-width="4" fill="none"/>';
    for(var ji=0;ji<4;ji++){var jy=164+ji*14;s+='<path d="M80 '+jy+' q-10 -2 -10 6 q0 7 8 5 q5 -2 2 -6 M120 '+jy+' q10 -2 10 6 q0 7 -8 5 q-5 -2 -2 -6" stroke="'+o.jTrim+'" stroke-width="2" fill="none" stroke-linecap="round"/>';}
    s+='<path d="M48 168 q10 -10 22 -6 q-6 8 -2 14 M152 168 q-10 -10 -22 -6 q6 8 2 14" stroke="'+o.jTrim+'" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
    s+='<path d="M100 150 v70" stroke="#d9d9d9" stroke-width="1.6"/><circle cx="100" cy="166" r="2" fill="#cfcfcf"/><circle cx="100" cy="184" r="2" fill="#cfcfcf"/><circle cx="100" cy="202" r="2" fill="#cfcfcf"/>';
  }
  if(o.radi){ // draped wrap over shoulder
    s+=P('M36 220 C40 186 58 162 86 150 C96 172 120 196 160 220Z',o.radi)+shade('M36 220 C40 186 58 162 86 150 C96 172 120 196 160 220Z');
    s+='<path d="M52 204 C70 182 92 168 104 176 M70 220 C86 200 108 190 130 206" stroke="'+(o.radiTrim||'#f3cf6b')+'" stroke-width="3" fill="none"/>';
  }
  if(o.apron){
    s+=P('M74 160 L126 160 L132 220 L68 220Z','#ffffff')+'<path d="M74 160 L126 160" stroke="#e8434f" stroke-width="5"/><path d="M80 194 h40" stroke="#e8434f" stroke-width="3"/>';
  }
  if(o.zip) s+='<path d="M100 146 v74" stroke="#fff" stroke-width="3"/><path d="M60 170 l18 4 M140 170 l-18 4" stroke="#fff" stroke-width="3" opacity=".8"/>';
  if(o.collar) s+=P('M86 144 L100 164 L114 144Z',o.collar);
  return s;
}
// ---------- characters ----------

function rosette(cx,cy,r0){ // gold filigree medallion
  var s='<g transform="translate('+cx+' '+cy+')">';
  s+=P('M0 '+(-r0)+' a'+r0+' '+r0+' 0 1 0 0.1 0z','#e8b53a');
  for(var i=0;i<12;i++){var a=i*Math.PI/6;s+='<ellipse cx="'+(Math.cos(a)*r0*.62).toFixed(1)+'" cy="'+(Math.sin(a)*r0*.62).toFixed(1)+'" rx="'+(r0*.26).toFixed(1)+'" ry="'+(r0*.15).toFixed(1)+'" transform="rotate('+(i*30)+' '+(Math.cos(a)*r0*.62).toFixed(1)+' '+(Math.sin(a)*r0*.62).toFixed(1)+')" fill="#ffd970" stroke="#a8741a" stroke-width="1"/>';}
  s+='<circle r="'+(r0*.34)+'" fill="#f7d16a" stroke="#a8741a" stroke-width="1.4"/><circle r="'+(r0*.14)+'" fill="#b8202e"/>'+gloss(-r0*.3,-r0*.4,r0*.25,r0*.12,.6)+'</g>';
  return s;
}
function pearls(x1,y1,x2,y2,n){var s='';for(var i=0;i<=n;i++){var t=i/n;s+='<circle cx="'+(x1+(x2-x1)*t).toFixed(1)+'" cy="'+(y1+(y2-y1)*t+Math.sin(t*Math.PI)*6).toFixed(1)+'" r="2.3" fill="#fbf6ea" stroke="#b9ab8c" stroke-width=".8"/>';}return s;}
function hand(x,y,flip){ // henna hand with gold cuff
  var f=flip?-1:1,s='<g transform="translate('+x+' '+y+') scale('+f+' 1)">';
  s+=P('M-14 -4 q-2 -14 6 -18 l4 -10 q3 -5 6 0 l0 8 l3 -10 q3 -5 6 0 l-1 12 l4 -8 q3 -4 5 1 l-3 14 q4 -6 7 -2 q2 3 -2 8 q-8 14 -20 16 q-12 0 -15 -11z','#e0a982');
  s+='<path d="M-3 -32 l1 -2 M5 -34 l1 -3 M13 -30 l1 -3 M20 -24 l1 -3" stroke="#6b1e12" stroke-width="6" stroke-linecap="round"/>';
  s+='<path d="M-12 -10 q12 -6 26 -8" stroke="#7a2614" stroke-width="3.2" fill="none" stroke-linecap="round"/>';
  s+=P('M-20 -2 L14 -6 L16 16 L-18 20Z','#e8b53a')+'<path d="M-17 4 L15 0 M-16 12 L15 8" stroke="#a8741a" stroke-width="1.4"/>'+'<circle cx="-2" cy="6" r="3" fill="#2fb3a0" stroke="#a8741a"/><circle cx="8" cy="5" r="2" fill="#2fb3a0"/>'+gloss(-8,0,6,2,.55);
  return s+'</g>';
}
function brideSVG(o,ex){return svg('0 -8 200 236',sh(100,226,80,9)+brideInner(o,ex));}
function brideInner(o,ex){var s='';
  // silk wrap behind head and shoulders (ردي حرير)
  var W='M100 22 C142 22 164 52 166 96 C176 140 190 180 196 228 L4 228 C10 180 24 140 34 96 C36 52 58 22 100 22Z';
  s+=P(W,'#efe6d2')+shade(W);
  for(var i=0;i<5;i++) s+='<path d="M'+(40+i*30)+' 60 C'+(36+i*30)+' 130 '+(24+i*34)+' 180 '+(14+i*42)+' 228" stroke="#d8c9a8" stroke-width="2" fill="none" opacity=".7"/>';
  s+='<path d="M50 120 C44 150 30 190 22 228 M150 120 C156 150 170 190 178 228" stroke="#e8b53a" stroke-width="5" fill="none" stroke-dasharray="6 3"/><path d="M58 70 C50 90 48 110 52 124 M142 70 C150 90 152 110 148 124" stroke="#d9dde3" stroke-width="4" fill="none" stroke-dasharray="3 3"/>';
  // dress body
  var d='M40 228 C42 178 60 156 86 148 L114 148 C140 156 158 178 160 228Z';
  s+=P(d,'#f6efe1')+shade(d);
  s+='<path d="M60 176 q-6 24 -10 52 M140 176 q6 24 10 52" stroke="#cfc0a0" stroke-width="5" stroke-dasharray="2 4" fill="none"/>';
  // pearl strands from temples down
  [[64,108],[136,108]].forEach(function(p,k){for(var j=0;j<4;j++){var x=p[0]+(k?-1:1)*j*4;s+=pearls(x,p[1],x+(k?-8:8),220-j*8,22);}});
  // collar + medallions (صدرة)
  s+=P('M78 146 Q100 160 122 146 L120 156 Q100 170 80 156Z','#d9dde3')+pearls(80,152,120,152,12);
  s+=rosette(100,182,22)+rosette(62,170,13)+rosette(138,170,13)+rosette(100,218,12);
  s+='<path d="M66 180 Q84 196 90 190 M134 180 Q116 196 110 190" stroke="#e8b53a" stroke-width="3" fill="none"/>';
  // head + face
  var HS='<g transform="translate(100 104) scale(1.2) translate(-100 -104)">';
  s+=HS+face(o,ex);
  // hair parted + gold headband with dangles
  s+=P('M60 92 C60 62 78 54 100 54 C122 54 140 62 140 92 C132 72 118 66 100 68 C82 66 68 72 60 92Z','#1e140e');
  s+='<path d="M100 56 v12" stroke="#3a2a1e" stroke-width="2"/>';
  s+='<path d="M58 70 Q100 46 142 70" stroke="#e8b53a" stroke-width="5" fill="none"/>';
  for(var q=0;q<9;q++){var x=64+q*9,y=66-Math.sin((q/8)*Math.PI)*14;s+='<line x1="'+x+'" y1="'+y+'" x2="'+x+'" y2="'+(y+7)+'" stroke="#c9962a" stroke-width="1.4"/><circle cx="'+x+'" cy="'+(y+9)+'" r="2.6" fill="#f7d16a" stroke="#a8741a" stroke-width=".8"/>';}
  s+=rosette(58,96,9)+rosette(142,96,9);
  s+='</g>';
  // henna hands with gold cuffs, resting in front
  s+='<g transform="translate(40 214) rotate(-18) scale(.72)">'+hand(0,0,0)+'</g><g transform="translate(160 214) rotate(18) scale(.72)">'+hand(0,0,1)+'</g>';
  return s;
}
function brideFull(o,ex,pose){var sw=pose==='walkA'?1:pose==='walkB'?-1:0,tilt=sw*5,s=sh(100,404,70,9);
  // gold slippers peeking
  [[84-sw*12,398],[116+sw*12,398]].forEach(function(f){s+=P('M'+(f[0]-15)+' '+f[1]+' Q'+(f[0]-15)+' '+(f[1]-12)+' '+f[0]+' '+(f[1]-12)+' Q'+(f[0]+16)+' '+(f[1]-11)+' '+(f[0]+16)+' '+f[1]+'Z','#e8b53a');});
  // long silk wrap to the floor
  var Wr='M10 220 C8 290 6 340 '+(8+tilt)+' 392 Q100 404 '+(192+tilt)+' 392 C194 340 192 290 190 220Z';
  s+=P(Wr,'#efe6d2')+shade(Wr);
  for(var i=0;i<6;i++)s+='<path d="M'+(24+i*30)+' 226 C'+(22+i*30)+' 300 '+(18+i*32+tilt)+' 350 '+(16+i*34+tilt)+' 394" stroke="#d8c9a8" stroke-width="2" fill="none" opacity=".7"/>';
  s+='<path d="M20 232 C18 300 16 350 '+(16+tilt)+' 392 M180 232 C182 300 184 350 '+(184+tilt)+' 392" stroke="#e8b53a" stroke-width="5" fill="none" stroke-dasharray="6 3"/>';
  // dress front panel with gold embroidery
  var Dp='M58 222 L'+(48+tilt)+' 394 Q100 402 '+(152+tilt)+' 394 L142 222Z';
  s+=P(Dp,'#f6efe1')+shade(Dp);
  s+='<path d="M'+(52+tilt)+' 386 Q100 396 '+(148+tilt)+' 386" stroke="#e8b53a" stroke-width="7" fill="none"/>';
  for(var y=250;y<380;y+=34){s+=rosette(100+tilt*(y-220)/180,y,9);}
  s+='<path d="M70 236 L'+(62+tilt)+' 380 M130 236 L'+(138+tilt)+' 380" stroke="#e8b53a" stroke-width="3" fill="none" stroke-dasharray="3 4"/>';
  s+=brideInner(o,ex);
  // gold belt (حزام)
  s+='<path d="M44 222 Q100 236 156 222 L156 238 Q100 252 44 238Z" fill="#e8b53a" stroke="#a8741a" stroke-width="2"/>'+rosette(100,238,10);
  return svg('0 -8 200 420',s);
}
var CH={
 cook:   {name:'الطباخة',skin:'#f2c29a',cloth:'#e8434f',apron:1,scarf:'#0d7c84',trim:'#ffcf4a',fem:1,eye:'#5a3a1a'},
 hajja:  {name:'الحاجة',skin:'#e7b48d',cloth:'#b8a07a',radi:'#f4efe4',radiTrim:'#d4a640',scarf:'#f4efe4',trim:'#d4a640',glasses:1,wrinkle:1,fem:1,eye:'#6b4a2a'},
 salem:  {name:'عمي سالم',skin:'#d9a27a',cloth:'#f4efe4',vest:'#24395e',shanna:'#b3202a',beard:'#e9e6df',ears:1,wrinkle:1,eye:'#4a3020'},
 salma:  {name:'سلمى',skin:'#f3c7a3',cloth:'#7b5bd6',scarf:'#ff8fb1',trim:'#fff',fem:1,eye:'#3a6a4a'},
 ali:    {name:'علي',skin:'#d6a07a',cloth:'#1f8a5b',zip:1,hair:'#2b1b10',hairStyle:'short',ears:1,mus:null,eye:'#4a2a14'},
 maryam: {name:'مريم',skin:'#f0c09a',cloth:'#ffb02e',hair:'#3a2312',hairStyle:'puffs',ears:1,kid:1,fem:1,eye:'#6b3a1a'},
 khala:  {name:'خالتي فاطمة',skin:'#e3ae86',cloth:'#2f6fb0',scarf:'#3fae62',trim:'#ffe08a',fem:1,eye:'#5a3a1a'},
 hamat:  {name:'الحماة',skin:'#e2ab83',cloth:'#5a1830',radi:'#8a1f3d',radiTrim:'#f3cf6b',scarf:'#8a1f3d',trim:'#f3cf6b',gold:1,vip:1,fem:1,eye:'#3a2414'},
 bride:  {name:'العروسة',skin:'#f6d6bd',oval:1,bride:1,fem:1,eye:'#3a2414',lips:'#b3122b'},
 groom:  {name:'العريس',skin:'#ecc3a0',cloth:'#ffffff',jacket:'#f1e4c3',jTrim:'#c99a3c',hair:'#1e130b',hairStyle:'styled',beard:'#24160c',pants:'#ecdfbf',shoe:'#2a1a10',groom:1,ears:1,eye:'#3a2414'},
 khal:   {name:'خال العريس',skin:'#cf9670',cloth:'#f4efe4',vest:'#111d33',shanna:'#8e1520',mus:'#2b1b10',ears:1,vip:1,eye:'#3a2414'}
};
function charSVG(k,ex){
  var o=CH[k]; ex=ex||'normal'; EYE=o.eye; FEM=o.fem; LIPS=o.lips;
  if(o.bride) return brideSVG(o,ex);
  return svg('0 -8 200 236',sh(100,222,74,9)+charInner(o,ex));
}
function charInner(o,ex){var s='';
  s+=body(o);
  var HS='<g transform="translate(100 104) scale(1.2) translate(-100 -104)">';
  if(o.scarf) s+=HS+scarf(o.scarf)+'</g>';
  s+='<ellipse cx="100" cy="156" rx="44" ry="11" fill="#2a1205" opacity=".2"/>';
  s+=HS+face(o,ex);
  if(o.scarf) s+=scarfFront(o.scarf,o.trim,o.gold);
  if(o.shanna) s+=shanna(o.shanna);
  if(o.hair) s+=hair(o.hair,o.hairStyle);
  s+='</g>';
  if(o.vip) s+='<g transform="translate(150 40)">'+P('M-18 8 L-14 -12 L-6 -2 L0 -16 L6 -2 L14 -12 L18 8Z','#ffcf4a')+'<circle cx="0" cy="2" r="3" fill="#e8434f"/></g>';
  s+='<path d="M150 178 C162 190 168 204 170 220" stroke="#fff" stroke-width="3" fill="none" opacity=".35" stroke-linecap="round"/>';
  return s;
}
// ---------- full-body characters (stand / walkA / walkB) ----------
function charFull(k,ex,pose){
  var o=CH[k];ex=ex||'normal';pose=pose||'stand';EYE=o.eye;FEM=o.fem;LIPS=o.lips;
  if(o.bride)return brideFull(o,ex,pose);
  var sw=pose==='walkA'?1:pose==='walkB'?-1:0,s=sh(100,404,62,9);
  var pants=!!o.zip,kid=!!o.kid,robe=o.radi||o.cloth,arm=o.jacket||o.radi||o.cloth;
  var hemY=kid?300:pants?238:o.groom?322:382;
  var fL=[82-sw*14,398-(sw<0?7:0)],fR=[118+sw*14,398-(sw>0?7:0)];
  function shoe(x,y,c){return P('M'+(x-17)+' '+y+' Q'+(x-18)+' '+(y-15)+' '+x+' '+(y-15)+' Q'+(x+20)+' '+(y-13)+' '+(x+19)+' '+y+' Z',c)+gloss(x-5,y-10,6,2,.4);}
  var shoeC=o.shoe?o.shoe:o.fem?(o.gold||o.radi?'#d9a63a':'#8a2f3d'):(pants?'#f4f4f4':'#5a3a22');
  if(pants||kid||o.groom){var legC=o.groom?o.pants:pants?'#2b3a55':o.skin;
    s+=P('M'+(fL[0]-9)+' '+(fL[1]-10)+' L84 '+(hemY-6)+' L100 '+(hemY-6)+' L'+(fL[0]+9)+' '+(fL[1]-10)+'Z',legC);
    s+=P('M'+(fR[0]+9)+' '+(fR[1]-10)+' L116 '+(hemY-6)+' L100 '+(hemY-6)+' L'+(fR[0]-9)+' '+(fR[1]-10)+'Z',legC);
    if(o.groom)s+='<path d="M'+(fL[0]-2)+' '+(fL[1]-14)+' Q86 '+(hemY+20)+' 90 '+(hemY-4)+' M'+(fR[0]+2)+' '+(fR[1]-14)+' Q114 '+(hemY+20)+' 110 '+(hemY-4)+'" stroke="'+Dk(o.pants,.25)+'" stroke-width="2" fill="none" opacity=".6"/>';}
  var tilt=sw*5;
  if(!pants){var d='M42 206 L'+(kid?30:28+tilt)+' '+hemY+' Q100 '+(hemY+12)+' '+(kid?170:172+tilt)+' '+hemY+' L158 206Z';
    s+=P(d,robe)+shade(d);
    s+='<path d="M'+(kid?32:30+tilt)+' '+(hemY-9)+' Q100 '+(hemY+3)+' '+(kid?168:170+tilt)+' '+(hemY-9)+'" stroke="'+(o.radiTrim||o.trim||L(robe,.55))+'" stroke-width="5" fill="none"/>';
    s+='<path d="M76 236 q-4 60 -8 '+(hemY-252)+' M124 236 q4 60 8 '+(hemY-252)+'" stroke="'+Dk(robe,.35)+'" stroke-width="2.2" fill="none" opacity=".4"/>';
    if(o.apron)s+=P('M72 210 L128 210 L134 318 Q100 328 66 318Z','#ffffff')+'<path d="M68 310 Q100 320 132 310" stroke="#e8434f" stroke-width="4" fill="none"/>';
  }else{s+=P('M36 206 L34 242 Q100 254 166 242 L164 206Z',o.cloth)+'<path d="M36 238 Q100 250 164 238" stroke="#fff" stroke-width="3" opacity=".7" fill="none"/>';}
  s+=shoe(fL[0],fL[1],shoeC)+shoe(fR[0],fR[1],shoeC);
  function armSv(side){var x=side<0?40:160,rot=sw*side*10,w=side;
    var d='M'+(x-w*6)+' 164 C'+(x+w*14)+' 180 '+(x+w*16)+' 236 '+(x+w*12)+' 280 L'+(x-w*8)+' 282 C'+(x-w*6)+' 240 '+(x-w*12)+' 200 '+(x-w*18)+' 182Z';
    return '<g transform="rotate('+rot+' '+x+' 170)">'+P(d,arm)+shade(d)+(o.jTrim?'<path d="M'+(x+w*13)+' 268 L'+(x-w*7)+' 270 M'+(x+w*13)+' 260 q-'+(w*10)+' -6 -'+(w*20)+' 2" stroke="'+o.jTrim+'" stroke-width="3" fill="none"/>':'')+'<circle cx="'+(x+w*2)+'" cy="292" r="13" fill="'+o.skin+'" stroke="'+Dk(o.skin,.5)+'" stroke-width="2"/>'+gloss(x+w*2-4,287,4,2,.4)+'</g>';}
  if(o.jacket){s+=charInner(o,ex);
    var JL='M31 272 Q60 280 92 274 L91 151 L81 147 C52 155 33 177 30 222 Z',JR='M169 272 Q140 280 108 274 L109 151 L119 147 C148 155 167 177 170 222 Z';
    s+='<path d="M95 208 h10 v20 h-10z" fill="#ffffff"/>'+P(JL,o.jacket)+shade(JL)+P(JR,o.jacket)+shade(JR);
    s+='<path d="M83 152 L88 270 M117 152 L112 270 M35 266 Q60 273 88 268 M165 266 Q140 273 112 268" stroke="'+o.jTrim+'" stroke-width="3.4" fill="none"/>';
    for(var ji=0;ji<4;ji++){var jy=166+ji*14;s+='<path d="M80 '+jy+' q-10 -2 -10 6 q0 7 8 5 q5 -2 2 -6 M120 '+jy+' q10 -2 10 6 q0 7 -8 5 q-5 -2 -2 -6" stroke="'+o.jTrim+'" stroke-width="2" fill="none" stroke-linecap="round"/>';}
    s+='<path d="M48 172 q10 -10 22 -6 q-6 8 -2 14 M152 172 q-10 -10 -22 -6 q6 8 2 14 M52 244 q8 -10 18 -4 q8 6 0 12 q-6 4 -8 -2 M148 244 q-8 -10 -18 -4 q-8 6 0 12 q6 4 8 -2" stroke="'+o.jTrim+'" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
    s+=armSv(-1)+armSv(1);}
  else{s+=armSv(-1)+armSv(1);
  s+=charInner(o,ex);}
  // waist sash hides the seam
  var sash=o.groom?'#b3121f':o.trim||o.radiTrim||(o.vest?'#b3202a':Dk(o.cloth,.25));
  if(o.jacket){}
  else if(!pants)s+='<path d="M40 216 Q100 228 160 216 L160 230 Q100 242 40 230Z" fill="'+sash+'" stroke="'+Dk(sash,.5)+'" stroke-width="2"/><path d="M42 221 Q100 233 158 221" stroke="#fff" stroke-width="2" opacity=".35" fill="none"/>';
  return svg('0 -8 200 420',s);
}

// ---------- tools ----------
function pot(){ // aluminium pot
  var s=sh(80,112,62,9);
  s+=P('M20 46 h-10 q-6 0 -6 6 v4 q0 6 6 6 h10z','url(#gSteel)')+P('M140 46 h10 q6 0 6 6 v4 q0 6 -6 6 h-10z','url(#gSteel)');
  s+=P('M22 40 L138 40 L132 104 Q80 116 28 104Z','url(#gSteel)');
  s+=P('M18 40 Q80 26 142 40 Q80 54 18 40Z','#8e99a6');
  s+='<path d="M24 41 Q80 50 136 41" stroke="#5f6b78" stroke-width="2" fill="none"/>'+'<path d="M40 52 Q38 80 44 98" stroke="#fff" stroke-width="6" opacity=".55" fill="none" stroke-linecap="round"/><path d="M122 54 Q124 80 118 98" stroke="#5f6b78" stroke-width="5" opacity=".3" fill="none" stroke-linecap="round"/>';
  return svg('0 0 160 122',s);
}
function kaskas(){ // couscoussier set: steamer on matching pot
  var s=sh(80,150,64,9);
  // pot below
  s+=P('M20 84 h-10 q-6 0 -6 6 v4 q0 6 6 6 h10z','url(#gSteel)')+P('M140 84 h10 q6 0 6 6 v4 q0 6 -6 6 h-10z','url(#gSteel)');
  s+=P('M22 78 L138 78 L132 140 Q80 152 28 140Z','url(#gSteel)');
  // steamer (same steel) sitting on rim
  s+=P('M30 30 L130 30 L124 80 Q80 88 36 80Z','url(#gSteel)');
  for(var i=0;i<6;i++) s+='<circle cx="'+(46+i*14)+'" cy="74" r="2.4" fill="#5f6b78"/>';
  s+='<path d="M44 40 Q42 60 46 76 M38 92 Q36 116 42 134" stroke="#fff" stroke-width="6" opacity=".55" fill="none" stroke-linecap="round"/>';
  s+=P('M26 30 Q80 18 134 30 Q80 42 26 30Z','#8e99a6');
  s+='<ellipse cx="80" cy="30" rx="46" ry="7" fill="#e7c27a"/>';
  s+='<path d="M60 22 q6 -12 0 -22 M80 18 q6 -12 0 -22 M100 22 q6 -12 0 -22" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"/>';
  return svg('0 -6 160 166',s);
}
function teapot(){ // libyan teapot (enamel red)
  var s=sh(80,124,48,8);
  s+=P('M118 70 C140 62 150 40 154 24 L160 26 C156 48 146 76 122 88Z','#c8342f');
  s+='<path d="M44 58 C18 56 16 94 42 98" stroke="'+OL+'" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M44 58 C18 56 16 94 42 98" stroke="#b02a26" stroke-width="6" fill="none" stroke-linecap="round"/>';
  s+=P('M44 56 C44 40 60 34 80 34 C100 34 116 40 116 56 L124 108 Q80 122 36 108Z','#d63c36')+shade('M44 56 C44 40 60 34 80 34 C100 34 116 40 116 56 L124 108 Q80 122 36 108Z');
  s+='<path d="M46 74 Q80 84 114 74" stroke="#ffcf4a" stroke-width="4" fill="none"/>'+gloss(60,62,7,14,.45)+gloss(62,90,4,7,.3);
  s+=P('M58 36 Q80 18 102 36Z','#b02a26')+'<circle cx="80" cy="20" r="6" fill="#ffcf4a" stroke="'+OL+'" stroke-width="2"/>';
  return svg('0 0 170 134',s);
}
function pan(){ // frying pan with oil
  var s=sh(70,86,64,8);
  s+=P('M120 50 L176 40 Q182 40 182 46 Q182 52 176 52 L122 62Z','#4a2c16');
  s+=P('M8 46 Q8 82 70 84 Q132 82 132 46Z','#3a3f46');
  s+=P('M6 44 Q70 28 134 44 Q70 60 6 44Z','#2b2f35');
  s+='<ellipse cx="70" cy="45" rx="54" ry="9" fill="#e8b93c" opacity=".85"/>'+gloss(50,43,18,3,.6)+'<path d="M20 60 Q70 76 120 60" stroke="#6b7480" stroke-width="3" opacity=".5" fill="none"/>';
  return svg('0 0 190 96',s);
}
function counter(slots){ // serving counter
  slots=slots||2; var w=80*slots+60;
  var s=sh(w/2,74,w/2,8);
  s+=P('M6 26 L'+(w-6)+' 26 L'+(w-12)+' 70 L12 70Z','url(#gWood)');
  s+=P('M0 14 L'+w+' 14 L'+w+' 28 L0 28Z','#d39a5c')+shade('M0 14 L'+w+' 14 L'+w+' 28 L0 28Z');
  for(var i=0;i<slots;i++) s+='<ellipse cx="'+(70+i*80)+'" cy="18" rx="30" ry="6" fill="#000" opacity=".12"/>';
  return svg('0 0 '+w+' 80',s);
}
function machine(kind,cups){ // drinks machine on the side: kind 'water'|'tea', cups 1..3
  cups=cups||1;var c=kind==='tea'?'#c8342f':'#2f7fc4',w=150;
  var s=sh(75,176,66,8);
  s+=P('M14 30 Q14 14 30 14 L120 14 Q136 14 136 30 L136 170 L14 170Z',c)+shade('M14 30 Q14 14 30 14 L120 14 Q136 14 136 30 L136 170 L14 170Z');
  s+=P('M26 30 L124 30 L124 70 L26 70Z','#1d2b36')+(kind==='tea'?'<path d="M64 38 L86 38 L84 62 L66 62Z" fill="#8a3a12" stroke="#f4e2bd" stroke-width="2"/><path d="M65 38 L85 38 L84.5 44 L65.5 44Z" fill="#f4e2bd"/><path d="M70 34 q-3 -6 2 -10 M80 34 q-3 -6 2 -10" stroke="#ffcf4a" stroke-width="2" fill="none"/>':'<path d="M75 34 C82 44 86 50 86 55 a11 11 0 0 1 -22 0 C64 50 68 44 75 34Z" fill="#9fe3ff"/><ellipse cx="71" cy="54" rx="2.5" ry="4" fill="#fff" opacity=".8"/>');
  s+=P('M22 88 L128 88 L128 150 L22 150Z','#2a3640');
  var xs=cups===1?[75]:cups===2?[52,98]:[40,75,110];
  xs.forEach(function(x){s+='<rect x="'+(x-6)+'" y="88" width="12" height="12" rx="3" fill="#9aa7b4" stroke="'+OL+'" stroke-width="1.4"/>';
    if(kind==='tea') s+=P('M'+(x-11)+' 116 L'+(x+11)+' 116 L'+(x+9)+' 146 L'+(x-9)+' 146Z','rgba(210,235,245,.55)')+'<path d="M'+(x-9)+' 124 L'+(x+9)+' 124 L'+(x+8)+' 145 L'+(x-8)+' 145Z" fill="#8a3a12"/><path d="M'+(x-10)+' 117 L'+(x+10)+' 117 L'+(x+9)+' 124 L'+(x-9)+' 124Z" fill="#f4e2bd"/>';
    else s+=P('M'+(x-11)+' 116 L'+(x+11)+' 116 L'+(x+9)+' 146 L'+(x-9)+' 146Z','rgba(210,235,245,.55)')+'<path d="M'+(x-9)+' 124 L'+(x+9)+' 124 L'+(x+8)+' 145 L'+(x-8)+' 145Z" fill="#7cc8f0" opacity=".85"/>';});
  s+=P('M18 150 L132 150 L132 158 L18 158Z','#9aa7b4')+gloss(34,24,10,4,.4);
  return svg('0 0 150 186',s);
}
function trash(){
  var s=sh(50,108,36,6);
  s+=P('M22 30 L78 30 L72 104 L28 104Z','#5c6b7a')+shade('M22 30 L78 30 L72 104 L28 104Z');
  s+='<path d="M38 42 v52 M50 42 v52 M62 42 v52" stroke="#3e4a56" stroke-width="3"/>'+'<path d="M28 36 L32 98" stroke="#fff" stroke-width="5" opacity=".3" stroke-linecap="round"/>';
  s+=P('M14 18 L86 18 L86 30 L14 30Z','#4a5664')+P('M40 18 Q50 6 60 18Z','none');
  return svg('0 0 100 116',s);
}
// ---------- dishes ----------
function plateBase(){return sh(70,74,62,9)+P('M8 52 Q70 82 132 52 Q132 66 70 74 Q8 66 8 52Z','#cfd5db')+P('M8 52 Q70 24 132 52 Q70 80 8 52Z','url(#gPlate)')+'<ellipse cx="70" cy="52" rx="44" ry="15" fill="none" stroke="#dfe3e8" stroke-width="2"/>'+'<path d="M18 50 Q40 38 70 36" stroke="#fff" stroke-width="3" fill="none" opacity=".9"/>';}
var D={
 tea:function(){var s=sh(70,74,40,7)+P('M44 74 L96 74 L92 64 L48 64Z','#b8862f');
   s+=P('M50 16 L90 16 L86 66 L54 66Z','rgba(210,235,245,.55)');
   s+='<path d="M53 30 L87 30 L86 64 L54 64Z" fill="#8a3a12" opacity=".9"/><path d="M52 18 L88 18 L87 30 L53 30Z" fill="#f4e2bd"/>';
   s+='<path d="M56 22 v40" stroke="#fff" stroke-width="3" opacity=".6"/>';return s;},
 bazin:function(){var s=plateBase();s+=P('M18 52 Q70 76 122 52 Q70 30 18 52Z','#c4552a');
   s+=P('M48 50 Q50 22 70 20 Q90 22 92 50 Q70 60 48 50Z','#d9b36a')+shade('M48 50 Q50 22 70 20 Q90 22 92 50 Q70 60 48 50Z')+gloss(62,30,6,8,.4)+gloss(40,58,12,2.5,.35);
   s+='<ellipse cx="34" cy="56" rx="9" ry="6" fill="#fff" stroke="'+OL+'" stroke-width="1.6"/><circle cx="34" cy="56" r="3.4" fill="#ffb81c"/><ellipse cx="106" cy="56" rx="9" ry="6" fill="#fff" stroke="'+OL+'" stroke-width="1.6"/><circle cx="106" cy="56" r="3.4" fill="#ffb81c"/>';return s;},
 shorba:function(){var s=sh(70,78,58,8);
   s+=P('M6 58 Q70 90 134 58 Q134 68 70 80 Q6 68 6 58Z','#cfd5db')+P('M6 58 Q70 30 134 58 Q70 86 6 58Z','url(#gPlate)');
   s+=P('M30 40 Q34 70 70 72 Q106 70 110 40Z','#ffffff')+'<path d="M34 48 Q70 62 106 48" stroke="#e3e7ec" stroke-width="2" fill="none"/>';
   s+=P('M28 40 Q70 26 112 40 Q70 54 28 40Z','#f2f2f2')+'<ellipse cx="70" cy="40" rx="38" ry="10" fill="#c2421e"/>'+gloss(56,37,12,2.5,.35);
   s+='<path d="M56 38 l7 4 M74 35 l8 3 M84 42 l5 -5" stroke="#3fae62" stroke-width="3.4" stroke-linecap="round"/><circle cx="64" cy="43" r="2.6" fill="#f2d58a"/><circle cx="90" cy="38" r="2.6" fill="#f2d58a"/><path d="M98 34 a4 3 0 1 1 6 4" stroke="#e8e3d6" stroke-width="3" fill="none"/>';
   s+='<path d="M60 24 q-4 -10 2 -18 M80 24 q-4 -10 2 -18" stroke="#fff" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"/>';return s;},
 sfenj:function(){var s=plateBase();[0,1,2,3].forEach(function(k){var y=56-k*9;s+=P('M38 '+y+' a32 11 0 1 0 64 0 a32 11 0 1 0 -64 0z','#e3a54c')+'<path d="M40 '+(y+2)+' a30 9 0 0 0 60 0" stroke="#b86e24" stroke-width="2" fill="none" opacity=".6"/>';});
   s+='<ellipse cx="70" cy="29" rx="11" ry="4" fill="#fff8ea" stroke="#9a5a1e" stroke-width="1.6"/>'+gloss(56,26,8,2,.5);
   [[52,24],[84,22],[66,31],[90,30],[48,32]].forEach(function(p){s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="1.5" fill="#fff"/>';});
   s+='<path d="M60 10 q-8 6 0 12 M82 10 q-8 6 0 12" stroke="#ffcf4a" stroke-width="3" fill="none" opacity=".0"/>';return s;},
 maqroud:function(){var s=plateBase();[[40,50],[62,42],[84,50],[106,44],[72,58]].forEach(function(p){s+=P('M'+p[0]+' '+(p[1]-10)+' l14 10 l-14 10 l-14 -10z','#c9772b')+'<path d="M'+(p[0]-6)+' '+p[1]+' h12" stroke="#5a2e10" stroke-width="2"/>';});s+='<path d="M30 46 Q70 30 112 46" stroke="#ffcf4a" stroke-width="3" fill="none" opacity=".8"/>';return s;},
 bureek:function(){var s=plateBase();[[44,50],[70,42],[96,50]].forEach(function(p){s+=P('M'+(p[0]-18)+' '+(p[1]+8)+' L'+(p[0]+18)+' '+(p[1]+8)+' L'+p[0]+' '+(p[1]-16)+'Z','#e2a84e')+shade('M'+(p[0]-18)+' '+(p[1]+8)+' L'+(p[0]+18)+' '+(p[1]+8)+' L'+p[0]+' '+(p[1]-16)+'Z');});s+='<path d="M60 64 q10 -6 20 0" stroke="#3fae62" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="108" cy="62" r="5" fill="#ffd54a" stroke="'+OL+'" stroke-width="1.6"/>';return s;},
 couscous:function(){var s=sh(70,80,62,8);
   s+=P('M70 8 a62 34 0 1 0 0.1 0z','#cfd5db')+P('M70 4 a60 32 0 1 0 0.1 0z','url(#gPlate)');
   s+=P('M70 12 a48 24 0 1 0 0.1 0z','#e9c983');
   for(var k=0;k<40;k++){var a=k*2.4,rr=18+((k*7)%24);s+='<circle cx="'+(70+Math.cos(a)*rr*1.05).toFixed(1)+'" cy="'+(36+Math.sin(a)*rr*.48).toFixed(1)+'" r="1" fill="#c9a25a"/>';}
   s+=P('M70 24 a26 12 0 1 0 0.1 0z','#b8321c')+gloss(60,31,9,2,.35);
   [[56,36,'#7a3418'],[82,34,'#8a3a1c'],[70,42,'#7a3418']].forEach(function(p){s+=P('M'+(p[0]-11)+' '+p[1]+' q2 -9 11 -9 q11 0 11 9 q-2 8 -11 8 q-10 0 -11 -8z',p[2])+gloss(p[0]-3,p[1]-4,4,1.6,.35);});
   [[48,30],[92,30],[64,28],[76,44],[88,42],[52,42],[100,38],[40,38]].forEach(function(p){s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3.4" fill="#f2d58a" stroke="#9a6a1e" stroke-width="1.2"/>';});
   s+='<path d="M34 50 q10 -4 16 2 M92 52 q10 -6 16 0" stroke="#e8a5c8" stroke-width="3" fill="none" stroke-linecap="round"/>';return s;},
 mubattan:function(){var s=plateBase();[[40,58,-14],[62,48,-10],[86,44,-6],[106,52,-2]].forEach(function(p){s+='<g transform="rotate('+p[2]+' '+p[0]+' '+p[1]+')">'+P('M'+(p[0]-30)+' '+p[1]+' q0 -9 10 -10 l40 0 q10 1 10 10 q0 9 -10 10 l-40 0 q-10 -1 -10 -10z','#d8933a')+'<path d="M'+(p[0]-22)+' '+p[1]+' h44" stroke="#7a3d1e" stroke-width="5" stroke-linecap="round"/><path d="M'+(p[0]-22)+' '+(p[1]-6)+' h30" stroke="#fff" stroke-width="2" opacity=".55" stroke-linecap="round"/></g>';});
   s+='<path d="M108 68 a8 8 0 0 1 14 -4" stroke="#ffe600" stroke-width="5" fill="none"/><path d="M18 64 l8 -4" stroke="#3fae62" stroke-width="4" stroke-linecap="round"/>';return s;},
 water:function(){var s=sh(70,74,30,6)+P('M50 14 L90 14 L86 70 L54 70Z','rgba(210,235,245,.6)')+'<path d="M52 30 L88 30 L86 69 L54 69Z" fill="#7cc8f0" opacity=".8"/>'+gloss(58,40,3,14,.6);return s;}
};
var DN={water:'مية',tea:'شاهي',bazin:'بازين',shorba:'شوربة',sfenj:'سفنز',maqroud:'مقروض',bureek:'بوريك',couscous:'كسكسي',mubattan:'مبطن'};
function dishSVG(k){return svg('0 0 140 86',D[k]());}
function coin(){return svg('0 0 60 60',sh(30,54,22,4)+P('M30 6 a24 24 0 1 0 0.01 0z','#ffcf4a')+'<circle cx="30" cy="30" r="17" fill="none" stroke="#d99a1a" stroke-width="3"/><path d="M22 20 l4 3 M38 20 l-4 3" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/><text x="30" y="38" text-anchor="middle" font-family="Cairo,Tajawal,sans-serif" font-weight="800" font-size="20" fill="#a86b0c">د</text>');}
function star(on){return svg('0 0 60 60',P('M30 4 L37 22 L56 22 L41 34 L47 54 L30 42 L13 54 L19 34 L4 22 L23 22Z',on?'#ffcf4a':'#d9d2c3'));}
function room(){ // feast room background 720x1280 portrait
  var s='<rect width="720" height="1280" fill="#f6dcb0"/>';
  s+='<rect width="720" height="1280" fill="url(#gShade)" opacity=".5"/>';
  // zellij band
  s+='<rect y="610" width="720" height="70" fill="#1f8a8f"/>';
  for(var i=0;i<18;i++){var x=i*40+20;s+='<path d="M'+x+' 622 l14 23 l-14 23 l-14 -23z" fill="#ffcf4a"/><circle cx="'+x+'" cy="645" r="5" fill="#e8434f"/>';}
  s+='<rect y="604" width="720" height="8" fill="#14595d"/><rect y="680" width="720" height="8" fill="#14595d"/>';
  // arched window with shutters
  s+='<g transform="translate(360 300)">';
  s+=P('M-150 230 L-150 -60 Q-150 -200 0 -200 Q150 -200 150 -60 L150 230Z','#8b5a2b');
  s+='<path d="M-128 210 L-128 -56 Q-128 -178 0 -178 Q128 -178 128 -56 L128 210Z" fill="#9fd9ec"/>';
  s+='<path d="M-128 120 Q-60 70 0 110 Q70 150 128 90 L128 210 L-128 210Z" fill="#cfe9c9"/><circle cx="70" cy="-90" r="34" fill="#fff3b0"/>';
  s+='<path d="M0 -178 V210 M-128 30 H128" stroke="#8b5a2b" stroke-width="10"/>';
  s+=P('M-230 -40 L-158 -60 L-158 230 L-230 230Z','#2f9a6a')+P('M230 -40 L158 -60 L158 230 L230 230Z','#2f9a6a');
  for(var j=0;j<8;j++){s+='<path d="M-222 '+(-20+j*30)+' L-166 '+(-30+j*30)+' M222 '+(-20+j*30)+' L166 '+(-30+j*30)+'" stroke="#1d6e4a" stroke-width="4"/>';}
  s+='</g>';
  // lantern
  s+='<path d="M600 0 v120" stroke="#6b4a1e" stroke-width="4"/><g transform="translate(600 170)">'+P('M-30 -40 L30 -40 L40 20 L0 60 L-40 20Z','url(#gBrass)')+'<path d="M-20 -30 L20 -30 L26 16 L0 44 L-26 16Z" fill="#ffe9a8" opacity=".85"/></g>';
  s+='<circle cx="600" cy="180" r="120" fill="#ffd970" opacity=".12"/>';
  // floor + rug
  s+='<rect y="688" width="720" height="592" fill="#c9925a"/>';
  s+='<path d="M210 300 L510 300 L700 1000 L20 1000Z" fill="#fff6d0" opacity=".16"/>';
  s+=P('M60 760 L660 760 L700 1240 L20 1240Z','#a52a3a');
  s+='<path d="M90 790 L630 790 L664 1210 L56 1210Z" fill="none" stroke="#ffcf4a" stroke-width="8" stroke-dasharray="20 12"/>';
  s+='<rect y="688" width="720" height="40" fill="#2a1205" opacity=".18"/>';
  s+='<radialGradient id="gVig" cx=".5" cy=".45" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#2a1205" stop-opacity=".35"/></radialGradient><rect width="720" height="1280" fill="url(#gVig)"/>';
  return svg('0 0 720 1280',s);
}
G.ART={charFull:charFull,machine:machine,CH:CH,DN:DN,charSVG:charSVG,dishSVG:dishSVG,pot:pot,kaskas:kaskas,teapot:teapot,pan:pan,counter:counter,trash:trash,coin:coin,star:star,room:room,svg:svg,P:P};
})(typeof window!=='undefined'?window:global);
// ---------- ingredient icons (realistic) ----------
(function(G){
var A=G.ART,P=A.P;
function gl(cx,cy,rx,ry,o,rot){return '<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="#fff" opacity="'+(o||.5)+'"'+(rot?' transform="rotate('+rot+' '+cx+' '+cy+')"':'')+'/>';}
function shd(){return '<ellipse cx="60" cy="104" rx="40" ry="6" fill="url(#gSoft)"/>';}
function lbl(x,y,t,c,fs){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="Cairo,Tajawal,sans-serif" font-weight="800" font-size="'+(fs||13)+'" fill="'+(c||'#5a3a24')+'">'+t+'</text>';}
function sack(c,t){return shd()+P('M30 30 Q24 64 28 96 Q60 104 92 96 Q96 64 90 30Z','#e9dcc0')+P('M30 30 Q40 20 46 26 Q52 16 60 24 Q68 16 74 26 Q82 20 90 30 Q60 40 30 30Z','#f6f0e2')+'<ellipse cx="60" cy="30" rx="26" ry="6" fill="'+c+'"/>'+'<path d="M36 26 q24 10 48 0" stroke="#b49a6a" stroke-width="3" fill="none"/>'+'<rect x="40" y="54" width="40" height="26" rx="6" fill="#fff" stroke="#b49a6a" stroke-width="1.5"/>'+lbl(60,72,t,'#7a5226',12)+gl(40,60,4,14,.35);}
function bowl(fill){return shd()+P('M14 54 Q18 98 60 100 Q102 98 106 54Z','#ffffff')+'<path d="M20 70 Q60 84 100 70" stroke="#2f6fb0" stroke-width="4" fill="none"/>'+P('M12 54 Q60 40 108 54 Q60 68 12 54Z','#eef0f2')+fill+gl(28,78,4,10,.5);}
var ING={
 shaeer:{n:'دقيق شعير',d:function(){return sack('#c9a96a','شعير');}},
 daqiq:{n:'دقيق أبيض',d:function(){return sack('#fbf8f2','دقيق');}},
 ma:{n:'ماء',d:function(){return shd()+P('M48 14 h24 v10 h-24z','#2f7fc4')+P('M44 26 Q40 30 40 40 L40 92 Q40 100 48 100 L72 100 Q80 100 80 92 L80 40 Q80 30 76 26Z','rgba(190,230,250,.75)')+'<path d="M42 52 L78 52 L78 92 Q78 98 72 98 L48 98 Q42 98 42 92Z" fill="#7cc8f0" opacity=".75"/><rect x="42" y="60" width="36" height="16" fill="#2f7fc4" opacity=".85"/>'+lbl(60,73,'مية','#fff',11)+gl(50,44,3,12,.8);}},
 milh:{n:'ملح',d:function(){var s=shd()+P('M38 40 Q36 96 42 98 L78 98 Q84 96 82 40Z','rgba(235,240,245,.9)')+'<path d="M40 60 L80 60 L80 96 L40 96Z" fill="#fff"/>'+P('M38 40 Q38 22 60 22 Q82 22 82 40Z','url(#gSteel)');[[52,30],[60,28],[68,30],[56,35],[64,35]].forEach(function(p){s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="1.8" fill="#4d5866"/>';});return s+gl(46,70,3,14,.6);}},
 tamatim:{n:'طماطم',d:function(){return shd()+P('M60 32 C88 30 100 50 98 68 C96 92 78 100 60 100 C42 100 24 92 22 68 C20 50 32 30 60 32Z','#e23b2e')+'<path d="M44 40 Q60 52 76 40" stroke="#b02218" stroke-width="2" fill="none" opacity=".5"/>'+P('M60 36 L52 24 L60 30 L64 20 L66 31 L76 26 L68 36 L78 40 L64 40 L60 46 L56 40 L42 40Z','#3fae62')+'<path d="M60 30 q2 -10 8 -12" stroke="#2b7a3e" stroke-width="3.5" fill="none" stroke-linecap="round"/>'+gl(40,56,8,13,.5,-25);}},
 lahm:{n:'لحم',d:function(){return shd()+P('M18 66 Q16 40 44 34 Q78 26 98 44 Q108 58 98 78 Q86 98 54 96 Q24 94 18 66Z','#b8383e')+'<path d="M28 58 Q40 50 50 58 Q60 66 72 56 Q82 48 92 56 M30 76 Q44 70 56 78 Q70 86 86 76" stroke="#f3d6d0" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>'+P('M88 46 Q100 44 104 56 Q106 66 96 68 Q90 60 88 46Z','#f6eee0')+gl(40,50,10,5,.35,-15);}},
 basal:{n:'بصل',d:function(){return shd()+P('M60 18 Q66 30 76 40 Q96 56 92 78 Q88 100 60 100 Q32 100 28 78 Q24 56 44 40 Q54 30 60 18Z','#d6a35a')+'<path d="M60 22 Q56 60 52 98 M60 22 Q66 60 70 98 M60 22 Q44 56 38 94 M60 22 Q78 56 82 94" stroke="#a8743a" stroke-width="1.8" fill="none" opacity=".7"/>'+'<path d="M56 100 l-4 6 M60 100 l0 7 M64 100 l4 6" stroke="#8a6a3a" stroke-width="1.6"/>'+P('M57 18 Q60 6 63 18Z','#c99a52')+gl(44,66,6,14,.35,-10);}},
 shaeriya:{n:'حبوب شربة',d:function(){var f='<ellipse cx="60" cy="54" rx="44" ry="10" fill="#f2d58a"/>';for(var i=0;i<22;i++)f+='<ellipse cx="'+(26+(i*13)%70)+'" cy="'+(48+(i*5)%10)+'" rx="3.6" ry="1.6" transform="rotate('+(i*37%180)+' '+(26+(i*13)%70)+' '+(48+(i*5)%10)+')" fill="#e6b84a" stroke="#b8862a" stroke-width=".6"/>';return bowl(f);}},
 hummus:{n:'حمص',d:function(){var f='<ellipse cx="60" cy="54" rx="44" ry="10" fill="#e9cf8a"/>';for(var i=0;i<14;i++)f+='<circle cx="'+(28+(i*17)%64)+'" cy="'+(48+(i*7)%11)+'" r="4.6" fill="#f0d590" stroke="#b8902a" stroke-width="1"/>';return bowl(f);}},
 rozz:{n:'رز',d:function(){var f='<ellipse cx="60" cy="54" rx="44" ry="10" fill="#fbf8f0"/>';for(var i=0;i<24;i++)f+='<ellipse cx="'+(24+(i*11)%72)+'" cy="'+(48+(i*5)%10)+'" rx="2.8" ry="1.1" transform="rotate('+(i*29%180)+' '+(24+(i*11)%72)+' '+(48+(i*5)%10)+')" fill="#fff" stroke="#c9c2b0" stroke-width=".6"/>';return bowl(f);}},
 kammun:{n:'كمون',d:function(){return bowl('<ellipse cx="60" cy="54" rx="44" ry="10" fill="#9a6a32"/><path d="M34 54 Q60 34 86 54Z" fill="#a77a3a"/>');}},
 kakao:{n:'كاكاو',d:function(){return shd()+P('M32 30 L88 30 L86 98 L34 98Z','#6b3a1e')+P('M30 22 L90 22 L90 32 L30 32Z','#c9922e')+'<rect x="38" y="48" width="44" height="30" rx="5" fill="#f4e2bd"/>'+lbl(60,68,'كاكاو','#5a2e10',12)+gl(40,60,3,18,.3);}},
 sukkar:{n:'سكر',d:function(){var s=shd();[[34,72],[60,72],[86,72],[47,46],[73,46],[60,22]].forEach(function(p){s+=P('M'+(p[0]-13)+' '+(p[1]-10)+' l26 0 l0 24 l-26 0z','#ffffff')+'<path d="M'+(p[0]-13)+' '+(p[1]-10)+' l6 -6 l26 0 l-6 6z" fill="#eef1f5" stroke="#b9c2cc" stroke-width="1.2"/>';});return s;}},
 mouz:{n:'موز',d:function(){return shd()+P('M20 50 Q40 96 96 84 Q104 80 100 74 Q56 84 32 44Z','#ffd23f')+P('M24 42 Q46 82 98 70 Q104 66 100 60 Q58 70 36 36Z','#ffe066')+'<path d="M20 50 l-6 -6 M24 42 l-6 -6" stroke="#6b4a1e" stroke-width="5" stroke-linecap="round"/><path d="M96 84 l4 2 M98 70 l4 2" stroke="#3a2a10" stroke-width="4" stroke-linecap="round"/>'+gl(52,70,14,3,.45,25);}},
 nutella:{n:'نوتيلا',d:function(){return shd()+P('M34 38 Q32 98 40 100 L80 100 Q88 98 86 38Z','rgba(220,220,220,.9)')+'<path d="M36 52 L84 52 L84 98 L36 98Z" fill="#5b3018"/>'+P('M32 24 L88 24 L88 40 L32 40Z','#ffffff')+'<rect x="40" y="62" width="40" height="20" rx="4" fill="#fff"/>'+lbl(60,77,'شوكولا','#e8434f',11)+''+gl(42,70,3,14,.35);}},
 frawla:{n:'فراولة',d:function(){var s=shd()+P('M60 36 Q92 34 92 56 Q90 82 60 102 Q30 82 28 56 Q28 34 60 36Z','#e8434f');[[46,52],[60,50],[74,52],[52,66],[68,66],[60,82],[44,68],[76,68]].forEach(function(p){s+='<ellipse cx="'+p[0]+'" cy="'+p[1]+'" rx="1.6" ry="2.4" fill="#ffe066"/>';});return s+P('M60 40 L48 30 L58 32 L60 22 L64 32 L74 28 L66 40Z','#3fae62')+gl(42,52,5,10,.4,-20);}},
 filfil:{n:'فلفل حار',d:function(){return shd()+P('M84 30 Q96 40 88 62 Q76 92 30 98 Q22 96 30 90 Q66 80 72 52 Q74 38 84 30Z','#d92b1f')+P('M82 32 Q84 20 94 16 Q98 22 90 30Z','#3fae62')+gl(78,50,4,14,.45,30);}},
 zeit:{n:'زيت',d:function(){return shd()+P('M52 12 h16 v10 h-16z','#3fae62')+P('M50 24 Q40 36 40 52 L40 94 Q40 100 46 100 L74 100 Q80 100 80 94 L80 52 Q80 36 70 24Z','rgba(240,210,90,.85)')+'<rect x="42" y="62" width="36" height="18" fill="#3fae62"/>'+lbl(60,75,'زيت','#fff',11)+gl(48,48,3,14,.6);}},
 khamira:{n:'خميرة',d:function(){return shd()+P('M30 50 L90 50 L86 96 L34 96Z','#f2c94c')+P('M28 40 L92 40 L92 52 L28 52Z','#e8434f')+'<rect x="40" y="62" width="40" height="22" rx="5" fill="#fff"/>'+lbl(60,78,'خميرة','#b3202a',11)+gl(40,70,3,12,.45);}},
 smid:{n:'سميد',d:function(){return sack('#e6c27a','سميد');}},
 tamr:{n:'تمر',d:function(){var s=shd()+P('M14 60 Q60 48 106 60 Q104 92 60 96 Q16 92 14 60Z','#c98a4c');[[36,56],[56,50],[78,52],[96,58],[46,68],[70,66],[88,70]].forEach(function(p){s+=P('M'+(p[0]-11)+' '+p[1]+' q11 -10 22 0 q-11 10 -22 0z','#6b2e12')+gl(p[0]-3,p[1]-2,4,1.4,.5);});return s;}},
 asal:{n:'عسل',d:function(){return shd()+P('M34 40 Q30 98 40 100 L80 100 Q90 98 86 40Z','rgba(255,190,60,.92)')+P('M32 28 L88 28 L88 42 L32 42Z','#b8862f')+'<path d="M60 28 q-4 -10 6 -16" stroke="#8a5a1e" stroke-width="4" fill="none"/><rect x="42" y="60" width="36" height="20" rx="4" fill="#fff8ea"/>'+lbl(60,75,'عسل','#a86b0c',11)+gl(42,70,3,14,.6);}},
 waraq:{n:'ورق بوريك',d:function(){var s=shd();[0,1,2,3].forEach(function(k){s+=P('M'+(24+k*3)+' '+(84-k*8)+' Q60 '+(70-k*8)+' '+(96-k*3)+' '+(84-k*8)+' Q60 '+(98-k*8)+' '+(24+k*3)+' '+(84-k*8)+'Z','#f6e7c4');});return s+'<circle cx="60" cy="58" r="22" fill="#f8ecd0" stroke="#c9a96a" stroke-width="1.6"/>'+gl(50,52,8,3,.6);}},
 baid:{n:'بيض',d:function(){var s=shd();[[42,72,-10],[74,70,8],[58,52,0]].forEach(function(p){s+='<g transform="rotate('+p[2]+' '+p[0]+' '+p[1]+')">'+P('M'+p[0]+' '+(p[1]-22)+' C'+(p[0]+17)+' '+(p[1]-22)+' '+(p[0]+19)+' '+(p[1]+16)+' '+p[0]+' '+(p[1]+18)+' C'+(p[0]-19)+' '+(p[1]+16)+' '+(p[0]-17)+' '+(p[1]-22)+' '+p[0]+' '+(p[1]-22)+'Z','#fbeedd')+gl(p[0]-6,p[1]-8,4,7,.6)+'</g>';});return s;}},
 maadnous:{n:'معدنوس',d:function(){var s=shd();for(var i=0;i<7;i++)s+='<path d="M60 98 Q'+(44+i*5)+' 72 '+(26+i*11)+' '+(44+(i%2)*10)+'" stroke="#2f7a32" stroke-width="2.6" fill="none"/>';var leaf='l-9 -5 l4 -3 l-7 -8 l7 1 l0 -9 l6 6 l5 -7 l2 8 l7 -3 l-2 8 l7 3 l-7 4 l3 5z';[[26,46,'#3fae62'],[38,36,'#2f9a52'],[52,28,'#3fae62'],[66,26,'#2f9a52'],[80,32,'#3fae62'],[94,42,'#2f9a52'],[46,50,'#4cbf6f'],[72,48,'#4cbf6f'],[60,40,'#3fae62']].forEach(function(p){s+=P('M'+p[0]+' '+(p[1]+8)+' '+leaf,p[2]);});return s+'<rect x="52" y="86" width="16" height="9" rx="3" fill="#e8434f" stroke="#8a1f1f" stroke-width="1"/>';}},
 batata:{n:'بطاطا',d:function(){return shd()+P('M24 66 Q22 40 54 36 Q92 32 98 58 Q102 86 66 94 Q28 98 24 66Z','#d9a75a')+'<circle cx="46" cy="56" r="2.4" fill="#9a6a2a"/><circle cx="72" cy="50" r="2" fill="#9a6a2a"/><circle cx="80" cy="74" r="2.4" fill="#9a6a2a"/><circle cx="54" cy="80" r="2" fill="#9a6a2a"/>'+gl(44,50,10,5,.35,-15);}},
 kuskus:{n:'كسكسي',d:function(){var f='<ellipse cx="60" cy="54" rx="44" ry="10" fill="#efcf86"/><path d="M28 54 Q60 30 92 54Z" fill="#f0d590" stroke="rgba(0,0,0,.12)"/>';for(var i=0;i<30;i++)f+='<circle cx="'+(32+(i*13)%56)+'" cy="'+(46+(i*7)%10)+'" r="1.1" fill="#c9a25a"/>';return bowl(f);}},
 dajaj:{n:'دجاج',d:function(){return shd()+P('M30 60 Q28 32 56 28 Q86 26 88 52 Q88 74 64 78 L58 92 Q60 102 52 102 Q44 100 48 92 L50 78 Q32 74 30 60Z','#f0c08a')+P('M48 92 a6 6 0 1 0 0.1 0z','#fff8ea')+gl(46,44,10,6,.4,-15);}}
};
function ingSVG(id){return A.svg('0 0 120 112',ING[id].d());}
A.ING=ING; A.ingSVG=ingSVG;
})(typeof window!=='undefined'?window:global);
// ---------- shop / upgrade icons ----------
(function(G){
var A=G.ART,P=A.P;
A.shopIcon=function(){var s='<ellipse cx="80" cy="150" rx="66" ry="8" fill="url(#gSoft)"/>';
  s+=P('M22 70 L138 70 L138 146 L22 146Z','#c98a4c')+P('M34 92 L70 92 L70 146 L34 146Z','#8a5428')+P('M84 92 L126 92 L126 126 L84 126Z','#9fd9ec');
  s+='<path d="M105 92 V126 M84 109 H126" stroke="#8a5428" stroke-width="3"/>';
  for(var i=0;i<6;i++){var x=14+i*22;s+=P('M'+x+' 40 L'+(x+22)+' 40 L'+(x+22)+' 70 Q'+(x+11)+' 82 '+x+' 70Z',i%2?'#ffffff':'#e8434f');}
  s+=P('M10 30 L150 30 L150 42 L10 42Z','#0d7c84');
  s+=P('M80 2 a16 16 0 1 0 0.1 0z','#ffcf4a')+'<text x="80" y="25" text-anchor="middle" font-family="Cairo,Tajawal,sans-serif" font-weight="800" font-size="18" fill="#a86b0c">د</text>';
  return A.svg('0 -4 160 160',s);};
A.incense=function(){var s='<ellipse cx="60" cy="112" rx="38" ry="6" fill="url(#gSoft)"/>';
  s+=P('M34 108 L86 108 L78 92 L42 92Z','url(#gBrass)')+P('M30 60 Q30 92 60 94 Q90 92 90 60Z','url(#gBrass)')+P('M28 60 Q60 50 92 60 Q60 70 28 60Z','#b8862f');
  s+='<circle cx="50" cy="58" r="5" fill="#e8434f"/><circle cx="66" cy="60" r="4" fill="#ff8a3a"/>';
  s+='<path d="M54 50 q-10 -14 2 -24 q10 -8 0 -20 M66 50 q10 -12 -2 -22 q-8 -8 4 -18" stroke="#d8d0e8" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/>';
  return A.svg('0 0 120 120',s);};
A.counterIcon=function(){var s='<ellipse cx="80" cy="96" rx="70" ry="7" fill="url(#gSoft)"/>';
  s+=P('M10 46 L150 46 L144 90 L16 90Z','url(#gWood)')+P('M4 36 L156 36 L156 48 L4 48Z','#d39a5c');
  [44,80,116].forEach(function(x){s+='<ellipse cx="'+x+'" cy="34" rx="16" ry="5" fill="#fff" stroke="#c9ced4" stroke-width="1.6"/><ellipse cx="'+x+'" cy="31" rx="9" ry="3.5" fill="#d9b36a"/>';});
  return A.svg('0 0 160 104',s);};
})(typeof window!=='undefined'?window:global);
(function(G){var A=G.ART,P=A.P;
A.crown=function(){return A.svg('0 0 64 50',P('M6 44 L4 12 L18 26 L32 4 L46 26 L60 12 L58 44Z','#ffcf4a')+'<circle cx="32" cy="30" r="5" fill="#e8434f" stroke="#8a1f1f"/><circle cx="16" cy="36" r="3" fill="#2fb3a0"/><circle cx="48" cy="36" r="3" fill="#2fb3a0"/><path d="M8 40 H56" stroke="#a86b0c" stroke-width="2"/>');};
A.knife=function(){return A.svg('0 0 200 50',P('M10 26 Q60 6 130 16 L130 34 Q60 38 10 26Z','url(#gSteel)')+P('M130 14 L192 14 Q198 25 192 36 L130 36Z','#6b3a1e')+'<circle cx="150" cy="25" r="3" fill="#d9e0e7"/><circle cx="174" cy="25" r="3" fill="#d9e0e7"/>');};
A.spoon=function(){return A.svg('0 0 60 220',P('M24 70 L36 70 L34 214 Q30 220 26 214Z','#b9783f')+P('M30 4 C50 4 54 30 50 50 C46 68 38 74 30 74 C22 74 14 68 10 50 C6 30 10 4 30 4Z','#c98a4c'));};
})(typeof window!=='undefined'?window:global);
// ---------- full kitchen (front view) ----------
(function(G){var A=G.ART,P=A.P;
function gl(cx,cy,rx,ry,o){return '<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="#fff" opacity="'+(o||.4)+'"/>';}
A.kitchenBG=function(part){var s='';
  s+='<linearGradient id="kWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3dfbf"/><stop offset="1" stop-color="#e8cba0"/></linearGradient>';
  s+='<rect width="720" height="1280" fill="url(#kWall)"/>';
  // window with light
  s+=P('M470 70 L680 70 L680 300 L470 300Z','#8b5a2b')+'<rect x="484" y="84" width="182" height="202" fill="#9fd9ec"/><path d="M484 230 Q560 190 666 220 L666 286 L484 286Z" fill="#cfe9c9"/><circle cx="620" cy="130" r="24" fill="#fff3b0"/><path d="M575 84 V286 M484 185 H666" stroke="#8b5a2b" stroke-width="8"/>';
  s+='<path d="M470 300 L250 900 L760 900 L760 300Z" fill="#fff6d0" opacity=".10"/>';
  // shelf with jars
  s+=P('M30 210 L420 210 L420 226 L30 226Z','#9a6234')+P('M60 226 L80 226 L80 250 L60 250Z','#7f4a22')+P('M370 226 L390 226 L390 250 L370 250Z','#7f4a22');
  [[70,'#e8434f','#f6d0c0'],[130,'#ffcf4a','#fff1c0'],[190,'#3fae62','#d9f0dc'],[250,'#2f7fc4','#d4e8f6'],[310,'#b8862f','#f3e2bd']].forEach(function(j,i){
    s+=P('M'+(j[0]-22)+' 150 Q'+(j[0]-24)+' 208 '+(j[0]-18)+' 208 L'+(j[0]+18)+' 208 Q'+(j[0]+24)+' 208 '+(j[0]+22)+' 150Z','rgba(230,240,245,.8)')+'<rect x="'+(j[0]-19)+'" y="166" width="38" height="40" rx="6" fill="'+j[1]+'" opacity=".85"/>'+P('M'+(j[0]-24)+' 138 L'+(j[0]+24)+' 138 L'+(j[0]+24)+' 152 L'+(j[0]-24)+' 152Z','#6b4a1e')+gl(j[0]-12,180,3,12,.5);});
  s+=P('M350 120 L410 120 L404 208 L356 208Z','#c8342f')+'<path d="M356 150 L404 150" stroke="#ffcf4a" stroke-width="4"/>';
  // utensil rail
  s+='<path d="M40 300 H440" stroke="#8a96a3" stroke-width="6" stroke-linecap="round"/>';
  [[80,'ladle'],[150,'spat'],[220,'whisk'],[290,'ladle'],[360,'spat']].forEach(function(u){var x=u[0];s+='<path d="M'+x+' 300 v8" stroke="#5f6b78" stroke-width="3"/>';
    if(u[1]==='ladle')s+=P('M'+(x-3)+' 308 L'+(x+3)+' 308 L'+(x+3)+' 390 L'+(x-3)+' 390Z','url(#gSteel)')+P('M'+(x-18)+' 392 Q'+x+' 430 '+(x+18)+' 392Z','url(#gSteel)');
    else if(u[1]==='spat')s+=P('M'+(x-3)+' 308 L'+(x+3)+' 308 L'+(x+3)+' 380 L'+(x-3)+' 380Z','#9a6234')+P('M'+(x-14)+' 380 L'+(x+14)+' 380 L'+(x+12)+' 420 L'+(x-12)+' 420Z','#b9783f');
    else s+=P('M'+(x-3)+' 308 L'+(x+3)+' 308 L'+(x+3)+' 360 L'+(x-3)+' 360Z','#5f6b78')+'<path d="M'+x+' 360 C'+(x-20)+' 390 '+(x-14)+' 420 '+x+' 424 C'+(x+14)+' 420 '+(x+20)+' 390 '+x+' 360 M'+x+' 360 C'+(x-8)+' 390 '+(x-6)+' 420 '+x+' 424 C'+(x+6)+' 420 '+(x+8)+' 390 '+x+' 360" stroke="#aab4bf" stroke-width="2.4" fill="none"/>';});
  // range hood above stove
  s+=P('M440 330 L700 330 L700 360 L440 360Z','url(#gSteel)')+P('M470 360 L670 360 L700 470 L440 470Z','url(#gSteel)')+'<path d="M460 456 H680" stroke="#6c7887" stroke-width="3"/>';
  // zellij backsplash
  s+='<rect y="470" width="720" height="250" fill="#f5f1e6"/>';
  for(var y=470;y<720;y+=50)for(var x=0;x<720;x+=50){s+='<path d="M'+(x+25)+' '+(y+4)+' L'+(x+46)+' '+(y+25)+' L'+(x+25)+' '+(y+46)+' L'+(x+4)+' '+(y+25)+'Z" fill="#2f7fc4" opacity=".85"/><circle cx="'+(x+25)+'" cy="'+(y+25)+'" r="7" fill="#ffcf4a"/><path d="M'+x+' '+y+' h50 v50" stroke="#d6cfc0" stroke-width="2" fill="none"/>';}
  s+='<rect y="470" width="720" height="250" fill="url(#gShade)" opacity=".5"/>';
  if(part==='back')return A.svg('0 0 720 1280',s);
  if(part==='front')s='';
  // countertop
  s+=P('M-10 720 L730 720 L730 800 L-10 800Z','#e9e2d6')+'<path d="M0 724 H720" stroke="#fff" stroke-width="4" opacity=".8"/><path d="M60 760 q40 -10 90 6 M300 748 q60 12 120 -4 M560 770 q50 -8 100 4" stroke="#cfc6b6" stroke-width="2" fill="none"/>';
  s+=P('M-10 800 L730 800 L730 830 L-10 830Z','#cfc6b6');
  // lower cabinets + oven
  s+='<rect y="830" width="720" height="450" fill="#9a6234"/>';
  [[10,190],[200,190]].forEach(function(c){s+=P('M'+(c[0]+6)+' 850 L'+(c[0]+c[1]-6)+' 850 L'+(c[0]+c[1]-6)+' 1260 L'+(c[0]+6)+' 1260Z','#c98a4c')+'<rect x="'+(c[0]+26)+'" y="872" width="'+(c[1]-52)+'" height="366" rx="10" fill="none" stroke="#9a6234" stroke-width="4"/><rect x="'+(c[0]+c[1]/2-22)+'" y="900" width="44" height="10" rx="5" fill="#6b3a1e"/>';});
  s+=P('M400 846 L710 846 L710 1262 L400 1262Z','#f4f1ea')+'<rect x="420" y="866" width="270" height="40" rx="8" fill="#e2ddd2"/>';
  [450,505,560,615,665].forEach(function(x,i){s+='<circle cx="'+x+'" cy="886" r="11" fill="#2b2f35"/><path d="M'+x+' 878 v8" stroke="#fff" stroke-width="3"/>';});
  s+=P('M420 930 L690 930 L690 1220 L420 1220Z','#2b2f35')+'<rect x="440" y="950" width="230" height="200" rx="12" fill="#3d4652"/><rect x="440" y="950" width="230" height="200" rx="12" fill="#ffb02e" opacity=".12"/><path d="M455 960 L505 960 L470 1140" stroke="#fff" stroke-width="6" opacity=".15"/>'+P('M440 1170 L670 1170 L670 1186 L440 1186Z','url(#gSteel)');
  s+=P('M408 726 L704 726 L714 794 L398 794Z','#2b2f35')+'<path d="M410 728 L702 728" stroke="#7b8692" stroke-width="3"/>';
  [460,600].forEach(function(x){s+='<ellipse cx="'+x+'" cy="764" rx="64" ry="20" fill="#14171b"/><ellipse cx="'+x+'" cy="762" rx="40" ry="11" fill="#3a3f46"/><ellipse cx="'+x+'" cy="762" rx="22" ry="6" fill="#1d2126"/>'+
   '<path d="M'+(x-66)+' 758 H'+(x+66)+' M'+x+' 744 V780 M'+(x-48)+' 746 L'+(x+48)+' 778 M'+(x+48)+' 746 L'+(x-48)+' 778" stroke="#555c66" stroke-width="5" stroke-linecap="round"/>';});
  return A.svg('0 0 720 1280',s);
};
A.flame=function(){var s='';for(var i=0;i<10;i++){var a=i/10*Math.PI*2,x=70+Math.cos(a)*34,y=26+Math.sin(a)*9;s+='<path d="M'+(x-5)+' '+y+' Q'+x+' '+(y-22)+' '+(x+5)+' '+y+'Z" fill="#3fa0ff" opacity=".9"/><path d="M'+(x-2.5)+' '+y+' Q'+x+' '+(y-11)+' '+(x+2.5)+' '+y+'Z" fill="#d6ecff"/>';}return A.svg('0 0 140 40',s);};
A.burner=function(on){var s='<ellipse cx="90" cy="40" rx="84" ry="22" fill="#2b2f35"/><ellipse cx="90" cy="36" rx="60" ry="14" fill="#14171b"/>';
  if(on)for(var i=0;i<9;i++){var a=i/9*Math.PI*2,x=90+Math.cos(a)*44,y=34+Math.sin(a)*10;s+='<path d="M'+(x-6)+' '+y+' Q'+x+' '+(y-28)+' '+(x+6)+' '+y+'Z" fill="#3fa0ff" opacity=".9"/><path d="M'+(x-3)+' '+y+' Q'+x+' '+(y-14)+' '+(x+3)+' '+y+'Z" fill="#cfe9ff"/>';}
  return A.svg('0 -10 180 70',s);};
A.board=function(){return A.svg('0 0 340 150','<ellipse cx="170" cy="140" rx="160" ry="10" fill="url(#gSoft)"/>'+P('M14 30 Q14 14 30 14 L300 14 Q316 14 316 30 L316 120 Q316 132 300 132 L30 132 Q14 132 14 120Z','#d39a5c')+'<path d="M30 40 Q170 26 300 44 M30 70 Q170 60 300 74 M30 100 Q170 92 300 104" stroke="#b9783f" stroke-width="2" fill="none" opacity=".6"/>'+P('M316 60 Q338 60 338 73 Q338 86 316 86Z','#b9783f'));};
// realistic cut pieces
A.onionHalf=function(){var s='<ellipse cx="100" cy="150" rx="80" ry="10" fill="url(#gSoft)"/>';
  s+=P('M100 30 Q112 52 128 66 Q170 92 162 126 Q154 148 100 148 L100 30Z','#d6a35a')+'<path d="M100 34 Q124 70 150 128" stroke="#a8743a" stroke-width="2" fill="none" opacity=".6"/>';
  s+=P('M100 30 L100 148 Q60 148 46 128 Q34 98 64 72 Q86 56 100 30Z','#f8f1e2');
  [0,1,2,3].forEach(function(k){s+='<path d="M100 '+(46+k*18)+' Q'+(62+k*8)+' '+(70+k*14)+' '+(56+k*9)+' '+(110+k*6)+' Q'+(66+k*8)+' 142 100 '+(144-k*2)+'" stroke="#e6d6b4" stroke-width="3" fill="none"/>';});
  return A.svg('0 0 200 170',s);};
A.onionRing=function(){return A.svg('0 0 90 50','<ellipse cx="45" cy="44" rx="38" ry="5" fill="url(#gSoft)"/><ellipse cx="45" cy="26" rx="38" ry="17" fill="#f6edd9" stroke="#c9a25a" stroke-width="2"/><ellipse cx="45" cy="26" rx="27" ry="11" fill="none" stroke="#e2cf9e" stroke-width="2.6"/><ellipse cx="45" cy="26" rx="16" ry="6" fill="none" stroke="#e2cf9e" stroke-width="2.4"/>');};
A.potatoSlice=function(raw){return A.svg('0 0 140 50','<ellipse cx="70" cy="44" rx="62" ry="5" fill="url(#gSoft)"/>'+P('M8 26 Q8 8 30 8 L110 8 Q132 8 132 26 Q132 42 110 42 L30 42 Q8 42 8 26Z',raw?'#f3dfa0':'#c98a3a')+(raw?'<path d="M14 26 Q14 12 30 12 L110 12 Q126 12 126 26" stroke="#b9883a" stroke-width="2" fill="none"/>':'<circle cx="40" cy="22" r="2" fill="#8a5a1e"/><circle cx="70" cy="30" r="2" fill="#8a5a1e"/><circle cx="96" cy="20" r="2" fill="#8a5a1e"/>')+gl(50,16,26,3,.4));};
A.bowl=function(fill,detail){return A.svg('0 0 160 100','<ellipse cx="80" cy="92" rx="66" ry="7" fill="url(#gSoft)"/>'+P('M12 36 Q18 88 80 90 Q142 88 148 36Z','#ffffff')+'<path d="M20 56 Q80 72 140 56" stroke="#2f6fb0" stroke-width="4" fill="none"/>'+P('M10 36 Q80 18 150 36 Q80 54 10 36Z','#eef0f2')+'<ellipse cx="80" cy="36" rx="62" ry="12" fill="'+fill+'"/>'+(detail||''));};
})(typeof window!=='undefined'?window:global);
// ---------- big-cooking extras ----------
(function(G){var A=G.ART,P=A.P;
function crumbs(x0,x1,y0,y1,n,cols){var s='';for(var i=0;i<n;i++){var x=x0+((i*37)%(x1-x0)),y=y0+((i*53)%(y1-y0));s+='<circle cx="'+x+'" cy="'+y+'" r="'+(1.4+(i%3)*.7)+'" fill="'+cols[i%cols.length]+'"/>';}return s;}
A.steamer=function(full){var s='<ellipse cx="80" cy="88" rx="50" ry="6" fill="url(#gSoft)"/>';
  s+=P('M30 30 L130 30 L124 80 Q80 88 36 80Z','url(#gSteel)');
  for(var i=0;i<6;i++)s+='<circle cx="'+(46+i*14)+'" cy="74" r="2.4" fill="#5f6b78"/>';
  s+='<path d="M44 40 Q42 60 46 76" stroke="#fff" stroke-width="6" opacity=".55" fill="none" stroke-linecap="round"/>';
  s+=P('M26 30 Q80 18 134 30 Q80 42 26 30Z','#8e99a6');
  if(full)s+='<ellipse cx="80" cy="30" rx="46" ry="7" fill="#e7c27a"/>'+crumbs(44,116,26,34,26,['#d4a95a','#f3d99a']);
  else s+='<ellipse cx="80" cy="31" rx="46" ry="6" fill="#5f6b78"/>'+crumbs(46,114,28,34,14,['#3d4652']);
  return A.svg('0 14 160 80',s);};
A.potatoHalf=function(){var s='<ellipse cx="100" cy="152" rx="86" ry="10" fill="url(#gSoft)"/>';
  s+=P('M14 98 Q12 44 100 40 Q188 44 186 98 Q184 146 100 148 Q16 146 14 98Z','#c9a066');
  s+='<path d="M40 128 q6 -4 10 0 M150 120 q5 -4 9 0 M96 136 q5 -3 9 0" stroke="#9a7440" stroke-width="2.4" fill="none"/>';
  s+='<ellipse cx="100" cy="94" rx="76" ry="44" fill="#f6e3a6"/><ellipse cx="100" cy="94" rx="62" ry="34" fill="none" stroke="#ecd28a" stroke-width="3"/><ellipse cx="80" cy="84" rx="22" ry="8" fill="#fff" opacity=".35"/>';
  return A.svg('0 0 200 170',s);};
A.hand=function(){return A.svg('0 0 100 124',P('M38 8 Q50 4 52 16 L54 52 Q62 44 70 50 Q78 46 84 54 Q92 52 94 62 L94 88 Q94 114 70 118 L52 118 Q34 116 26 98 L10 72 Q4 60 14 56 Q22 54 30 64 L34 70 L34 16 Q34 8 38 8Z','#ffe0c4')+'<path d="M38 8 Q50 4 52 16 L54 52 Q62 44 70 50 Q78 46 84 54 Q92 52 94 62 L94 88 Q94 114 70 118 L52 118 Q34 116 26 98 L10 72 Q4 60 14 56 Q22 54 30 64 L34 70 L34 16 Q34 8 38 8Z" fill="none" stroke="#5a3a24" stroke-width="4" stroke-linejoin="round"/><path d="M54 54 V72 M70 52 V74 M84 58 V76" stroke="#c99a72" stroke-width="3" fill="none" stroke-linecap="round"/>');};
A.ING.bqsmat={n:'بقسماط',d:function(){return '<ellipse cx="60" cy="102" rx="46" ry="6" fill="url(#gSoft)"/>'+P('M12 58 Q18 100 60 100 Q102 100 108 58Z','#ffffff')+'<path d="M18 76 Q60 88 102 76" stroke="#2f6fb0" stroke-width="3" fill="none"/>'+P('M16 58 Q26 30 60 26 Q94 30 104 58 Q60 66 16 58Z','#d9a04a')+crumbs(26,96,32,58,40,['#b8782c','#f0c878','#c98a3a']);}};
})(typeof window!=='undefined'?window:global);

// ---------- top-down customer kitchen + Libyan serving table ----------
(function(G){var A=G.ART,P=A.P;
function ring(cx,cy,r,col,w,op){return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="'+col+'" stroke-width="'+(w||3)+'"'+(op?' opacity="'+op+'"':'')+'/>';}
A.tdCounter=function(h){h=h||410;var s='';
  s+='<linearGradient id="mrb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6f2ec"/><stop offset="1" stop-color="#e4ddd2"/></linearGradient>';
  s+='<rect width="720" height="'+h+'" fill="#9a6234"/>';
  for(var x=0;x<720;x+=40){s+='<path d="M'+(x+20)+' 2 L'+(x+38)+' 16 L'+(x+20)+' 30 L'+(x+2)+' 16Z" fill="#2f7fc4"/><circle cx="'+(x+20)+'" cy="16" r="5" fill="#ffcf4a"/>';}
  s+='<rect y="0" width="720" height="32" fill="#f5f1e6" opacity=".0"/>';
  s+='<rect y="32" width="720" height="'+(h-72)+'" fill="url(#mrb)"/><path d="M40 120 q80 -20 160 30 t200 10 M300 300 q90 30 200 -10 M520 90 q60 40 160 10" stroke="#d8cfc0" stroke-width="2" fill="none"/>';
  s+='<rect y="32" width="720" height="10" fill="#000" opacity=".08"/>';
  s+='<rect y="'+(h-40)+'" width="720" height="40" fill="#7f4a22"/><rect y="'+(h-40)+'" width="720" height="6" fill="#b9783f"/>';
  return A.svg('0 0 720 '+h,s);};
A.tdStove=function(n){var w=n>2?400:300,s='';s+='<rect x="6" y="10" width="'+(w-12)+'" height="300" rx="22" fill="#000" opacity=".18"/>'+P('M0 26 Q0 4 22 4 L'+(w-22)+' 4 Q'+w+' 4 '+w+' 26 L'+w+' 282 Q'+w+' 304 '+(w-22)+' 304 L22 304 Q0 304 0 282Z','#2b2f35');
  s+='<rect x="10" y="12" width="'+(w-20)+'" height="10" rx="5" fill="#fff" opacity=".08"/>';
  var cols=n>2?2:n,pos=[];for(var i=0;i<n;i++){var c=i%2,r=Math.floor(i/2);pos.push([n===1?w/2:(c?w*0.72:w*0.28),n>2?(r?220:90):150]);}
  pos.forEach(function(p){s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="62" fill="#1b1e22"/>'+ring(p[0],p[1],54,'#3a3f46',6)+'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="20" fill="#3a3f46"/>';
    for(var k=0;k<4;k++){var a=k*Math.PI/2+Math.PI/4;s+='<path d="M'+(p[0]+Math.cos(a)*18)+' '+(p[1]+Math.sin(a)*18)+' L'+(p[0]+Math.cos(a)*64)+' '+(p[1]+Math.sin(a)*64)+'" stroke="#555c66" stroke-width="7" stroke-linecap="round"/>';}});
  return {svg:A.svg('0 0 '+w+' 310',s),pos:pos,w:w};};
A.tdFlame=function(){var s='';for(var i=0;i<14;i++){var a=i/14*Math.PI*2,x=70+Math.cos(a)*44,y=70+Math.sin(a)*44,ox=Math.cos(a)*14,oy=Math.sin(a)*14;s+='<path d="M'+(x-Math.sin(a)*5)+' '+(y+Math.cos(a)*5)+' L'+(x+ox)+' '+(y+oy)+' L'+(x+Math.sin(a)*5)+' '+(y-Math.cos(a)*5)+'Z" fill="#3fa0ff"/><circle cx="'+(x+ox*.4)+'" cy="'+(y+oy*.4)+'" r="2.5" fill="#d6ecff"/>';}return A.svg('0 0 140 140',s);};
A.tdPot=function(fill,detail){var s='<circle cx="84" cy="90" rx="0" r="70" fill="#000" opacity=".22"/>';
  s+=P('M8 70 h-6 q-2 0 -2 4 v12 q0 4 2 4 h6z','#5f6b78')+P('M152 70 h6 q2 0 2 4 v12 q0 4 -2 4 h-6z','#5f6b78');
  s+='<circle cx="80" cy="80" r="70" fill="url(#gSteel)"/><circle cx="80" cy="80" r="62" fill="#9aa7b4"/><circle cx="80" cy="80" r="58" fill="'+fill+'"/>'+(detail||'')+'<path d="M30 46 A58 58 0 0 1 80 22" stroke="#fff" stroke-width="5" opacity=".5" fill="none" stroke-linecap="round"/>';
  return A.svg('0 0 160 170',s);};
A.tdPan=function(detail){var s='<circle cx="86" cy="90" r="66" fill="#000" opacity=".22"/>'+P('M120 118 L176 170 Q182 176 176 182 Q170 188 164 182 L110 128Z','#4a2c16');
  s+='<circle cx="80" cy="80" r="66" fill="#3a3f46"/><circle cx="80" cy="80" r="56" fill="#22262b"/><circle cx="80" cy="80" r="52" fill="#c9a24a" opacity=".55"/>'+(detail||'')+'<path d="M36 50 A52 52 0 0 1 80 28" stroke="#fff" stroke-width="4" opacity=".35" fill="none"/>';
  return A.svg('0 0 190 190',s);};
A.tdGlass=function(col){return A.svg('0 0 60 60','<circle cx="32" cy="33" r="24" fill="#000" opacity=".18"/><circle cx="30" cy="30" r="24" fill="#e8f2f6" stroke="#b9c8d2" stroke-width="3"/><circle cx="30" cy="30" r="18" fill="'+col+'"/><ellipse cx="24" cy="24" rx="7" ry="4" fill="#fff" opacity=".55"/>');};
A.tdTray=function(n,kind){var gc=kind==='water'?'#bfe3f5':'#8a3a14',go=kind==='water'?'0':'.35';var s='<ellipse cx="102" cy="64" rx="96" ry="52" fill="#000" opacity=".2"/>'+P('M8 58 Q8 8 100 8 Q192 8 192 58 Q192 108 100 108 Q8 108 8 58Z','#d9b25a')+'<ellipse cx="100" cy="58" rx="80" ry="40" fill="none" stroke="#b88a2e" stroke-width="3"/>';
  var xs=n===3?[50,100,150]:[70,130];xs.forEach(function(x){s+='<circle cx="'+(x+2)+'" cy="60" r="22" fill="#000" opacity=".15"/><circle cx="'+x+'" cy="56" r="22" fill="#e8f2f6" stroke="#b9c8d2" stroke-width="3"/><circle cx="'+x+'" cy="56" r="16" fill="'+gc+'"/><circle cx="'+x+'" cy="56" r="16" fill="#e8c27a" opacity="'+go+'"/><ellipse cx="'+(x-6)+'" cy="50" rx="6" ry="3" fill="#fff" opacity=".6"/>';});
  return A.svg('0 0 200 116',s);};
A.tdMachine=function(kind,cups){var col=kind==='tea'?'#b8321c':'#2f7fc4',s='<rect x="8" y="10" width="150" height="190" rx="18" fill="#000" opacity=".2"/>'+P('M2 18 Q2 2 18 2 L142 2 Q158 2 158 18 L158 176 Q158 192 142 192 L18 192 Q2 192 2 176Z','url(#gSteel)');
  s+='<rect x="14" y="14" width="132" height="44" rx="10" fill="'+col+'"/><rect x="20" y="20" width="60" height="10" rx="5" fill="#fff" opacity=".35"/>';
  s+='<rect x="14" y="70" width="132" height="110" rx="12" fill="#3a3f46"/>';
  for(var i=0;i<cups;i++){var x=80+(i-(cups-1)/2)*44;s+='<rect x="'+(x-6)+'" y="70" width="12" height="18" rx="4" fill="#9aa7b4"/>';}
  return A.svg('0 0 160 200',s);};
})(window);
(function(G){var A=G.ART,P=A.P;
A.libTable=function(slots){slots=slots||2;var w=80*slots+60,s='';
 s+='<linearGradient id="ltW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a4520"/><stop offset="1" stop-color="#4e2a12"/></linearGradient>';
 s+='<linearGradient id="ltC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8202f"/><stop offset="1" stop-color="#8e1220"/></linearGradient>';
 s+='<linearGradient id="ltT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d63040"/><stop offset="1" stop-color="#b81e2d"/></linearGradient>';
 s+='<ellipse cx="'+w/2+'" cy="148" rx="'+(w/2+4)+'" ry="12" fill="#2a0a06" opacity=".45"/>';
 // legs
 [[16,0],[w-30,0]].forEach(function(l){s+=P('M'+l[0]+' 90 L'+(l[0]+14)+' 90 L'+(l[0]+12)+' 148 Q'+(l[0]+7)+' 152 '+(l[0]+2)+' 148Z','url(#ltW)')+'<rect x="'+(l[0]+3)+'" y="96" width="3" height="48" fill="#fff" opacity=".12"/>';});
 // wooden top edge
 s+=P('M4 22 L'+(w-4)+' 22 L'+(w-4)+' 34 L4 34Z','url(#ltW)');
 // table top cloth seen at angle
 s+=P('M14 6 L'+(w-14)+' 6 L'+(w-2)+' 30 L2 30Z','#c41c2e');
 // hanging cloth front
 s+=P('M2 30 L'+(w-2)+' 30 L'+(w-6)+' 92 L6 92Z','#8a1020');
 s+='<path d="M2 30 L'+(w-2)+' 30" stroke="#f2c14e" stroke-width="3"/><path d="M14 6 L'+(w-14)+' 6 L'+(w-2)+' 30 L2 30Z" fill="none" stroke="#f2c14e" stroke-width="2.5"/>';
 // cream kilim band
 s+='<path d="M5 44 L'+(w-5)+' 44 L'+(w-6)+' 78 L6 78Z" fill="#fbecc8"/>';
 s+='<path d="M5 44 L'+(w-5)+' 44 M6 78 L'+(w-6)+' 78" stroke="#f2c14e" stroke-width="3"/>';
 for(var x=10;x<w-22;x+=24){s+='<path d="M'+x+' 47 L'+(x+12)+' 61 L'+(x+24)+' 47Z" fill="#b8172a"/><path d="M'+x+' 75 L'+(x+12)+' 61 L'+(x+24)+' 75Z" fill="#1f6f5c"/><path d="M'+(x+12)+' 55 L'+(x+17)+' 61 L'+(x+12)+' 67 L'+(x+7)+' 61Z" fill="#f2c14e"/>';}
 // tassels
 for(var t=10;t<w-6;t+=14){s+='<path d="M'+t+' 92 L'+t+' 100" stroke="#f2c14e" stroke-width="2"/><circle cx="'+t+'" cy="102" r="3" fill="#f2c14e"/>';}
 // round embroidered mats per plate
 for(var i=0;i<slots;i++){var cx=70+i*80;s+='<ellipse cx="'+cx+'" cy="18" rx="33" ry="9" fill="#fff6e2"/><ellipse cx="'+cx+'" cy="18" rx="33" ry="9" fill="none" stroke="#f2c14e" stroke-width="2" stroke-dasharray="3 2"/><ellipse cx="'+cx+'" cy="18" rx="24" ry="6" fill="none" stroke="#e7b84a" stroke-width="1"/>';}
 // light sheen
 s+=P('M18 8 L'+(w*0.45)+' 8 L'+(w*0.42)+' 14 L16 14Z','#fff',' opacity=".18"');
 return A.svg('0 0 '+w+' 160',s);};
})(window);
// ---------- open fridge for the fridge game ----------
(function(G){var A=G.ART,P=A.P;
A.fridgeOpen=function(){var s='';
 s+='<linearGradient id="frI" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef7fb"/><stop offset="1" stop-color="#cfe3ec"/></linearGradient>';
 s+='<linearGradient id="frB" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#dfe5ea"/><stop offset=".5" stop-color="#ffffff"/><stop offset="1" stop-color="#d3dae0"/></linearGradient>';
 s+='<rect x="14" y="24" width="520" height="700" rx="36" fill="#000" opacity=".2"/>';
 s+=P('M0 30 Q0 4 30 4 L490 4 Q520 4 520 30 L520 690 Q520 716 490 716 L30 716 Q0 716 0 690Z','url(#frB)');
 s+='<rect x="26" y="28" width="468" height="664" rx="20" fill="url(#frI)" stroke="#a9bccb" stroke-width="3"/>';
 s+='<rect x="190" y="34" width="140" height="16" rx="8" fill="#fffbe0"/><ellipse cx="260" cy="60" rx="200" ry="40" fill="#fffde8" opacity=".55"/>';
 [208,388,568].forEach(function(y){s+='<rect x="30" y="'+y+'" width="460" height="12" rx="4" fill="#ffffff" opacity=".85" stroke="#9fb6c6" stroke-width="2"/><rect x="30" y="'+(y+12)+'" width="460" height="8" fill="#7f97a8" opacity=".18"/>';});
 s+='<rect x="40" y="590" width="440" height="92" rx="14" fill="#ffffff" opacity=".55" stroke="#9fb6c6" stroke-width="2"/>';
 return A.svg('0 0 540 730',s);};
})(typeof window!=='undefined'?window:global);
