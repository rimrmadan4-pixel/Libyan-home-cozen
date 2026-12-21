// عزومات ليبية — Phaser 3 build (first two feasts)
(function(){
'use strict';
var W=720,H=1280,A=window.ART;
var GH=Math.round(Math.max(1280,Math.min(1600,720*(window.innerHeight||1280)/(window.innerWidth||720)))),OFF=(GH-1280)/2;
var IN_APP=/AzaemApp/.test(navigator.userAgent),AD_URL='https://libyanhomecozen.vercel.app/ad-320.html',APK_URL='azaem-libya.apk',instEv=null;
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();instEv=e;});
if('serviceWorker' in navigator&&!IN_APP&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(function(){});
function adBar(on){var d=document.getElementById('adbar');
  if(on&&!d){d=document.createElement('div');d.id='adbar';d.style.cssText='position:fixed;left:50%;bottom:0;transform:translateX(-50%);width:320px;height:50px;z-index:20;background:transparent';
    var f=document.createElement('iframe');f.src=AD_URL;f.width=320;f.height=50;f.setAttribute('scrolling','no');f.style.cssText='border:0;display:block;width:320px;height:50px';d.appendChild(f);document.body.appendChild(d);}
  if(d)d.style.display=on?'block':'none';}
var adN=0;function adOn(sc){adN++;adBar(true);sc.events.once('shutdown',function(){adN=Math.max(0,adN-1);adBar(adN>0);});}
function installPanel(sc){var c=sc.add.container(0,0).setDepth(2000);
  var bg=sc.add.rectangle(W/2,640,W,1280+2*OFF,0x000000,.55).setInteractive();c.add(bg);
  var g=sc.add.graphics();g.fillStyle(0xfff8ea,1).fillRoundedRect(50,330,620,600,36);c.add(g);
  c.add(T(sc,W/2,400,'ثبّتي اللعبة على جوالك',36,COL.ink));
  c.add(T(sc,W/2,450,'تلعبي بيها من الشاشة الرئيسية زي أي تطبيق',22,'#4d6064','600'));
  var msg=T(sc,W/2,860,'',22,'#4d6064','600',{align:'center',wordWrap:{width:540,useAdvancedWrap:true}});c.add(msg);
  c.add(btn(sc,W/2,560,520,100,'تثبيت سريع من المتصفح',COL.acc,'#fff',function(){
    if(instEv){instEv.prompt();instEv.userChoice.then(function(){instEv=null;});}
    else msg.setText('افتحي قائمة المتصفح ⋮ واختاري «إضافة إلى الشاشة الرئيسية» أو «تثبيت التطبيق»');},30));
  c.add(btn(sc,W/2,690,520,100,'تنزيل ملف APK لأندرويد',COL.teal,'#fff',function(){
    msg.setText('لما يكمّل التنزيل افتحي الملف، ولو طلبها الجوال وافقي على «التثبيت من هذا المصدر»');location.href=APK_URL;},30));
  c.add(btn(sc,W/2,800,220,70,'سكّري','#8a7a5a','#fff',function(){c.destroy(true);},26));
  c.setAlpha(0);sc.tweens.add({targets:c,alpha:1,duration:200});}
function fit(sc,bg){sc.cameras.main.setScroll(0,-OFF);if(bg)sc.cameras.main.setBackgroundColor(bg);}
var FONT='Cairo, Tajawal, sans-serif';
var COL={ink:'#14262a',teal:'#0d5c63',sun:'#ffcf4a',acc:'#e8434f',cream:'#fff8ea',green:'#3fae62'};

// ---------- data ----------
var DISH=window.__DISH={
  bazin:{n:'بازين',ing:['shaeer','ma','milh'],t:6,base:12,st:'pot'},
  shorba:{n:'شوربة',ing:['lahm','tamatim','basal','shaeriya'],t:7,base:14,st:'pot'},
  sfenj:{n:'سفنز',ing:['daqiq','ma','khamira','milh'],t:5,base:14,st:'pan'},
  maqroud:{n:'مقروض',ing:['smid','tamr','zeit','asal'],t:6,base:16,st:'pan'},
  bureek:{n:'بوريك',ing:['waraq','lahm','baid','maadnous'],t:5,base:16,st:'pan'},
  water:{n:'مية',t:2.2,base:4,st:'water'},
  tea:{n:'شاهي',t:3,base:6,st:'tea'},
  couscous:{n:'كسكسي',big:1,base:45},
  mubattan:{n:'مبطن',big:1,base:45}
};
// fridge game: no generic items (water, salt, oil); each dish hinges on its own signature ingredient
var FR={bazin:{need:['shaeer','lahm','tamatim'],sig:['shaeer'],ok:['batata','baid','basal']},
  shorba:{need:['shaeriya','lahm','tamatim'],sig:['shaeriya'],ok:['hummus','maadnous','basal']},
  sfenj:{need:['daqiq','khamira'],sig:['khamira'],ok:['sukkar','asal','baid']},
  maqroud:{need:['smid','tamr','asal'],sig:['tamr','smid'],ok:['sukkar']},
  bureek:{need:['waraq','lahm','baid','maadnous'],sig:['waraq'],ok:['basal']},
  couscous:{need:['kuskus','lahm','tamatim','hummus'],sig:['kuskus'],ok:['basal','batata']},
  mubattan:{need:['batata','lahm','baid','daqiq','bqsmat'],sig:['bqsmat','batata'],ok:['basal','maadnous']}};
var FRIDGE_ING={};Object.keys(FR).forEach(function(k){FRIDGE_ING[k]=FR[k].need;});window.__FI=FRIDGE_ING;window.__FR=FR;
var BIG={
  couscous:[{t:'chop',item:'basal',n:'قطّعي البصلة'},{t:'pick',need:['lahm','tamatim','hummus','zeit'],n:'حطي مكونات المرقة في الطنجرة',into:'pot'},{t:'stir',n:'حرّكي المرقة: دوّري صبعك'},
    {t:'pick',need:['kuskus'],n:'عبّي الكسكاس',into:'steamer'},{t:'place',n:'ركّبي الكسكاس فوق الطنجرة'},{t:'wait',n:'خليه يتبخّر',dur:4}],
  mubattan:[{t:'chop',item:'batata',n:'قطّعي البطاطا شرائح'},{t:'pick',need:['lahm','basal','maadnous'],n:'حضّري الحشوة',into:'bowl'},{t:'coat',n:'غطّسي الشريحة قبل القلي'},{t:'fry',n:'اقليها في الزيت'}]
};
// one clearly-wrong ingredient per round (never something that can go in the dish)
var DECOY={bazin:['kakao','sukkar','mouz','nutella','frawla','rozz'],shorba:['kakao','sukkar','mouz','nutella','frawla','tamr'],
  sfenj:['tamatim','lahm','basal','filfil','kakao','nutella'],maqroud:['lahm','tamatim','basal','filfil','mouz','shaeriya'],
  bureek:['nutella','kakao','mouz','frawla','sukkar','tamr'],couscous:['mouz','nutella','frawla','kakao','sukkar'],
  mubattan:['mouz','nutella','frawla','kakao','tamr'],coat:['sukkar','kakao','nutella','asal']};
var GUESTS=['hajja','salem','maryam','salma','ali','khala'];
var STAGES=[
  {id:1,n:'عزومة البيت',seats:2,guests:5,dishes:['bazin'],st:['pot'],pat:42,orderMax:1,goals:[50,80,110],chars:['hajja','salem','maryam','salma','ali'],newd:'bazin'},
  {id:2,n:'غدا الجمعة',seats:3,guests:8,dishes:['bazin','shorba','water'],st:['pot','pot','water'],pat:46,orderMax:2,goals:[110,160,210],chars:GUESTS,newd:'shorba'},
  {id:3,n:'قعدة العشية',seats:3,guests:9,dishes:['bazin','shorba','sfenj','water','tea'],st:['pot','pot','pan','water','tea'],pat:48,orderMax:2,goals:[110,170,220],chars:GUESTS,newd:'sfenj',news:'وماكينة الشاهي'},
  {id:4,n:'فطور رمضان',seats:3,guests:10,dishes:['bazin','shorba','sfenj','maqroud','water','tea'],st:['pot','pot','pan','water','tea'],pat:48,orderMax:2,goals:[175,250,305],chars:GUESTS,newd:'maqroud',vip:[['hamat','couscous']]},
  {id:5,n:'عزومة الجيران',seats:4,guests:11,dishes:['bazin','shorba','sfenj','maqroud','bureek','water','tea'],st:['pot','pot','pan','pan','water','tea'],pat:48,orderMax:2,goals:[165,235,285],chars:GUESTS,newd:'bureek',vip:[['khal','mubattan']]},
  {id:6,n:'عزومة العيد',seats:4,guests:12,dishes:['bazin','shorba','sfenj','maqroud','bureek','water','tea'],st:['pot','pot','pan','pan','water','tea'],pat:46,orderMax:2,goals:[180,260,315],chars:GUESTS,vip:[['hamat','couscous']]},
  {id:7,n:'الخطوبة',seats:4,guests:13,dishes:['bazin','shorba','sfenj','maqroud','bureek','water','tea'],st:['pot','pot','pan','pan','water','tea'],pat:44,orderMax:2,goals:[210,300,360],chars:GUESTS,vip:[['khal','mubattan'],['hamat','couscous']]},
  {id:8,n:'العرس الليبي',seats:4,guests:14,dishes:['bazin','shorba','sfenj','maqroud','bureek','water','tea'],st:['pot','pot','pan','pan','water','tea'],pat:42,orderMax:2,goals:[320,450,550],chars:GUESTS,groom:1,vip:[['hamat','couscous'],['bride','mubattan']]}
];
var UPG=[
  {k:'pot',n:'طنجرة أسرع',d:'الطبخ والقلي أسرع 12% في كل درجة',cost:[150,400,900]},
  {k:'counter',n:'طاولة التقديم',d:'تشيلي صحون أكثر: 2 ثم 3 ثم 4 ثم 5',cost:[200,500,1100]},
  {k:'incense',n:'البخور',d:'صبر الضيوف أطول 12% في كل درجة',cost:[180,450,900]},
  {k:'water',n:'ماكينة المية',d:'طاستين ثم ثلاثة مع بعض',cost:[120,350],need:2},
  {k:'tea',n:'ماكينة الشاهي',d:'كاسين ثم ثلاثة مع بعض',cost:[180,450],need:3}
];
var TITLES=[[0,'مبتدئة'],[300,'طبّاخة'],[1000,'شاطرة'],[2500,'معلّمة'],[6000,'أستاذة المطبخ']];

// ---------- save ----------
var SK='azaem-v1',S;
function load(){try{S=JSON.parse(localStorage.getItem(SK))||null;}catch(e){S=null;}
  if(!S)S={coins:0,points:0,stars:{},up:{},snd:1};['pot','counter','incense','water','tea'].forEach(function(k){if(S.up[k]==null)S.up[k]=0;});}
function save(){try{localStorage.setItem(SK,JSON.stringify(S));}catch(e){}}
function title(){var t=TITLES[0][1];TITLES.forEach(function(x){if(S.points>=x[0])t=x[1];});return t;}
function unlocked(i){return i===0||(S.stars[STAGES[i-1].id]||0)>0;}
load();

// ---------- sound ----------
var AC=null;
function beep(f,d,type,v){if(!S.snd)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';o.frequency.value=f;g.gain.value=v||.08;o.connect(g);g.connect(AC.destination);var t=AC.currentTime;g.gain.exponentialRampToValueAtTime(.0001,t+(d||.15));o.start(t);o.stop(t+(d||.15));}catch(e){}}
var SNDK=['tap','ok','bad','chop','boil','sizzle','steam','pour','ready','plate','coin','trash','steamer','burnt','win','lose'],SVOL={zag:.95,tap:.5,ok:.6,bad:.6,chop:.8,boil:.35,sizzle:.3,steam:.5,pour:.6,ready:.7,plate:.7,coin:.6,trash:.7,steamer:.7,burnt:.7,win:.75,lose:.7},SLAST={},SLOOP={};
function snd(k){if(window.__sndLog)window.__sndLog.push(k);if(!S.snd)return;var G=window.__G;if(!G||!G.cache.audio.exists(k))return;var now=Date.now();if(SLAST[k]&&now-SLAST[k]<90)return;SLAST[k]=now;try{G.sound.play(k,{volume:SVOL[k]||.6});}catch(e){}}
function sloop(k,on){var G=window.__G;if(!G||!G.cache.audio.exists(k))return;on=on&&!!S.snd;var o=SLOOP[k];
  if(window.__sndLog&&!!on!==!!o)window.__sndLog.push((on?'loop+':'loop-')+k);
  if(on&&!o){try{SLOOP[k]=G.sound.add(k,{loop:true,volume:SVOL[k]});SLOOP[k].play();}catch(e){}}
  else if(!on&&o){try{o.stop();o.destroy();}catch(e){}SLOOP[k]=null;}}
window.__SNDK=SNDK;var MUS=null;
function music(on){var G=window.__G;if(!G||!G.cache.audio.exists('mstart'))return;on=on&&!!S.snd;
  if(on){if(MUS&&MUS.isPlaying)return;if(!MUS)MUS=G.sound.add('mstart',{loop:true,volume:.55});MUS.setVolume(.55);MUS.play();}
  else if(MUS&&MUS.isPlaying){var m=MUS,sc=G.scene.getScenes(true)[0];if(sc){sc.tweens.add({targets:m,volume:0,duration:500,onComplete:function(){m.stop();}});}else m.stop();}}
window.__music=function(){return MUS?{playing:MUS.isPlaying,vol:MUS.volume}:null;};function sloopsOff(){Object.keys(SLOOP).forEach(function(k){sloop(k,false);});}
var SFX={tap:function(){},ok:function(){snd('ok');},bad:function(){snd('bad');},coin:function(){snd('coin');},done:function(){snd('ready');},win:function(){snd('win');},lose:function(){snd('lose');}};

// ---------- helpers ----------
function T(sc,x,y,s,size,color,weight,opt){
  var o={fontFamily:FONT,fontSize:size+'px',color:color||COL.ink,fontStyle:weight||'800',rtl:!window.EN_ON,align:'center'};
  if(opt)for(var k in opt)o[k]=opt[k];
  var t=sc.add.text(x,y,s,o).setOrigin(.5);return t;}
function btn(sc,x,y,w,h,label,fill,tc,cb,size){
  var c=sc.add.container(x,y),g=sc.add.graphics();
  g.fillStyle(0x000000,.18).fillRoundedRect(-w/2,-h/2+7,w,h,h/2.6);
  g.fillStyle(Phaser.Display.Color.HexStringToColor(fill).color,1).fillRoundedRect(-w/2,-h/2,w,h,h/2.6);
  g.fillStyle(0xffffff,.18).fillRoundedRect(-w/2+8,-h/2+5,w-16,h*.36,h/4);
  var t=T(sc,0,-2,label,size||Math.round(h*.42),tc||'#fff');
  c.add([g,t]);c.setSize(w,h).setInteractive({useHandCursor:true});
  c.on('pointerdown',function(){c.setScale(.95);});c.on('pointerout',function(){c.setScale(1);});
  c.on('pointerup',function(){c.setScale(1);SFX.tap();cb&&cb();});
  c.label=t;return c;}
function panel(sc,x,y,w,h,fill,alpha){var g=sc.add.graphics();g.fillStyle(0x000000,.2).fillRoundedRect(x-w/2,y-h/2+8,w,h,26);g.fillStyle(Phaser.Display.Color.HexStringToColor(fill||COL.cream).color,alpha||1).fillRoundedRect(x-w/2,y-h/2,w,h,26);return g;}
function toast(sc,x,y,s,color){var t=T(sc,x,y,s,34,'#fff','800',{stroke:color||'#b3202a',strokeThickness:10});t.setDepth(900);sc.tweens.add({targets:t,y:y-70,alpha:0,duration:1100,ease:'Cubic.easeOut',onComplete:function(){t.destroy();}});return t;}
function coinHud(sc){
  var c=sc.add.container(W-100,62-OFF).setDepth(800),g=sc.add.graphics();
  g.fillStyle(0x14262a,.85).fillRoundedRect(-84,-30,168,60,30);c.add(g);
  c.add(sc.add.image(52,0,'coin').setDisplaySize(46,46));
  var t=T(sc,-14,-2,String(S.coins),30,'#fff');c.add(t);c.t=t;return c;}
function fadeTo(sc,key,data){sc.tweens.add({targets:sc.cameras.main,zoom:1.04,duration:220});sc.cameras.main.fadeOut(220,20,38,42);sc.cameras.main.once('camerafadeoutcomplete',function(){sc.scene.start(key,data);});}
function flyArc(sc,obj,x,y,dur,cb,lift){var sx=obj.x,sy=obj.y,cx=(sx+x)/2,cy=Math.min(sy,y)-(lift||160);
  sc.tweens.addCounter({from:0,to:1,duration:dur,ease:'Sine.easeInOut',onUpdate:function(t){var v=t.getValue(),u=1-v;obj.x=u*u*sx+2*u*v*cx+v*v*x;obj.y=u*u*sy+2*u*v*cy+v*v*y;},onComplete:cb});}
function burst(sc,x,y,tint,n,tex){var e=sc.add.particles(x,y,tex||'spark',{speed:{min:120,max:320},angle:{min:0,max:360},scale:{start:.9,end:0},lifespan:650,quantity:n||14,tint:tint||[0xffcf4a,0xffffff,0xffe08a],emitting:false});e.setDepth(980);e.explode(n||14);sc.time.delayedCall(900,function(){e.destroy();});}
function coinRain(sc,x,y,hud,n){for(var i=0;i<(n||6);i++)(function(i){var c=sc.add.image(x+Phaser.Math.Between(-30,30),y,'coin').setDisplaySize(40,40).setDepth(990);
  sc.tweens.add({targets:c,y:y-Phaser.Math.Between(40,90),x:c.x+Phaser.Math.Between(-60,60),duration:260,ease:'Cubic.easeOut',delay:i*45,onComplete:function(){flyArc(sc,c,hud.x,hud.y,420+i*30,function(){c.destroy();SFX.coin();sc.tweens.add({targets:hud,scale:1.15,yoyo:true,duration:90});},-60);}});})(i);}
function confetti(sc,x,y){var e=sc.add.particles(x,y,'conf',{speed:{min:250,max:620},angle:{min:220,max:320},gravityY:700,rotate:{min:0,max:360},scale:{min:.8,max:1.6},lifespan:2200,quantity:60,tint:[0xe8434f,0xffcf4a,0x3fae62,0x2f7fc4,0xffffff,0xff8fb1],emitting:false});e.setDepth(970);e.explode(70);sc.time.delayedCall(2400,function(){e.destroy();});}
function popIn(sc,objs,delay,step){objs.forEach(function(o,i){var s=o.scaleX;o.setScale(0);sc.tweens.add({targets:o,scale:s,duration:380,delay:(delay||0)+i*(step||90),ease:'Back.easeOut'});});}
function slideIn(sc,objs,dx,delay,step){objs.forEach(function(o,i){var x=o.x;o.x=x+dx;o.alpha=0;sc.tweens.add({targets:o,x:x,alpha:1,duration:420,delay:(delay||0)+i*(step||90),ease:'Back.easeOut'});});}
function helpBtn(sc,x,y,before){var c=sc.add.container(x,y),g=sc.add.graphics();g.fillStyle(0x000000,.2).fillCircle(0,5,34);g.fillStyle(0xffcf4a,1).fillCircle(0,0,34);g.lineStyle(4,0xffffff,1).strokeCircle(0,0,34);c.add(g);c.add(T(sc,0,-2,'؟',40,COL.ink));
  c.setSize(76,76).setInteractive({useHandCursor:true});c.on('pointerup',function(){var after=before&&before();if(after===false)return;SFX.tap();helpOverlay(sc,after);});return c;}
function helpOverlay(sc,onClose){var c=sc.add.container(0,0).setDepth(1300),cy=H/2;
  c.add(sc.add.rectangle(W/2,H/2,W,H+2*OFF,0x000000,.62).setInteractive());c.add(panel(sc,W/2,cy,640,860));
  var I=function(k,x,y,sz){var o=sc.add.image(x,y,k);if(sz)o.setDisplaySize(sz[0],sz[1]);return o;};
  var pages=[
    {t:'اطبخي',s:'اضغطي على الطنجرة أو الطاوة، واختاري مكونات الطبق. وحدة من المكونات غلط.',a:function(p){p.add(I('pot',W/2,cy-150,[240,183]));p.add(I('i_shaeer',W/2-205,cy-230,[140,131]));p.add(I('i_ma',W/2+205,cy-230,[140,131]));p.add(I('i_milh',W/2-200,cy-80,[130,121]));var k=I('i_kakao',W/2+200,cy-80,[130,121]);p.add(k);var x=sc.add.graphics();x.lineStyle(9,0xe8434f,1).lineBetween(W/2+150,cy-130,W/2+250,cy-30).lineBetween(W/2+250,cy-130,W/2+150,cy-30);p.add(x);}},
    {t:'طلّعيه في وقته',s:'لما تكمل الحلقة اضغطي عليه يمشي لطاولة التقديم. الطاوة لو خليتيها تتحرق.',a:function(p){p.add(I('pan',W/2,cy-140,[300,151]));var r=sc.add.graphics();r.lineStyle(14,0x3fae62,1).strokeCircle(W/2,cy-250,46);p.add(r);p.add(T(sc,W/2,cy-60,'جاهز!',34,'#2b8a4a'));}},
    {t:'قدّمي للضيف',s:'اضغطي على الصحن، يمشي للضيف اللي طالبه. قدّمي قبل ما يخلص شريط الصبر.',a:function(p){p.add(I('c_hajja_happy',W/2+130,cy-150,[190,224]));p.add(I('d_bazin',W/2-150,cy-110,[180,111]));var b=sc.add.graphics();b.fillStyle(0xe2ddd2,1).fillRoundedRect(W/2+60,cy-30,140,16,8).fillStyle(0x3fae62,1).fillRoundedRect(W/2+60,cy-30,90,16,8);p.add(b);p.add(T(sc,W/2-10,cy-170,'←',60,COL.acc));}},
    {t:'سلة القمامة',s:'الصحن اللي ما حد يبيه اسحبيه للقمامة، باش تفضى الطاولة.',a:function(p){p.add(I('d_shorba',W/2+130,cy-150,[180,111]));p.add(I('trash',W/2-140,cy-150,[130,151]));p.add(T(sc,W/2,cy-160,'←',60,COL.acc));}},
    {t:'الضيف المهم',s:'الضيف اللي فوقه تاج يطلب طبق كبير. اضغطي «اطبخي» وطبخيه خطوة بخطوة في المطبخ.',a:function(p){p.add(I('c_hamat_happy',W/2+120,cy-140,[190,224]));p.add(I('crown',W/2+120,cy-270,[80,62]));p.add(I('kaskas',W/2-130,cy-140,[200,207]));}},
    {t:'المتجر',s:'البقشيش تشري بيه تطويرات: طنجرة أسرع، طاولة أكبر، وماكينات المية والشاهي.',a:function(p){p.add(I('shop',W/2,cy-170,[200,200]));for(var i=0;i<4;i++)p.add(I('coin',W/2-150+i*100,cy-40,[60,60]));}}
  ],i=0,pc=sc.add.container(0,0);c.add(pc);var dots=sc.add.graphics();c.add(dots);
  var close=function(){c.destroy(true);if(onClose)onClose();};
  var nx=btn(sc,W/2+(window.EN_ON?150:-150),cy+340,250,88,'التالي',COL.acc,'#fff',function(){if(i<pages.length-1){i++;show();}else close();},32);
  var pv=btn(sc,W/2-(window.EN_ON?150:-150),cy+340,250,88,'السابق','#8a7a5a','#fff',function(){if(i>0){i--;show();}},32);
  c.add([nx,pv]);c.add(btn(sc,W/2-260,cy-370,70,64,'✕','#c9c2b4','#5a5040',close,30));
  function show(){pc.removeAll(true);var p=pages[i];pc.add(T(sc,W/2,cy-360,p.t,40,COL.ink));p.a(pc);
    pc.add(T(sc,W/2,cy+110,p.s,29,'#3d4a4c','700',{wordWrap:{width:540,useAdvancedWrap:true}}));
    dots.clear();for(var k=0;k<pages.length;k++)dots.fillStyle(k===i?0xe8434f:0xd6cfc0,1).fillCircle(W/2+((pages.length-1)/2-k)*30,cy+262,9);
    nx.label.setText(i===pages.length-1?'يلّا نلعبوا':'التالي');pv.setAlpha(i?1:.4);}
  show();return c;}
function svg64(s){return 'data:image/svg+xml;base64,'+btoa(unescape(encodeURIComponent(s)));}

// ---------- Boot ----------
var Boot=new Phaser.Class({Extends:Phaser.Scene,initialize:function(){Phaser.Scene.call(this,{key:'Boot'});},
  preload:function(){
    var sc=this,ld=function(k,s,w,h){sc.load.svg(k,svg64(s),{width:w,height:h});};
    var bar=this.add.graphics(),txt=T(this,W/2,H/2-60,'عزومات ليبية',54,'#fff');
    this.load.on('progress',function(p){bar.clear().fillStyle(0xffffff,.25).fillRoundedRect(160,H/2,400,22,11).fillStyle(0xffcf4a,1).fillRoundedRect(160,H/2,400*p,22,11);});
    ld('room',A.room(),720,1280);
    Object.keys(A.CH).forEach(function(k){['normal','happy','angry'].forEach(function(e){ld('c_'+k+'_'+e,A.charSVG(k,e),300,354);});});
    Object.keys(A.DN).forEach(function(k){ld('d_'+k,A.dishSVG(k),210,129);});
    Object.keys(A.ING).forEach(function(k){ld('i_'+k,A.ingSVG(k),180,168);});
    ld('pot',A.pot(),240,183);ld('trash',A.trash(),130,151);ld('coin',A.coin(),90,90);
    ld('star1',A.star(1),90,90);ld('star0',A.star(0),90,90);
    [1,2,3].forEach(function(n){ld('mw'+n,A.machine('water',n),180,223);ld('mt'+n,A.machine('tea',n),180,223);});
    ld('pan',A.pan(),228,115);
    Object.keys(A.CH).forEach(function(k){if(k==='cook')return;['normal','happy','angry'].forEach(function(e){ld('f_'+k+'_'+e,A.charFull(k,e,'stand'),210,449);});ld('f_'+k+'_wA',A.charFull(k,'normal','walkA'),210,449);ld('f_'+k+'_wB',A.charFull(k,'normal','walkB'),210,449);});
    ld('fridge',A.fridgeOpen(),540,730);
    [2,3,4,5].forEach(function(n){ld('ltab'+n,A.libTable(n),80*n+60,160);});
    ld('tdcounter',A.tdCounter(760),720,760);ld('tdflame',A.tdFlame(),140,140);
    [1,2,3,4].forEach(function(n){var s=A.tdStove(n);ld('tdstove'+n,s.svg,s.w,310);});
    (function(){var dots=function(c,pts,r){return pts.map(function(p){return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+r+'" fill="'+c+'"/>';}).join('');};
      ld('tp_idle',A.tdPot('#9fb3c2','<circle cx="80" cy="80" r="44" fill="#b8cad6" opacity=".6"/>'),160,170);
      ld('tp_bazin',A.tdPot('#c8401e','<circle cx="80" cy="80" r="50" fill="#d9542a"/><ellipse cx="80" cy="78" rx="30" ry="28" fill="#e9cd94"/><ellipse cx="72" cy="70" rx="12" ry="8" fill="#f7e4b8"/>'+dots('#f2c14e',[[46,96],[114,94],[60,118]],5)+dots('#7a3a12',[[104,62],[50,60]],6)),160,170);
      ld('tp_shorba',A.tdPot('#c4471f','<circle cx="80" cy="80" r="50" fill="#e2602f" opacity=".5"/>'+dots('#7a3a12',[[60,70],[98,62],[82,100],[106,96]],7)+dots('#f2deb0',[[70,90],[92,80],[56,102],[110,76],[84,58]],3)+dots('#3f8f3a',[[66,58],[100,108],[50,84]],3.5)),160,170);
      var oil='<circle cx="80" cy="80" r="52" fill="#d9a63a" opacity=".55"/>';
      ld('tn_idle',A.tdPan(oil),190,190);
      ld('tn_sfenj',A.tdPan(oil+[[60,64],[100,66],[80,100]].map(function(q){return '<circle cx="'+q[0]+'" cy="'+q[1]+'" r="19" fill="#d8923a"/><circle cx="'+q[0]+'" cy="'+q[1]+'" r="7" fill="#7a5a1e"/><circle cx="'+(q[0]-6)+'" cy="'+(q[1]-6)+'" r="4" fill="#f3c46a"/>';}).join('')),190,190);
      ld('tn_maqroud',A.tdPan(oil+[[56,66],[86,58],[104,86],[72,96],[94,110]].map(function(q){return '<path d="M'+(q[0]-14)+' '+q[1]+' L'+q[0]+' '+(q[1]-10)+' L'+(q[0]+14)+' '+q[1]+' L'+q[0]+' '+(q[1]+10)+'Z" fill="#b8641c" stroke="#7a3a0c" stroke-width="2"/><circle cx="'+q[0]+'" cy="'+q[1]+'" r="3" fill="#5a2a08"/>';}).join('')),190,190);
      ld('tn_bureek',A.tdPan(oil+[[58,62,20],[100,70,-15],[76,102,10]].map(function(q){return '<g transform="rotate('+q[2]+' '+q[0]+' '+q[1]+')"><rect x="'+(q[0]-24)+'" y="'+(q[1]-9)+'" width="48" height="18" rx="9" fill="#e0a64a" stroke="#9a5a14" stroke-width="2"/><path d="M'+(q[0]-10)+' '+(q[1]-9)+' L'+(q[0]-10)+' '+(q[1]+9)+' M'+(q[0]+8)+' '+(q[1]-9)+' L'+(q[0]+8)+' '+(q[1]+9)+'" stroke="#b8741c" stroke-width="2"/></g>';}).join('')),190,190);
      ['water','tea'].forEach(function(k){[1,2,3].forEach(function(n){ld('tm_'+k+n,A.tdMachine(k,n),160,200);});[2,3].forEach(function(n){ld('tray_'+k+n,A.tdTray(n,k),200,116);});});
    })();ld('crown',A.crown(),96,75);ld('knife',A.knife(),240,60);ld('spoon',A.spoon(),60,220);ld('kaskas',A.kaskas(),240,249);
    ld('shop',A.shopIcon(),160,160);SNDK.forEach(function(k){sc.load.audio(k,'sfx/'+k+'.mp3');});sc.load.audio('zag','sfx/zag.mp3');ld('kback',A.kitchenBG('back'),720,1280);ld('kfront',A.kitchenBG('front'),720,1280);ld('flame',A.flame(),210,60);ld('board',A.board(),510,225);
    ld('chop_basal',A.onionHalf(),300,255);ld('chop_batata',A.potatoHalf(),300,255);ld('ring',A.onionRing(),135,75);ld('pslice',A.potatoSlice(true),210,75);ld('pslice2',A.potatoSlice(false),210,75);
    ld('steamer',A.steamer(),240,120);ld('steamerF',A.steamer(1),240,120);ld('hand',A.hand(),120,149);
    [['daqiq','#f8f5ef','<ellipse cx="64" cy="34" rx="20" ry="5" fill="#fff"/>'],['baid','#ffcf4a','<ellipse cx="70" cy="35" rx="16" ry="6" fill="#f4a72c"/><ellipse cx="100" cy="33" rx="12" ry="5" fill="#f4a72c"/>'],['bqsmat','#c98a3a','<circle cx="50" cy="32" r="3" fill="#8a5a1e"/><circle cx="90" cy="38" r="3" fill="#8a5a1e"/><circle cx="110" cy="30" r="2.5" fill="#f0c878"/><circle cx="70" cy="40" r="2.5" fill="#f0c878"/>'],['sukkar','#ffffff','<circle cx="60" cy="32" r="2" fill="#cfe3f2"/><circle cx="96" cy="38" r="2" fill="#cfe3f2"/><circle cx="80" cy="30" r="1.6" fill="#cfe3f2"/>'],['empty','#e3e6ea',''],['fill','#8a4a2a','<circle cx="56" cy="34" r="4" fill="#3fae62"/><circle cx="96" cy="38" r="4" fill="#3fae62"/><circle cx="80" cy="30" r="3" fill="#f6edd9"/>']].forEach(function(o){ld('bw_'+o[0],A.bowl(o[1],o[2]),240,150);});ld('incense',A.incense(),120,120);ld('counterIcon',A.counterIcon(),160,104);
  },
  create:function(){var sc=this;var go=function(){sc.scene.start('Splash');};
    var gg=this.make.graphics({add:false});gg.fillStyle(0xffffff,1).fillCircle(8,8,8);gg.generateTexture('dot',16,16);gg.clear();
    gg.fillStyle(0xffffff,1).fillRect(0,0,14,8);gg.generateTexture('conf',14,8);gg.clear();
    gg.fillStyle(0xffffff,1);gg.beginPath();for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,rr=i%2?7:16;gg.lineTo(16+Math.cos(a)*rr,16+Math.sin(a)*rr);}gg.closePath();gg.fillPath();gg.generateTexture('spark',32,32);gg.destroy();
    if(document.fonts&&document.fonts.load)Promise.all([document.fonts.load('800 40px Cairo'),document.fonts.load('600 30px Cairo')]).then(go,go);else go();}
});

// ---------- Splash ----------
var Splash=new Phaser.Class({Extends:Phaser.Scene,initialize:function(){Phaser.Scene.call(this,{key:'Splash'});},
  create:function(){var sc=this;fit(this,'#0b4f55');
    this.add.image(W/2,H/2,'room');
    this.add.rectangle(W/2,H/2,W,H+2*OFF,0x0d5c63,.82);
    var glow=this.add.circle(W/2,520,250,0xffcf4a,.18);
    this.tweens.add({targets:glow,scale:1.08,yoyo:true,repeat:-1,duration:1600,ease:'Sine.easeInOut'});
    var rays=this.add.graphics();rays.fillStyle(0xffcf4a,.12);for(var i=0;i<12;i++){var a=i*Math.PI/6;rays.fillTriangle(0,0,Math.cos(a-.12)*700,Math.sin(a-.12)*700,Math.cos(a+.12)*700,Math.sin(a+.12)*700);}
    rays.setPosition(W/2,540);this.tweens.add({targets:rays,angle:360,duration:30000,repeat:-1});
    var cook=this.add.image(W/2,1500,'c_cook_happy').setScale(1.45);
    this.tweens.add({targets:cook,y:560,duration:900,ease:'Back.easeOut',onComplete:function(){sc.tweens.add({targets:cook,y:545,yoyo:true,repeat:-1,duration:1300,ease:'Sine.easeInOut'});
      sc.time.addEvent({delay:2600,loop:true,callback:function(){cook.setTexture('c_cook_normal');sc.time.delayedCall(1400,function(){cook.setTexture('c_cook_happy');});}});}});
    var g1=this.add.image(-200,860,'c_salem_happy').setScale(.7),g2=this.add.image(W+200,860,'c_hajja_happy').setScale(.7),g3=this.add.image(W/2+170,1500,'c_bride_happy').setScale(.55);
    this.tweens.add({targets:g1,x:150,duration:700,delay:700,ease:'Back.easeOut'});this.tweens.add({targets:g2,x:570,duration:700,delay:850,ease:'Back.easeOut'});
    [g1,g2].forEach(function(g,i){sc.tweens.add({targets:g,y:850,yoyo:true,repeat:-1,duration:1100+i*200,delay:1600,ease:'Sine.easeInOut'});});
    var tt=T(this,W/2,-100,'عزومات ليبية',78,'#fff','800',{stroke:'#0a3d42',strokeThickness:10});
    this.tweens.add({targets:tt,y:190,duration:800,delay:300,ease:'Bounce.easeOut'});
    var sub=T(this,W/2,270,'اطبخي، قدّمي، وجمّعي البقشيش',30,'#d8efec','600').setAlpha(0);this.tweens.add({targets:sub,alpha:1,delay:1100,duration:500});
    var steam=this.add.particles(W/2,700,'dot',{x:{min:-160,max:160},speedY:{min:-60,max:-30},scale:{start:.6,end:1.8},alpha:{start:.25,end:0},lifespan:2600,frequency:220});steam.setDepth(-1);
    var b=btn(this,W/2,1080,440,104,'اضغطي للبداية',COL.sun,'#3a2a00',function(){fadeTo(sc,'Menu');},40);
    b.setScale(0);this.tweens.add({targets:b,scale:1,delay:1300,duration:400,ease:'Back.easeOut',onComplete:function(){sc.tweens.add({targets:b,scale:1.05,yoyo:true,repeat:-1,duration:700});}});
    this.time.delayedCall(1200,function(){burst(sc,W/2,190,null,24);});music(true);
    this.cameras.main.fadeIn(300);
  }});

// ---------- Menu ----------
var Menu=new Phaser.Class({Extends:Phaser.Scene,initialize:function(){Phaser.Scene.call(this,{key:'Menu'});},
  create:function(){var sc=this;fit(this,'#f3e2c4');
    this.add.image(W/2,H/2,'room');this.add.rectangle(W/2,H/2,W,H+2*OFF,0xfff8ea,.55);
    var top=this.add.graphics();top.fillStyle(0x0d5c63,1).fillRect(0,-OFF,W,140+OFF);
    T(this,200,52-OFF,title(),36,COL.sun);T(this,200,98-OFF,S.points+' نقطة',24,'#d8efec','600');
    coinHud(this);
    var ck=this.add.image(W/2,430,'c_cook_happy').setScale(1.15);popIn(this,[ck],0);
    this.tweens.add({targets:ck,angle:{from:-3,to:3},yoyo:true,repeat:-1,duration:900,ease:'Sine.easeInOut'});
    var q=T(this,W/2,640,'وين نطبخوا اليوم؟',36,COL.ink);
    music(true);var b1=btn(this,W/2,770,520,124,'العزومات',COL.acc,'#fff',function(){music(false);fadeTo(sc,'Map');},52);
    var today=new Date().toISOString().slice(0,10),best=(S.daily&&S.daily.d===today)?S.daily.best:0;
    var d=btn(this,W/2,920,520,92,'عزومة اليوم · 90 ثانية'+(best?' · '+best:''),COL.teal,'#fff',function(){music(false);fadeTo(sc,'Feast',{daily:1});},30);
    var f=btn(this,W/2,1036,520,92,'لعبة التلاجة','#3f6fb0','#fff',function(){music(false);fadeTo(sc,'Fridge');},32);
    var rowY=Math.min(1180,1280+OFF-150),three=!IN_APP;
    var sb=btn(this,three?135:190,rowY,three?220:260,96,'المتجر',COL.teal,'#fff',function(){music(false);fadeTo(sc,'Shop',{back:'Menu'});},three?30:34);
    sb.label.setX(three?-24:-26);sb.add(this.add.image(three?66:78,-6,'shop').setDisplaySize(three?60:74,three?60:74));
    if(three)btn(this,W/2,rowY,200,96,'ثبّتيها','#3f6fb0','#fff',function(){installPanel(sc);},30);
    adOn(this);
    this.tweens.add({targets:b1,scale:1.04,yoyo:true,repeat:-1,duration:800,delay:900});
    slideIn(this,[q,b1,d,f,sb],-W,150,90);
    helpBtn(this,360,70-OFF,function(){return function(){};});
    var lg=btn(this,470,70-OFF,124,56,window.EN_ON?'عربي':'English','#ffffff','#0d5c63',function(){location.href=window.EN_ON?'../index.html':'en/index.html';},24);lg.setDepth(5);
    var s=btn(this,three?585:530,rowY,three?220:240,84,S.snd?'الصوت: شغال':'الصوت: طافي','#8a7a5a','#fff',function(){S.snd=S.snd?0:1;save();music(!!S.snd);s.label.setText(S.snd?'الصوت: شغال':'الصوت: طافي');},28);
    this.cameras.main.fadeIn(250);
  }});

// ---------- Map ----------
var MapS=new Phaser.Class({Extends:Phaser.Scene,initialize:function(){Phaser.Scene.call(this,{key:'Map'});},
  create:function(){var sc=this;fit(this,'#cfe9c9');
    this.add.rectangle(W/2,H/2,W,H+2*OFF,0xcfe9c9);
    var pts=[[180,1120],[520,1010],[330,880],[150,760],[380,640],[580,520],[360,400],[200,270]];
    var g=this.add.graphics(),i;
    var drawPath=function(p){g.clear();var segs=pts.length-1,upto=p*segs;g.lineStyle(56,0xe9d3a8,1);g.beginPath();g.moveTo(pts[0][0],pts[0][1]);
      for(var k=1;k<=Math.ceil(upto)&&k<pts.length;k++){var f=Math.min(1,upto-(k-1)),a=pts[k-1],b=pts[k];g.lineTo(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f);}g.strokePath();
      g.lineStyle(6,0xffffff,.8);for(k=0;k<segs&&k<upto;k++){var a2=pts[k],b2=pts[k+1];for(var t=.15;t<Math.min(1,upto-k);t+=.25){g.lineBetween(a2[0]+(b2[0]-a2[0])*t,a2[1]+(b2[1]-a2[1])*t,a2[0]+(b2[0]-a2[0])*(t+.08),a2[1]+(b2[1]-a2[1])*(t+.08));}}};
    this.tweens.addCounter({from:0,to:1,duration:1100,ease:'Sine.easeOut',onUpdate:function(t){drawPath(t.getValue());}});
    [[620,1180,60],[90,980,46],[640,760,52],[90,520,40],[620,300,50]].forEach(function(p){sc.add.circle(p[0],p[1],p[2],0x7cbf6a);sc.add.circle(p[0]-p[2]*.3,p[1]-p[2]*.3,p[2]*.4,0xa6dc8f);});
    STAGES.forEach(function(st,i){var p=pts[i],open=unlocked(i)&&!!st.seats,c=sc.add.container(p[0],p[1]);c.setScale(0);sc.tweens.add({targets:c,scale:1,delay:120*i,duration:360,ease:'Back.easeOut'});
      var gg=sc.add.graphics();gg.fillStyle(0x000000,.2).fillCircle(0,8,52);gg.fillStyle(open?0xe8434f:0xb9b4aa,1).fillCircle(0,0,52);gg.lineStyle(6,0xffffff,1).strokeCircle(0,0,52);c.add(gg);
      c.add(T(sc,0,-4,open?String(st.id):'🔒',open?42:30,'#fff'));
      c.add(T(sc,0,82,st.n,24,COL.ink,'800',{stroke:'#fff8ea',strokeThickness:6}));
      var s=S.stars[st.id]||0;if(open)for(var k=0;k<3;k++)c.add(sc.add.image(-34+k*34,-66,k<s?'star1':'star0').setDisplaySize(34,34));
      if(!st.seats)c.add(T(sc,0,112,'قريبًا',20,'#5a5040','600'));
      if(open){c.setSize(110,110).setInteractive({useHandCursor:true});c.on('pointerup',function(){SFX.tap();fadeTo(sc,'Intro',{i:i});});
        if(!(S.stars[st.id]))sc.tweens.add({targets:c,scale:1.1,yoyo:true,repeat:-1,duration:600,delay:120*i+400});}
    });
    var top=this.add.graphics();top.fillStyle(0x0d5c63,1).fillRect(0,-OFF,W,130+OFF);
    T(this,W/2,66-OFF,'العزومات',40,'#fff');coinHud(this);
    btn(this,100,66-OFF,150,70,'رجوع','#8a7a5a','#fff',function(){fadeTo(sc,'Menu');},28);
    this.cameras.main.fadeIn(250);
  }});

// ---------- Intro ----------
var Intro=new Phaser.Class({Extends:Phaser.Scene,initialize:function(){Phaser.Scene.call(this,{key:'Intro'});},
  create:function(d){var sc=this,st=STAGES[d.i];fit(this,'#3d4036');
    this.add.image(W/2,H/2,'room');this.add.rectangle(W/2,H/2,W,H+2*OFF,0x14262a,.6);
    panel(this,W/2,640,600,820);
    T(this,W/2,300,st.n,50,COL.ink);T(this,W/2,356,'العزومة '+st.id+' من 8',26,'#4d6064','600');
    var g=this.add.graphics();g.fillStyle(0xf1e3c8,1).fillRoundedRect(W/2-250,400,500,170,22);
    T(this,W/2,434,'هدف البقشيش',28,'#5a4630','800');
    st.goals.forEach(function(v,k){var x=W/2+150-k*150;for(var j=0;j<=k;j++)sc.add.image(x-((k)*18)+j*36,494,'star1').setDisplaySize(34,34);T(sc,x,540,String(v),30,COL.ink);});
    if(st.vip){var vc=st.vip[st.vip.length-1];T(this,W/2,620,'ضيف مهم يطلب طبخ كامل',28,COL.acc);
      var vi=this.add.image(W/2-90,730,'c_'+vc[0]+'_happy').setScale(.45);this.add.image(W/2+90,730,'d_'+vc[1]).setScale(.9);
      T(this,W/2,812,A.CH[vc[0]].name+' · '+DISH[vc[1]].n,30,COL.ink);}
    else{T(this,W/2,620,'طبق جديد',28,COL.acc);
    this.add.image(W/2,720,'d_'+st.newd).setScale(1.2);T(this,W/2,800,DISH[st.newd].n+(st.news?' '+st.news:''),32,COL.ink);}
    T(this,W/2,860,st.guests+' ضيوف · '+st.seats+' كراسي',26,'#4d6064','600');
    btn(this,W/2,960,400,100,'ابدئي',COL.acc,'#fff',function(){fadeTo(sc,'Feast',{i:d.i});},44);
    btn(this,W/2,1100,240,74,'رجوع','#8a7a5a','#fff',function(){fadeTo(sc,'Map');},28);
    this.cameras.main.fadeIn(250);
  }});

// ---------- Feast ----------
var Feast=new Phaser.Class({Extends:Phaser.Scene,initialize:function(){Phaser.Scene.call(this,{key:'Feast'});},
  create:function(d){
    var sc=this;fit(this,'#e9dcc4');this.daily=!!(d&&d.daily);
    if(this.daily){var won=STAGES.filter(function(x){return S.stars[x.id]>0;}).length,base=STAGES[Math.max(1,Math.min(7,won))];
      this.st=Object.assign({},base,{n:'عزومة اليوم: 90 ثانية',guests:80,vip:null});this.si=-1;this.timeLeft=90;}
    else{this.st=STAGES[d.i];this.si=d.i;}var st=this.st;
    this.earned=0;this.served=0;this.lost=0;this.queue=[];this.paused=false;this.over=false;
    var chars=Phaser.Utils.Array.Shuffle(st.chars.slice());
    var foods=st.dishes.filter(function(k){return k!=='water'&&k!=='tea';});
    for(var q=0;q<st.guests-(st.vip?st.vip.length:0)-(st.groom?1:0);q++){var n=1+(st.orderMax>1&&Math.random()<.45?1:0),o=[];
      o.push(Phaser.Utils.Array.GetRandom(foods));if(n>1)o.push(Phaser.Utils.Array.GetRandom(st.dishes));o.sort();this.queue.push({ch:chars[q%chars.length],order:o});}
    if(st.vip)st.vip.forEach(function(v,k){var at=Math.min(sc.queue.length,Math.round(sc.queue.length*(k+1)/(st.vip.length+1)));sc.queue.splice(at,0,{ch:v[0],order:[v[1]],vip:true});});
    if(st.groom){var go=[Phaser.Utils.Array.GetRandom(foods),'tea'].sort();this.queue.splice(Math.round(this.queue.length*.55),0,{ch:'groom',order:go,star:true});}
    this.patMul=1+.12*S.up.incense;this.speedMul=Math.pow(.88,S.up.pot);
    this.add.rectangle(W/2,-OFF/2,W,OFF+2,0xf3d6a8);this.add.image(W/2,H/2,'room');
    // seats
    this.seatX=st.seats===2?[230,490]:st.seats===3?[130,360,590]:[96,268,452,624];this.seats=[];
    // long low table in front of guests
    this.feetY=674;this.gH=st.seats===2?400:st.seats===3?390:370;
    // serving counter
    this.slots=2+S.up.counter;
    var cw=Math.min(560,130*this.slots+40),cx0=40;
    var tw=80*this.slots+60,tk=cw/tw;this.add.image(cx0,706-18*tk,'ltab'+this.slots).setOrigin(0,0).setDisplaySize(cw,160*tk).setDepth(60);
    this.slotX=[];for(var s=0;s<this.slots;s++)this.slotX.push(cx0+(70+80*s)*tk);
    this.plates=[];
    this.trash=this.add.image(650,740,'trash').setScale(.78).setDepth(61);
    // kitchen
    this.add.image(0,850,'tdcounter').setOrigin(0,0).setDisplaySize(W,Math.max(760,H+OFF-850+10)).setDepth(70);
    // stations
    this.stations=[];var ky=Math.round(OFF*.7);
    var cook=st.st.filter(function(k){return k==='pot'||k==='pan';}),mach=st.st.filter(function(k){return k==='water'||k==='tea';});
    var stv=A.tdStove(cook.length),K=1.18,sx=22,sy=905+ky;this.add.image(sx,sy,'tdstove'+cook.length).setOrigin(0,0).setDisplaySize(stv.w*K,310*K).setDepth(72);
    cook.forEach(function(kind,i){sc.makeStation(kind,sx+stv.pos[i][0]*K,sy+stv.pos[i][1]*K);});
    var mx=(cook.length>2?590:505);
    mach.forEach(function(kind,i){var m=sc.makeStation(kind,mx,(mach.length>1?(i?1185:965):1010)+ky);if(mach.length>1){m.c.setScale(.9);m.cs=.9;}});
    // HUD
    this.hud=coinHud(this);this.hud.t.setText(String(S.coins));
    var lg=this.add.graphics().setDepth(800);lg.fillStyle(0x14262a,.85).fillRoundedRect(130,32-OFF,250,60,30);
    this.left=T(this,255,60-OFF,'',26,'#fff').setDepth(801);this.updLeft();
    var pb=btn(this,62,62-OFF,84,64,'II','#8a7a5a','#fff',function(){sc.pause();},30);pb.setDepth(802);
    var hb=helpBtn(this,62,146-OFF,function(){if(sc.paused||sc.over||sc.big)return false;sc.paused=true;sc.tweens.pauseAll();return function(){sc.paused=false;sc.tweens.resumeAll();};});hb.setDepth(802);
    music(false);this.tut=(d.i===0&&!S.tut1)?{step:null}:null;this.events.once('shutdown',sloopsOff);
    this.title=T(this,W/2,140-OFF,st.n,30,'#fff','800',{stroke:'#0a3d42',strokeThickness:8}).setDepth(800);
    this.tweens.add({targets:this.title,alpha:0,delay:1800,duration:600});
    this.spawnT=1.2;this.cameras.main.fadeIn(250);
    this.input.on('dragstart',function(p,o){o.setDepth(950);o.dragged=false;});
    this.input.on('drag',function(p,o,x,y){if(Math.abs(x-o.input.dragStartX)+Math.abs(y-o.input.dragStartY)>14)o.dragged=true;o.x=x;o.y=y;});
    this.input.on('dragend',function(p,o){sc.plateDrop(o);});
  },
  updLeft:function(){if(this.daily){this.left.setText('الوقت '+Math.max(0,Math.ceil(this.timeLeft))+' · قدّمتي '+this.served);return;}var n=this.queue.length+this.seats.filter(function(x){return x;}).length;this.left.setText('الضيوف الباقيين: '+n);},
  makeStation:function(kind,x,y){
    var STNAME={pot:'طنجرة',pan:'طاوة',water:'مية',tea:'شاهي'};
    var sc=this,c=this.add.container(x,y).setDepth(80),st={kind:kind,c:c,state:'idle',t:0,dur:0,dish:null,q:1,cups:0};
    var mach=kind==='water'||kind==='tea',two=this.st.st.filter(function(k){return k==='water'||k==='tea';}).length>1;
    st.base=mach?1:.95;st.rr=mach?34:92;st.ry=mach?24:0;
    if(!mach){st.flame=this.add.image(0,0,'tdflame').setScale(1.05).setAlpha(0);c.add(st.flame);}
    if(kind==='pot'){st.img=this.add.image(0,0,'tp_idle').setOrigin(.5,80/170).setScale(st.base);c.add(st.img);}
    else if(kind==='pan'){st.img=this.add.image(0,0,'tn_idle').setOrigin(80/190,80/190).setScale(st.base);c.add(st.img);}
    else{st.img=this.add.image(0,0,'tm_'+kind+(1+(S.up[kind]||0))).setScale(st.base);c.add(st.img);}
    st.ring=this.add.graphics();c.add(st.ring);
    st.name=STNAME[kind];st.lbl=T(this,0,mach?118:104,st.name,22,'#fff','800',{stroke:'#3b2416',strokeThickness:6});c.add(st.lbl);
    st.badge=this.add.image(0,st.ry,'d_bazin').setScale(.6).setVisible(false);c.add(st.badge);
    st.smoke=this.add.particles(0,10,'dot',{x:{min:-40,max:40},speedY:{min:-80,max:-50},scale:{start:1,end:2.6},alpha:{start:.55,end:0},tint:0x333333,lifespan:1200,frequency:90,emitting:false});c.add(st.smoke);
    st.steam=[];st.pe=this.add.particles(0,-30,'dot',{x:{min:-40,max:40},speedY:{min:-70,max:-40},speedX:{min:-10,max:10},scale:{start:.8,end:2.2},alpha:{start:.5,end:0},lifespan:1300,frequency:140,emitting:false});c.add(st.pe);
    c.setSize(mach?160:190,mach?200:190).setInteractive({useHandCursor:true});
    c.on('pointerup',function(){if(!sc.paused&&!sc.over&&!sc.big)sc.tapStation(st);});
    this.stations.push(st);return st;},
  tapStation:function(st){
    var sc=this;
    if(st.state==='cook'){toast(this,st.c.x,st.c.y-120,'مازال يطيب','#8a5a00');SFX.bad();return;}
    if(st.state==='ready'){this.collect(st);return;}
    if(st.state==='burnt'){st.smoke.stop();st.state='idle';st.badge.setVisible(false).clearTint();st.img.clearTint();sc.potIdle(st);st.ring.clear();this.tweens.killTweensOf(st.c);st.c.setScale(st.cs||1);st.lbl.setText(st.name).setColor('#fff');
      S.coins=Math.max(0,S.coins-3);this.earned-=3;this.hud.t.setText(String(S.coins));toast(this,st.c.x,st.c.y-120,'-3','#6b4a1e');SFX.bad();return;}
    if(this.sheet)return;
    SFX.tap();
    if(st.kind==='water'||st.kind==='tea'){this.startCook(st,st.kind,1);return;}
    var opts=this.st.dishes.filter(function(k){return DISH[k].st===st.kind;});
    if(opts.length===1)this.openIng(st,opts[0]);else this.pickDish(st,opts);
  },
  closeSheet:function(){if(this.sheet){this.sheet.destroy(true);this.sheet=null;}},
  sheetBase:function(h,titleS){
    var sc=this,c=this.add.container(0,0).setDepth(1000);this.sheet=c;
    var dim=this.add.rectangle(W/2,H/2,W,H+2*OFF,0x000000,.45).setInteractive();dim.on('pointerup',function(){sc.closeSheet();});c.add(dim);
    var y0=H+OFF-h,g=this.add.graphics();g.fillStyle(0x000000,.2).fillRoundedRect(0,y0-8,W,h+40,36);g.fillStyle(0xfff8ea,1).fillRoundedRect(0,y0,W,h+40,36);
    g.fillStyle(0xd6cfc0,1).fillRoundedRect(W/2-40,y0+14,80,8,4);c.add(g);
    var blk=this.add.zone(W/2,y0+h/2,W,h).setInteractive();c.add(blk);
    c.add(T(this,W/2,y0+58,titleS,34,COL.ink));
    var x=btn(this,64,y0+58,76,62,'✕','#c9c2b4','#5a5040',function(){sc.closeSheet();},30);c.add(x);
    return y0;},
  pickDish:function(st,opts){
    var sc=this,y0=this.sheetBase(420,'شنو تطبخي؟');
    opts.forEach(function(k,i){var x=W/2+(i-(opts.length-1)/2)*260,cc=sc.add.container(x,y0+230);
      var g=sc.add.graphics();g.fillStyle(0xffffff,1).fillRoundedRect(-115,-120,230,240,24);g.lineStyle(3,0xe1d6c2,1).strokeRoundedRect(-115,-120,230,240,24);cc.add(g);
      cc.add(sc.add.image(0,-20,'d_'+k).setScale(.95));cc.add(T(sc,0,82,DISH[k].n,32,COL.ink));
      cc.setSize(230,240).setInteractive({useHandCursor:true});cc.on('pointerup',function(){SFX.tap();sc.closeSheet();sc.openIng(st,k);});
      sc.sheet.add(cc);});
  },
  openIng:function(st,dk){
    var sc=this,dish=DISH[dk],need=dish.ing.slice(),got=[],wrong=0;
    var pool=Phaser.Utils.Array.Shuffle(need.concat([Phaser.Utils.Array.GetRandom(DECOY[dk].filter(function(x){return need.indexOf(x)<0;}))]));
    var y0=this.sheetBase(pool.length>4?720:700,dish.n+': اختاري المكونات');
    var prog=T(this,W/2,y0+110,'0 من '+need.length,26,'#4d6064','600');this.sheet.add(prog);
    var perRow=pool.length>4?3:2;
    pool.forEach(function(id,i){var row=Math.floor(i/perRow),inRow=Math.min(perRow,pool.length-row*perRow),col=i%perRow,x=W/2+((inRow-1)/2-col)*210,y=y0+270+row*250;
      var cc=sc.add.container(x,y),g=sc.add.graphics();
      var draw=function(state){g.clear();g.fillStyle(0x000000,.12).fillRoundedRect(-95,-104,190,226,26);g.fillStyle(state==='ok'?0xdff3e4:0xffffff,1).fillRoundedRect(-95,-110,190,226,26);g.lineStyle(state==='bad'?6:3,state==='bad'?0xe8434f:(state==='ok'?0x3fae62:0xe1d6c2),1).strokeRoundedRect(-95,-110,190,226,26);};
      draw();cc.add(g);cc.add(sc.add.image(0,-22,'i_'+id).setScale(1.12));cc.add(T(sc,0,80,A.ING[id].n,28,COL.ink));
      cc.setSize(190,226).setInteractive({useHandCursor:true});
      cc.on('pointerup',function(){if(cc.done)return;
        if(need.indexOf(id)>=0){cc.done=1;got.push(id);draw('ok');SFX.ok();sc.tweens.add({targets:cc,scale:1.08,yoyo:true,duration:120});prog.setText(got.length+' من '+need.length);
          if(got.length===need.length){sc.time.delayedCall(250,function(){sc.closeSheet();sc.startCook(st,dk,Math.max(.4,1-.2*wrong));});}}
        else{wrong++;draw('bad');SFX.bad();sc.tweens.add({targets:cc,x:x+12,yoyo:true,repeat:3,duration:50,onComplete:function(){draw();}});toast(sc,x,y-90,'غلط!');}
      });
      sc.sheet.add(cc);});
  },
  startCook:function(st,dk,q){if(st.kind==='water'||st.kind==='tea')snd('pour');
    st.state='cook';st.dish=dk;st.q=q;st.t=0;st.dur=DISH[dk].t*(dk==='water'||dk==='tea'?1:this.speedMul);
    if(st.kind==='water'||st.kind==='tea'){st.badge.setTexture('d_'+dk).setVisible(true).clearTint().setScale(0);this.tweens.add({targets:st.badge,scale:.34,duration:300,ease:'Back.easeOut'});}
    else{st.img.setTexture((st.kind==='pot'?'tp_':'tn_')+dk);st.pe.start();st.flame.setAlpha(.9);this.tweens.add({targets:st.flame,alpha:.55,scale:1.1,yoyo:true,repeat:-1,duration:260});
      this.tweens.add({targets:st.img,scale:st.base*1.03,yoyo:true,repeat:-1,duration:420,ease:'Sine.easeInOut'});}
  },
  finishCook:function(st){
    st.state='ready';st.pe.stop();this.tweens.killTweensOf(st.img);st.img.setScale(st.base);st.burn=0;
    st.ring.clear().lineStyle(12,0x3fae62,1).strokeCircle(0,st.ry,st.rr);if(st.flame&&st.kind==='pot'){this.tweens.killTweensOf(st.flame);st.flame.setAlpha(0).setScale(1.05);}
    this.tweens.add({targets:st.c,scale:(st.cs||1)*1.06,yoyo:true,repeat:-1,duration:380});
    st.lbl.setText('جاهز!').setColor('#7dffa6');SFX.done();burst(this,st.c.x,st.c.y-60,null,12);
  },
  collect:function(st){
    var free=[];for(var i=0;i<this.slots;i++)if(!this.plates[i])free.push(i);
    if(!free.length){toast(this,st.c.x,st.c.y-130,'الطاولة مليانة');SFX.bad();return;}
    var n=(st.dish==='water'||st.dish==='tea')?Math.min(3,1+(S.up[st.dish]||0)):1;
    this.addPlate(st.dish,free[0],st.q,st.c.x,st.c.y-60,n);
    this.tweens.killTweensOf(st.c);st.c.setScale(st.cs||1);st.state='idle';st.badge.setVisible(false);st.ring.clear();this.potIdle(st);
    st.lbl.setText(st.name).setColor('#fff');SFX.tap();
  },
  potIdle:function(st){if(st.kind!=='pot'&&st.kind!=='pan')return;this.tweens.killTweensOf(st.img);this.tweens.killTweensOf(st.flame);st.flame.setAlpha(0).setScale(1.05);st.img.setTexture(st.kind==='pot'?'tp_idle':'tn_idle').setScale(st.base);},
  plateTex:function(c){var dk=c.dish,n=c.cups||1;if(n>1){c.pi.setTexture('tray_'+dk+n).setScale(.72);}else c.pi.setTexture('d_'+dk).setScale(dk==='water'||dk==='tea'?.62:.68);},
  addPlate:function(dk,i,q,fx,fy,cups){
    var sc=this,c=this.add.container(fx,fy).setDepth(500);c.dish=dk;c.cups=cups||1;
    c.pi=this.add.image(0,0,'d_'+dk);c.add(c.pi);this.plateTex(c);
    c.add(T(this,0,58,DISH[dk].n,22,'#fff','800',{stroke:'#3b2416',strokeThickness:6}));
    c.dish=dk;c.q=q;c.slot=i;this.plates[i]=c;
    c.setSize(140,120).setInteractive({useHandCursor:true,draggable:true});
    flyArc(this,c,this.slotX[i],676,460,function(){snd('plate');c.setDepth(100);c.homeX=c.x;c.homeY=c.y;sc.tweens.add({targets:c,scaleY:.9,yoyo:true,duration:90});},120);
  },
  plateDrop:function(c){
    var sc=this;if(this.paused||this.over||!c.dish)return;
    if(!c.dragged){c.x=c.homeX;c.y=c.homeY;c.setDepth(100);this.serve(c);return;}
    if(Phaser.Math.Distance.Between(c.x,c.y,this.trash.x,this.trash.y)<110){
      this.plates[c.slot]=null;snd('trash');this.tweens.add({targets:c,x:this.trash.x,y:this.trash.y,scale:.2,alpha:0,duration:260,onComplete:function(){c.destroy();}});
      this.tweens.add({targets:this.trash,angle:8,yoyo:true,repeat:2,duration:70});
      S.coins=Math.max(0,S.coins-3);this.earned-=3;this.hud.t.setText(String(S.coins));toast(this,this.trash.x,this.trash.y-90,'-3','#6b4a1e');return;}
    this.tweens.add({targets:c,x:c.homeX,y:c.homeY,duration:200,onComplete:function(){c.setDepth(100);}});
  },
  serve:function(c){
    var best=null;
    this.seats.forEach(function(g){if(!g||g.leaving)return;var idx=g.need.indexOf(c.dish);if(idx>=0&&(!best||g.p<best.p))best=g;});
    if(!best){toast(this,c.x,c.y-80,'ما حد طالبه');SFX.bad();this.tweens.add({targets:c,x:c.x+10,yoyo:true,repeat:3,duration:50});return;}
    var sc=this;
    if(c.cups>1){c.cups--;this.plateTex(c);var gl=this.add.image(c.x,c.y,'d_'+c.dish).setScale(.5).setDepth(600);
      best.need.splice(best.need.indexOf(c.dish),1);best.qs.push(c.q);best.inflight=(best.inflight||0)+1;this.tweens.add({targets:c,scaleY:.9,yoyo:true,duration:90});
      flyArc(this,gl,best.x,best.bubble.y,440,function(){best.inflight--;snd('plate');burst(sc,best.x,best.bubble.y,[0x3fae62,0xffffff],10,'dot');gl.destroy();sc.markServed(best,c.dish);},140);return;}
    this.plates[c.slot]=null;c.disableInteractive();c.setDepth(600);
    best.need.splice(best.need.indexOf(c.dish),1);best.qs.push(c.q);best.inflight=(best.inflight||0)+1;
    this.tweens.add({targets:c,scale:.55,duration:420});
    flyArc(this,c,best.x,best.bubble.y,440,function(){best.inflight--;snd('plate');burst(sc,best.x,best.bubble.y,[0x3fae62,0xffffff],10,'dot');c.destroy();sc.markServed(best,c.dish);},140);
    SFX.tap();
  },
  markServed:function(g,dk){
    if(g.leaving||!g.img||!g.img.scene)return;
    var icons=g.icons;for(var i=0;i<icons.length;i++){if(icons[i].dk===dk&&!icons[i].done){icons[i].done=1;icons[i].img.setAlpha(.35);icons[i].chk.setVisible(true);break;}}
    if(!g.need.length)this.guestDone(g);
  },
  dailyEnd:function(){var sc=this,today=new Date().toISOString().slice(0,10),e=Math.max(0,this.earned);
    if(!S.daily||S.daily.d!==today)S.daily={d:today,best:0};var rec=this.served>S.daily.best;if(rec)S.daily.best=this.served;S.points+=e;save();
    var c=this.add.container(0,0).setDepth(1300);c.add(this.add.rectangle(W/2,H/2,W,H+2*OFF,0x0d5c63,.88).setInteractive());
    c.add(panel(this,W/2,H/2,580,640));c.add(T(this,W/2,H/2-250,'خلص الوقت!',54,COL.ink));
    c.add(T(this,W/2,H/2-160,'قدّمتي',30,'#5a4630','600'));var n=T(this,W/2,H/2-90,'0',90,COL.ink);c.add(n);
    this.tweens.addCounter({from:0,to:this.served,duration:800,onUpdate:function(t){n.setText(String(Math.round(t.getValue())));}});
    c.add(T(this,W/2,H/2-20,'ضيف في 90 ثانية',28,'#5a4630','600'));
    c.add(T(this,W/2,H/2+50,rec?'رقم جديد لليوم!':'أحسن نتيجة اليوم: '+S.daily.best,32,rec?'#2b8a4a':'#5a4630'));
    c.add(T(this,W/2,H/2+105,'+'+e+' بقشيش',34,'#a86b0c'));
    c.add(btn(this,W/2,H/2+190,420,92,'عاودي',COL.acc,'#fff',function(){sc.scene.restart({daily:1});},38));
    c.add(btn(this,W/2,H/2+290,420,80,'القائمة','#8a7a5a','#fff',function(){fadeTo(sc,'Menu');},30));
    if(rec){SFX.win();confetti(this,W/2,-40);}else SFX.lose();},

  // ================= big cooking (VIP): full front-view kitchen =================
  openBig:function(g){
    var sc=this,dk=g.need[0];this.big={g:g,dk:dk,i:0,q:1,steps:BIG[dk],tut:!S.tutBig};g.cooking=true;SFX.ok();
    var b=this.big,c=this.add.container(0,0).setDepth(1100);b.c=c;
    c.add(this.add.rectangle(W/2,-OFF/2,W,OFF+4,0xf3dfbf));c.add(this.add.rectangle(W/2,H+OFF/2,W,OFF+4,0x9a6234));
    c.add(this.add.image(W/2,H/2,'kback'));
    b.cook=this.add.image(200,609,'c_cook_happy').setScale(1.07);c.add(b.cook);
    this.tweens.add({targets:b.cook,angle:{from:-1.2,to:1.2},yoyo:true,repeat:-1,duration:1200,ease:'Sine.easeInOut'});
    c.add(this.add.image(W/2,H/2,'kfront'));
    c.add(this.add.rectangle(W/2,H/2,W,H+2*OFF,0,0).setInteractive());
    b.flames=[460,600].map(function(x){var f=sc.add.image(x,754,'flame').setScale(1).setAlpha(0);c.add(f);return f;});
    b.scene=this.add.container(0,0);c.add(b.scene);
    b.work=this.add.container(0,0);c.add(b.work);
    var hd=this.add.graphics();hd.fillStyle(0x2b1c10,.9).fillRoundedRect(14,18-OFF,W-28,96,24);c.add(hd);
    c.add(this.add.image(W-62,66-OFF,'crown').setDisplaySize(62,48));
    c.add(T(this,W-108,64-OFF,DISH[dk].n,36,'#fff').setOrigin(1,.5));
    b.dots=this.add.graphics();c.add(b.dots);
    c.add(btn(this,66,66-OFF,84,64,'II','#8a7a5a','#fff',function(){sc.pause();},30));
    var chip=this.add.container(W-160,164-OFF),cg=this.add.graphics();cg.fillStyle(0x000000,.18).fillRoundedRect(-140,-30,280,68,34);cg.fillStyle(0xffffff,1).fillRoundedRect(-140,-36,280,68,34);chip.add(cg);
    chip.add(this.add.image(100,-4,'c_'+g.ch+'_happy').setDisplaySize(56,66));chip.add(T(this,-24,-2,A.CH[g.ch].name+' تستنى',24,COL.ink));c.add(chip);
    var ig=this.add.graphics();ig.fillStyle(0x2b1c10,.88).fillRoundedRect(36,1110,W-72,94,26);c.add(ig);
    b.ins=T(this,W/2,1156,'',30,'#fff','800',{wordWrap:{width:W-120,useAdvancedWrap:true}});c.add(b.ins);
    b.board=this.add.image(200,703,'board').setScale(.73);b.scene.add(b.board);b.pile=[];
    b.pot=this.add.image(600,770,'pot').setOrigin(.5,.918).setScale(.95).setVisible(dk==='couscous');b.scene.add(b.pot);
    c.setAlpha(0);this.tweens.add({targets:c,alpha:1,duration:260});
    this.bigStep();
  },
  bigDots:function(){var b=this.big,n=b.steps.length,d=b.dots.clear();for(var i=0;i<n;i++){var x=300+((n-1)/2-i)*40;d.fillStyle(i<b.i?0x3fae62:i===b.i?0xffcf4a:0x7a6650,1).fillCircle(x,66-OFF,10);}},
  bigNext:function(){var sc=this;this.big.i++;SFX.ok();this.time.delayedCall(380,function(){if(sc.big)sc.bigStep();});},
  flameOn:function(i,on){var f=this.big.flames[i];this.tweens.add({targets:f,alpha:on?1:0,duration:300});if(on&&!f.tw)f.tw=this.tweens.add({targets:f,scaleY:1.15,yoyo:true,repeat:-1,duration:160});},
  bigHand:function(x,y,mode,x2,y2,parent){var b=this.big;if(!b||!b.tut)return null;var h=this.add.image(x,y,'hand').setOrigin(.32,.04).setScale(.8);(parent||b.work).add(h);
    if(mode==='tap')this.tweens.add({targets:h,y:y+20,scale:.72,yoyo:true,repeat:-1,duration:420});
    else if(mode==='circle'){var t={a:0};this.tweens.add({targets:t,a:Math.PI*2,repeat:-1,duration:1500,onUpdate:function(){h.x=x+Math.cos(t.a)*120;h.y=y+Math.sin(t.a)*120;}});}
    else{this.tweens.add({targets:h,x:x2,y:y2,repeat:-1,duration:900,repeatDelay:350,ease:'Sine.easeInOut'});}
    return h;},
  bigStep:function(){
    var sc=this,b=this.big;b.work.removeAll(true);b.mode=null;this.input.off('pointermove');this.input.off('pointerdown');this.input.off('pointerup');
    this.bigDots();
    if(b.i>=b.steps.length)return this.bigDone();
    var st=b.steps[b.i];b.ins.setText(st.n);b.ins.setScale(0);this.tweens.add({targets:b.ins,scale:1,duration:300,ease:'Back.easeOut'});
    this['big_'+st.t](st,b.work);
  },
  // --- chop: board on the counter, tap opens a close-up with real slicing
  big_chop:function(st,w){var sc=this,b=this.big;
    var small=this.add.image(176,690,'chop_'+st.item).setScale(.42);b.scene.add(small);b.pile.push(small);
    var ring=this.add.graphics();w.add(ring);ring.lineStyle(6,0xffcf4a,1).strokeRoundedRect(36,624,330,152,28);this.tweens.add({targets:ring,alpha:.25,yoyo:true,repeat:-1,duration:520});
    b.ins.setText(st.n+': اضغطي على اللوح');
    var z=this.add.zone(200,700,380,190).setInteractive({useHandCursor:true});w.add(z);
    this.bigHand(220,690,'tap');
    z.on('pointerup',function(){if(b.zoomOn)return;b.zoomOn=1;SFX.tap();ring.setVisible(false);sc.chopZoom(st,small);});
  },
  chopZoom:function(st,small){var sc=this,b=this.big,w=b.work,z=this.add.container(0,0);w.add(z);
    z.add(this.add.rectangle(W/2,H/2,W,H+2*OFF,0x14100c,.74).setInteractive());
    b.ins.setText('اسحبي السكين لتحت على الخط باش تقطعي');
    z.add(this.add.image(W/2,690,'board').setScale(1.3));
    var iw=300,ih=255,s2=1.15,pieces=5,stepPx=iw/(pieces+1),k=0,isOn=st.item==='basal';
    var item=this.add.image(470,646,'chop_'+st.item).setScale(s2);z.add(item);var x0=item.x-iw*s2/2;
    var guide=this.add.graphics();z.add(guide);
    var gx=function(){return x0+(k+1)*stepPx*s2;};
    var drawGuide=function(){guide.clear();if(k>=pieces)return;guide.lineStyle(4,0xffffff,.85);for(var yy=500;yy<792;yy+=26)guide.lineBetween(gx(),yy,gx(),yy+14);};drawGuide();
    var knife=this.add.image(600,430,'knife').setScale(1.25).setAngle(-90).setOrigin(.06,.5);z.add(knife);
    var hand=this.bigHand(gx(),520,'drag',gx(),760,z);
    var sy=null;
    this.input.on('pointerdown',function(p){sy=p.worldY;knife.x=p.worldX;knife.y=p.worldY;});
    this.input.on('pointerup',function(){sy=null;});
    this.input.on('pointermove',function(p){knife.x=p.worldX;knife.y=p.worldY;if(sy===null||!p.isDown||k>=pieces)return;
      if(p.worldY-sy<110||p.worldY<620)return;var x=gx();sy=null;
      if(Math.abs(p.worldX-x)>90){toast(sc,p.worldX,560,'قطّعي على الخط','#8a5a00');return;}
      if(hand){hand.destroy();hand=null;}
      k++;snd('chop');sc.cameras.main.shake(70,.004);item.setCrop(k*stepPx,0,iw-k*stepPx,ih);
      var pc=sc.add.image(x-stepPx*s2/2,700,isOn?'ring':'pslice').setScale(isOn?1:.9).setAngle(isOn?0:90);z.add(pc);
      sc.tweens.add({targets:pc,x:110+(k%2)*46,y:752-k*20,angle:isOn?Phaser.Math.Between(-18,18):Phaser.Math.Between(-12,12),duration:380,ease:'Back.easeOut'});
      burst(sc,x,700,[0xffffff,0xf2e6c8],8,'dot');drawGuide();
      if(k>=pieces){sc.tweens.add({targets:item,alpha:0,duration:250});knife.setVisible(false);
        sc.time.delayedCall(650,function(){if(!sc.big)return;sc.tweens.add({targets:z,alpha:0,duration:240,onComplete:function(){z.destroy(true);}});
          small.setTexture(isOn?'ring':'pslice').setScale(isOn?.5:.5).setPosition(150,716);
          for(var j=1;j<4;j++){var s=sc.add.image(150+j*44,716-j*6,isOn?'ring':'pslice').setScale(.5).setAngle(isOn?j*9:j*-7);b.scene.add(s);b.pile.push(s);}
          b.zoomOn=0;sc.bigNext();});}});
  },
  // --- pick ingredients: cards over the wall, picks fly into the pot / steamer / bowl
  big_pick:function(st,w){var sc=this,b=this.big,into=st.into,tgt;
    if(into==='pot'){tgt={x:600,y:690};this.flameOn(1,true);
      b.pile.forEach(function(o,i){flyArc(sc,o,600,700,520,function(){o.destroy();},160+i*10);});b.pile=[];}
    else if(into==='steamer'){this.tweens.add({targets:b.board,x:-300,duration:420,ease:'Sine.easeIn'});
      b.steamer=this.add.image(-200,790,'steamer').setOrigin(.5,.92).setScale(.95);b.scene.add(b.steamer);this.tweens.add({targets:b.steamer,x:200,duration:460,delay:200,ease:'Back.easeOut'});tgt={x:200,y:720};}
    else{this.tweens.add({targets:[b.board].concat(b.pile),x:'-=420',duration:420,ease:'Sine.easeIn'});
      b.bowl=this.add.image(-200,790,'bw_empty').setOrigin(.5,.92).setScale(.85);b.scene.add(b.bowl);this.tweens.add({targets:b.bowl,x:200,duration:460,delay:200,ease:'Back.easeOut'});tgt={x:200,y:735};}
    var need=st.need.slice(),dec=Phaser.Utils.Array.GetRandom(DECOY[b.dk].filter(function(x){return need.indexOf(x)<0;})),pool=Phaser.Utils.Array.Shuffle(need.concat([dec])),got=0;
    var rows=pool.length>3?2:1,perRow=pool.length===5?3:2,ph=rows*214+40,py=236;
    var pg=this.add.graphics();pg.fillStyle(0xfff8ea,.94).fillRoundedRect(26,py,W-52,ph,30);w.add(pg);
    pool.forEach(function(id,i){var row=Math.floor(i/perRow),inRow=Math.min(perRow,pool.length-row*perRow),col=i%perRow,x=W/2+((inRow-1)/2-col)*204,y=py+124+row*214;
      var cc=sc.add.container(x,y),gg=sc.add.graphics();var draw=function(s){gg.clear();gg.fillStyle(0x000000,.12).fillRoundedRect(-90,-92,180,196,24);gg.fillStyle(s==='ok'?0xdff3e4:0xffffff,1).fillRoundedRect(-90,-98,180,196,24);gg.lineStyle(s==='bad'?6:3,s==='bad'?0xe8434f:s==='ok'?0x3fae62:0xe1d6c2,1).strokeRoundedRect(-90,-98,180,196,24);};
      draw();cc.add(gg);cc.add(sc.add.image(0,-18,'i_'+id).setScale(.95));cc.add(T(sc,0,70,A.ING[id].n,25,COL.ink));
      cc.setSize(180,196).setInteractive({useHandCursor:true});w.add(cc);
      cc.on('pointerup',function(){if(cc.done)return;
        if(need.indexOf(id)>=0){cc.done=1;got++;draw('ok');SFX.ok();var fl=sc.add.image(x,y-18,'i_'+id).setScale(.8);w.add(fl);
          flyArc(sc,fl,tgt.x,tgt.y,460,function(){fl.destroy();burst(sc,tgt.x,tgt.y,[0xffffff,0xffcf4a],8,'dot');
            var o=into==='pot'?b.pot:into==='steamer'?b.steamer:b.bowl;if(o)sc.tweens.add({targets:o,scaleY:o.scaleY*.94,yoyo:true,duration:90});},120);
          if(got===need.length)sc.time.delayedCall(560,function(){if(!sc.big)return;
            if(into==='steamer')b.steamer.setTexture('steamerF');else if(into==='bowl')b.bowl.setTexture('bw_fill');
            if(into==='pot'&&!b.potSteam){b.potSteam=sc.add.particles(600,600,'dot',{x:{min:-60,max:60},speedY:{min:-70,max:-40},scale:{start:.8,end:2.4},alpha:{start:.45,end:0},lifespan:1300,frequency:150});b.scene.add(b.potSteam);}
            sc.bigNext();});}
        else{b.q=Math.max(.4,b.q-.15);draw('bad');SFX.bad();sc.tweens.add({targets:cc,x:x+12,yoyo:true,repeat:3,duration:50,onComplete:function(){draw();}});toast(sc,x,y-100,'غلط!');}});});
  },
  // --- stir: close-up of the pot from above
  big_stir:function(st,w){var sc=this,b=this.big,z=this.add.container(0,0);w.add(z);
    z.add(this.add.rectangle(W/2,H/2,W,H+2*OFF,0x14100c,.74).setInteractive());
    var cx=W/2,cy=660,gp=this.add.graphics();gp.fillStyle(0x000000,.25).fillCircle(cx,cy+18,226);gp.fillStyle(0x9aa7b4,1).fillCircle(cx,cy,226);gp.fillStyle(0xd9e0e7,1).fillCircle(cx,cy,206);gp.fillStyle(0xa82e1a,1).fillCircle(cx,cy,190);gp.fillStyle(0xc8402a,.8).fillCircle(cx-30,cy-30,120);z.add(gp);
    var bits=[];for(var k=0;k<14;k++){var r=Phaser.Math.Between(20,150),a=Math.random()*Math.PI*2,bb=this.add.image(cx+Math.cos(a)*r,cy+Math.sin(a)*r,k%3===0?'i_lahm':k%3===1?'i_hummus':'ring').setScale(k%3===2?.32:.26);z.add(bb);bits.push(bb);}
    var ring=this.add.graphics();z.add(ring);var spoon=this.add.image(cx+120,cy-60,'spoon').setScale(1.1).setOrigin(.5,.15);z.add(spoon);
    this.bigHand(cx,cy,'circle',0,0,z);
    var tot=0,last=null,goal=Math.PI*6,done=false;
    this.input.on('pointerdown',function(p){last=Math.atan2(p.worldY-cy,p.worldX-cx);});
    this.input.on('pointerup',function(){last=null;});
    this.input.on('pointermove',function(p){spoon.x=p.worldX;spoon.y=p.worldY;if(last===null||!p.isDown||done)return;var a=Math.atan2(p.worldY-cy,p.worldX-cx),da=a-last;if(da>Math.PI)da-=2*Math.PI;if(da<-Math.PI)da+=2*Math.PI;last=a;
      if(Phaser.Math.Distance.Between(p.worldX,p.worldY,cx,cy)>240)return;tot+=Math.abs(da);bits.forEach(function(o){var r0=Phaser.Math.Distance.Between(o.x,o.y,cx,cy),a0=Math.atan2(o.y-cy,o.x-cx)+da*.8;o.x=cx+Math.cos(a0)*r0;o.y=cy+Math.sin(a0)*r0;o.angle+=da*40;});
      var pr=Math.min(1,tot/goal);ring.clear().lineStyle(14,0xffffff,.4).strokeCircle(cx,cy,248).lineStyle(14,0x3fae62,1).beginPath();ring.arc(cx,cy,248,-Math.PI/2,-Math.PI/2+pr*Math.PI*2);ring.strokePath();
      if(pr>=1){done=true;sc.time.delayedCall(250,function(){if(sc.big)sc.bigNext();});}});
  },
  // --- place: drag the steamer onto the pot on the burner; it becomes the matching set
  big_place:function(st,w){var sc=this,b=this.big,s=b.steamer;if(!s)return this.bigNext();
    var tgt=this.add.graphics();tgt.lineStyle(6,0xffcf4a,1).strokeEllipse(600,640,230,70);w.add(tgt);this.tweens.add({targets:tgt,alpha:.25,yoyo:true,repeat:-1,duration:500});
    this.bigHand(200,700,'drag',600,620);
    s.setInteractive({useHandCursor:true,draggable:true});this.input.setDraggable(s);var done=false;
    var snap=function(){done=true;s.disableInteractive();sc.tweens.add({targets:s,x:600,y:640,duration:260,ease:'Sine.easeOut',onComplete:function(){
      s.destroy();b.steamer=null;b.pot.setTexture('kaskas').setOrigin(.5,.94).setScale(.95);snd('steamer');burst(sc,600,580,[0xffffff],12,'dot');
      if(b.potSteam)b.potSteam.setPosition(600,520);sc.bigNext();}});};
    s.on('dragend',function(){if(done)return;if(Phaser.Math.Distance.Between(s.x,s.y,600,700)<170)snap();else sc.tweens.add({targets:s,x:200,y:790,duration:220});});
  },
  big_wait:function(st,w){snd('steam');var bar=this.add.graphics();w.add(bar);this.big.mode={t:'wait',el:0,dur:st.dur||4,bar:bar};
    w.add(T(this,W/2,1052,'',1,'#fff'));},
  // --- coat: dip the slice in the right bowls, in the right order
  big_coat:function(st,w){var sc=this,b=this.big;this.tweens.add({targets:b.cook,x:575,duration:520,ease:'Sine.easeInOut'});var order=['daqiq','baid','bqsmat'],ids=Phaser.Utils.Array.Shuffle(order.concat(['sukkar'])),k=0,xs=[66,156,246,336];
    if(b.bowl)this.tweens.add({targets:b.bowl,x:-200,duration:380});
    var bowls=ids.map(function(id,i){var o=sc.add.image(xs[i],790,'bw_'+id).setOrigin(.5,.92).setScale(.47);w.add(o);o.id=id;
      w.add(T(sc,xs[i],818,A.ING[id].n.split(' ')[0],19,'#fff','800',{stroke:'#3b2416',strokeThickness:5}));return o;});
    popIn(this,bowls,100,80);
    var sl=this.add.image(220,560,'pslice').setScale(.95);w.add(sl);sl.setInteractive({useHandCursor:true,draggable:true});this.input.setDraggable(sl);
    var shadow=this.add.ellipse(220,600,150,22,0x000000,.18);w.addAt(shadow,w.length-1);
    this.bigHand(220,560,'drag',200,720);
    sl.on('drag',function(){shadow.setPosition(sl.x,sl.y+40);});
    sl.on('dragend',function(){var hit=null;bowls.forEach(function(o){if(Math.abs(o.x-sl.x)<60&&sl.y>640&&sl.y<840)hit=o;});
      var home=function(){sc.tweens.add({targets:sl,x:220,y:560,duration:240,onUpdate:function(){shadow.setPosition(sl.x,sl.y+40);}});};
      if(!hit)return home();
      if(hit.id===order[k]){k++;SFX.ok();sl.disableInteractive();
        sc.tweens.add({targets:sl,x:hit.x,y:748,duration:140,yoyo:true,hold:90,onYoyo:function(){burst(sc,hit.x,750,[hit.id==='baid'?0xffcf4a:0xffffff,0xf2e6c8],10,'dot');
            if(hit.id==='daqiq')sl.setTint(0xf7f2e8);else if(hit.id==='baid')sl.setTint(0xffe9a0);else{sl.clearTint().setTexture('pslice2');}},
          onComplete:function(){home();if(k<3)sl.setInteractive({useHandCursor:true,draggable:true});else sc.time.delayedCall(420,function(){if(sc.big){b.slice=true;sc.bigNext();}});}});}
      else{b.q=Math.max(.4,b.q-.15);SFX.bad();toast(sc,hit.x,640,'غلط!');home();}});
  },
  // --- fry: pan on the left burner, take it out when golden
  big_fry:function(st,w){var sc=this,b=this.big;this.flameOn(0,true);
    var pan=this.add.image(500,774,'pan').setOrigin(.37,.9).setScale(1.05);w.add(pan);var sl=[];
    for(var k=0;k<3;k++){var s=this.add.image(220,560,'pslice2').setScale(.5);w.add(s);sl.push(s);(function(s,k){flyArc(sc,s,452+(k-1)*38,722+(k%2)*6,420+k*120,null,140);})(s,k);}
    var oil=this.add.particles(460,722,'dot',{x:{min:-60,max:60},y:{min:-6,max:6},speedY:{min:-50,max:-20},scale:{start:.28,end:0},alpha:{start:.85,end:0},tint:0xfff2b0,lifespan:420,frequency:45});w.add(oil);
    var pg=this.add.graphics();pg.fillStyle(0xfff8ea,.95).fillRoundedRect(70,410,W-140,150,28);w.add(pg);
    var g2=this.add.graphics();w.add(g2);var needle=this.add.graphics();w.add(needle);
    g2.fillStyle(0xe2ddd2,1).fillRoundedRect(110,470,500,40,20);g2.fillStyle(0xf2d58a,1).fillRoundedRect(110,470,275,40,{tl:20,bl:20,tr:0,br:0});g2.fillStyle(0x3fae62,1).fillRect(385,470,125,40);g2.fillStyle(0x6b3a1e,1).fillRoundedRect(510,470,100,40,{tl:0,bl:0,tr:20,br:20});
    w.add(T(this,447,535,'ذهبي',24,'#2b8a4a'));w.add(T(this,240,535,'نيّة',24,'#8a6a2a'));w.add(T(this,560,535,'محروقة',22,'#6b3a1e'));
    b.mode={t:'fry',v:0,dir:1,needle:needle,sl:sl};
    var fb=btn(this,W/2,1040,380,96,'طلّعيها',COL.acc,'#fff',function(){var v=b.mode&&b.mode.v;if(v==null)return;
      if(v<.55){toast(sc,W/2,440,'مازال ما تحمّرتش','#8a5a00');SFX.bad();b.q=Math.max(.4,b.q-.1);return;}
      if(v>.8){toast(sc,W/2,440,'تحرقت شوية');b.q=Math.max(.4,b.q-.2);}
      b.mode=null;fb.disableInteractive();oil.stop();sc.flameOn(0,false);sc.bigNext();},40);w.add(fb);
    this.bigHand(W/2+40,1020,'tap');
  },
  bigTick:function(s){var b=this.big,m=b.mode;if(!m)return;
    if(m.t==='wait'){m.el+=s;var p=Math.min(1,m.el/m.dur);m.bar.clear().fillStyle(0x2b1c10,.85).fillRoundedRect(140,1052,440,40,20).fillStyle(0xe2ddd2,1).fillRoundedRect(150,1060,420,24,12).fillStyle(0xffb02e,1).fillRoundedRect(150,1060,Math.max(24,420*p),24,12);if(p>=1){b.mode=null;this.flameOn(1,false);this.bigNext();}}
    if(m.t==='fry'){m.v+=s*.42*m.dir;if(m.v>=1){m.v=1;m.dir=-1;}if(m.v<=0){m.v=0;m.dir=1;}var x=110+m.v*500;m.needle.clear().fillStyle(0x14262a,1).fillTriangle(x-14,452,x+14,452,x,474).fillRect(x-3,470,6,40);
      var col=Phaser.Display.Color.Interpolate.ColorWithColor(Phaser.Display.Color.ValueToColor(0xffffff),Phaser.Display.Color.ValueToColor(0x8a4a1a),100,Math.round(m.v*100));var tint=Phaser.Display.Color.GetColor(col.r,col.g,col.b);m.sl.forEach(function(o){o.setTint(tint);});}
  },
  bigDone:function(){
    var sc=this,b=this.big,w=b.work;b.ins.setText('جاهز! قدّميه');if(!S.tutBig){S.tutBig=1;save();}
    b.flames.forEach(function(f,i){sc.flameOn(i,false);});
    var pg=this.add.graphics();pg.fillStyle(0xfff8ea,.96).fillRoundedRect(70,300,W-140,470,34);w.add(pg);
    var dish=this.add.image(W/2,470,'d_'+b.dk).setScale(0);w.add(dish);
    this.tweens.add({targets:dish,scale:1.6,duration:450,ease:'Back.easeOut'});burst(this,W/2,470,null,24);SFX.win();
    var stars=b.q>.85?3:b.q>.6?2:1;for(var k=0;k<3;k++){var s=this.add.image(W/2+(1-k)*90,660,k<stars?'star1':'star0').setDisplaySize(70,70);w.add(s);}
    w.add(btn(this,W/2,1030,460,100,'قدّميه لـ'+A.CH[b.g.ch].name,COL.acc,'#fff',function(){sc.closeBig(true);},34));
  },
  closeBig:function(serve){
    var sc=this,b=this.big,g=b.g;this.input.off('pointermove');this.input.off('pointerdown');this.input.off('pointerup');
    this.tweens.killTweensOf(b.cook);
    this.tweens.add({targets:b.c,alpha:0,duration:220,onComplete:function(){b.c.destroy(true);}});this.big=null;
    if(!serve){g.cooking=false;return;}var pl=this.add.image(W/2,1000,'d_'+b.dk).setScale(.7).setDepth(600);
    flyArc(this,pl,g.x,g.bubble.y,600,function(){pl.destroy();g.cooking=false;if(g.leaving)return;burst(sc,g.x,g.bubble.y,[0x3fae62,0xffffff,0xffcf4a],16);g.need=[];g.qs.push(b.q);sc.markServed(g,b.dk);},260);
  },
  // ================= first-time tutorial (feast 1) =================
  tutTick:function(){var t=this.tut,g=null,pot=this.stations[0],step=null;
    this.seats.forEach(function(x){if(x&&!x.leaving)g=x;});
    if(this.served>0)step='end';else if(this.plates.some(function(p){return p;}))step='serve';
    else if(pot.state==='ready')step='collect';else if(pot.state==='cook')step='wait';else if(this.sheet)step='pick';else if(g)step='tap';
    if(step===t.step)return;t.step=step;this.tutShow(step);},
  tutShow:function(step){var sc=this,t=this.tut;if(t.c){t.c.destroy(true);t.c=null;}if(!step)return;
    var c=this.add.container(0,0).setDepth(1005);t.c=c;
    var g=null;this.seats.forEach(function(x){if(x&&!x.leaving)g=x;});var fem=g?A.CH[g.ch].fem:1;
    var msg={tap:(fem?'الضيفة طلبت':'الضيف طلب')+' بازين. اضغطي على الطنجرة',pick:'اختاري مكونات البازين. وحدة منهم غلط',wait:'خليه يطيب لين تكمل الحلقة',collect:'طاب! اضغطي عليه يمشي لطاولة التقديم',serve:'اضغطي على الصحن، يمشي '+(fem?'للضيفة اللي طالبته':'للضيف اللي طالبه'),end:'برافو! قدّمي قبل ما يخلص شريط الصبر. والصحن اللي ما حد يبيه اسحبيه للقمامة'}[step];
    var y=step==='pick'?150-OFF:200,bg=this.add.graphics(),tx=T(this,W/2,y,msg,28,'#fff','800',{wordWrap:{width:W-130,useAdvancedWrap:true}});
    var hh=Math.max(84,tx.height+34);bg.fillStyle(0x0d5c63,.95).fillRoundedRect(36,y-hh/2,W-72,hh,26);bg.lineStyle(4,0xffcf4a,1).strokeRoundedRect(36,y-hh/2,W-72,hh,26);c.add([bg,tx]);
    popIn(this,[tx],0);
    var tgt=null,pot=this.stations[0];
    if(step==='tap'||step==='collect')tgt={x:pot.c.x+10,y:pot.c.y-30};
    else if(step==='serve'){var pi=-1;this.plates.forEach(function(p,i){if(p&&pi<0)pi=i;});if(pi>=0)tgt={x:this.slotX[pi]+6,y:690};}
    else if(step==='end')tgt={x:this.trash.x,y:this.trash.y-30};
    if(tgt){var h=this.add.image(tgt.x,tgt.y,'hand').setOrigin(.32,.04).setScale(.8);c.add(h);this.tweens.add({targets:h,y:tgt.y+20,scale:.72,yoyo:true,repeat:-1,duration:420});}
    if(step==='end'){S.tut1=1;save();this.time.delayedCall(5200,function(){if(t.c){sc.tweens.add({targets:t.c,alpha:0,duration:300});}sc.tut=null;});}
  },
  spawn:function(){
    var free=-1;for(var i=0;i<this.seatX.length;i++)if(!this.seats[i]){free=i;break;}
    if(free<0||!this.queue.length)return false;
    var q=this.queue.shift(),sc=this,x=this.seatX[free],st=this.st;
    if(q.ch==='bride'||q.ch==='groom')snd('zag');
    var g={i:free,x:x,ch:q.ch,need:q.order.slice(),order:q.order,qs:[],p:1,max:this.st.pat*this.patMul,t:0};
    var fromX=x<W/2?-160:W+160;
    var gs=this.gH/449;g.img=this.add.image(fromX,this.feetY,'f_'+q.ch+'_wA').setOrigin(.5,1).setScale(gs).setDepth(30);g.gs=gs;if(q.vip){g.vip=true;g.max*=2.4;}
    g.walking=true;this.walkAnim(g);
    this.tweens.add({targets:g.img,x:x,duration:1100,ease:'Sine.easeOut',onComplete:function(){if(g.leaving)return;g.walking=false;g.img.setTexture('f_'+g.ch+'_'+(g.ex||'normal'));
      g.bob=sc.tweens.add({targets:g.img,scaleY:gs*1.015,yoyo:true,repeat:-1,duration:1500+Math.random()*500,ease:'Sine.easeInOut'});}});
    g.blink=this.time.addEvent({delay:Phaser.Math.Between(2200,4200),loop:true,callback:function(){if(g.leaving||g.ex!=='normal')return;if(g.walking)return;g.img.setTexture('f_'+g.ch+'_happy');sc.time.delayedCall(140,function(){if(!g.walking&&!g.leaving&&g.ex==='normal')g.img.setTexture('f_'+g.ch+'_normal');});}});
    var bw=q.vip?170:q.order.length>1?220:136,b=this.add.container(x,Math.max(215,this.feetY-this.gH-62)).setDepth(45);
    var bg=this.add.graphics();bg.fillStyle(0x000000,.15).fillRoundedRect(-bw/2,-62+6,bw,124,26);bg.fillStyle(0xffffff,1).fillRoundedRect(-bw/2,-62,bw,124,26);bg.lineStyle(4,0x3b2416,1).strokeRoundedRect(-bw/2,-62,bw,124,26);
    bg.fillStyle(0xffffff,1).fillTriangle(-14,60,14,60,0,82);bg.lineStyle(4,0x3b2416,1).lineBetween(-14,62,0,82).lineBetween(0,82,14,62);b.add(bg);
    g.icons=[];q.order.forEach(function(dk,k){var ix=q.order.length>1?(k?50:-50):0,img=sc.add.image(ix,-14,'d_'+dk).setScale(dk==='water'?.42:.48);
      var chk=T(sc,ix,-14,'✓',54,'#3fae62').setVisible(false);b.add(img);b.add(chk);g.icons.push({dk:dk,img:img,chk:chk});});
    g.bar=this.add.graphics();b.add(g.bar);g.bubble=b;var bsc=st.seats>3?.8:1;b.setScale(0);this.tweens.add({targets:b,scale:bsc,duration:300,delay:250,ease:'Back.easeOut'});
    if(q.vip){g.icons[0].img.setScale(.55).setY(-22);b.add(this.add.image(bw/2-8,-58,'crown').setDisplaySize(52,40));
      var pill=this.add.graphics();pill.fillStyle(0xe8434f,1).fillRoundedRect(-62,64,124,42,21);b.add(pill);b.add(T(this,0,84,'اطبخي',24,'#fff'));
      b.setSize(bw,190).setInteractive({useHandCursor:true});b.on('pointerup',function(){if(!sc.paused&&!sc.over&&!sc.big&&!g.leaving&&g.need.length)sc.openBig(g);});
      this.tweens.add({targets:pill,alpha:.6,yoyo:true,repeat:-1,duration:500});}
    this.seats[free]=g;this.updLeft();return true;
  },
  walkAnim:function(g){var sc=this,f=0;var ev=this.time.addEvent({delay:170,loop:true,callback:function(){if(!g.img||!g.img.scene||!g.walking){ev.remove();return;}f^=1;g.img.setTexture('f_'+g.ch+'_'+(f?'wB':'wA'));}});},
  drawBar:function(g){var w=(g.vip?140:g.order.length>1?180:104),p=g.p;g.bar.clear().fillStyle(0xe2ddd2,1).fillRoundedRect(-w/2,38,w,14,7).fillStyle(p>.5?0x3fae62:p>.25?0xf2b21b:0xe8434f,1).fillRoundedRect(-w/2,38,Math.max(8,w*p),14,7);
    var ex=p<.28?'angry':'normal';if(g.ex!==ex){g.ex=ex;if(!g.walking)g.img.setTexture('f_'+g.ch+'_'+ex);}},
  guestDone:function(g){
    var sc=this;g.leaving=1;g.img.setTexture('f_'+g.ch+'_happy');
    var qa=g.qs.reduce(function(a,b){return a+b;},0)/g.qs.length,base=g.order.reduce(function(a,k){return a+DISH[k].base;},0);
    var tip=Math.round(base*qa+g.p*(g.vip?20:10)+(g.order.length>1?4:0));if(g.vip||g.ch==='groom'){confetti(this,g.x,120);if(g.ch==='bride'||g.ch==='groom')confetti(this,W/2,-40);}this.earned+=tip;this.served++;S.coins+=tip;
    SFX.coin();var stars=g.p>.55&&qa>.85?3:g.p>.25&&qa>.6?2:1;
    coinRain(this,g.x,330,this.hud,Math.min(8,3+Math.round(tip/6)));
    var pop=this.add.container(g.x,330).setDepth(850);pop.add(this.add.image(-34,0,'coin').setDisplaySize(48,48));pop.add(T(this,24,-2,'+'+tip,38,'#fff','800',{stroke:'#a86b0c',strokeThickness:8}));
    for(var k=0;k<3;k++)pop.add(this.add.image(-40+k*40,-52,k<stars?'star1':'star0').setDisplaySize(36,36));
    this.tweens.add({targets:pop,y:240,alpha:0,delay:700,duration:700,onComplete:function(){pop.destroy();}});
    this.time.delayedCall(700,function(){sc.hud.t.setText(String(S.coins));});
    this.leave(g,500);
  },
  guestAngry:function(g){g.leaving=1;g.img.setTexture('f_'+g.ch+'_angry');this.lost++;toast(this,g.x,300,'زعفت وروّحت');SFX.bad();this.leave(g,700);},
  leave:function(g,delay){var sc=this;if(g.bob)g.bob.stop();if(g.blink)g.blink.remove();this.tweens.add({targets:g.bubble,scale:0,duration:200,delay:delay/2});
    this.time.delayedCall(delay,function(){if(g.img&&g.img.scene){g.walking=true;if(g.bob)g.bob.stop();g.img.setScale(g.gs);sc.walkAnim(g);}});
    this.tweens.add({targets:g.img,x:g.x<W/2?-180:W+180,delay:delay,duration:900,ease:'Sine.easeIn',onComplete:function(){g.walking=false;g.img.destroy();g.bubble.destroy();sc.seats[g.i]=null;sc.updLeft();sc.checkEnd();}});},
  checkEnd:function(){if(this.over)return;if(!this.queue.length&&!this.seats.some(function(x){return x;})){this.over=true;var sc=this;this.time.delayedCall(500,function(){sc.finish();});}},
  finish:function(){
    var st=this.st,e=Math.max(0,this.earned),stars=e>=st.goals[2]?3:e>=st.goals[1]?2:e>=st.goals[0]?1:0;
    var first=!S.stars[st.id]&&stars>0;S.stars[st.id]=Math.max(S.stars[st.id]||0,stars);S.points+=Math.max(0,e);if(first){S.coins+=30;}save();
    fadeTo(this,'Result',{i:this.si,earned:e,stars:stars,served:this.served,total:st.guests,first:first});
  },
  pause:function(){
    if(this.paused||this.over)return;var sc=this;this.paused=true;this.tweens.pauseAll();
    var c=this.add.container(0,0).setDepth(1200);c.add(this.add.rectangle(W/2,H/2,W,H+2*OFF,0x000000,.55).setInteractive());
    c.add(panel(this,W/2,H/2,520,520));c.add(T(this,W/2,H/2-170,'وقفنا شوية',44,COL.ink));
    c.add(btn(this,W/2,H/2-40,380,96,'كمّلي',COL.acc,'#fff',function(){c.destroy(true);sc.paused=false;sc.tweens.resumeAll();},40));
    c.add(btn(this,W/2,H/2+80,380,84,'عاودي من الأول',COL.teal,'#fff',function(){sc.tweens.resumeAll();sc.scene.restart(sc.daily?{daily:1}:{i:sc.si});},30));
    c.add(btn(this,W/2,H/2+184,380,84,'الخريطة','#8a7a5a','#fff',function(){sc.tweens.resumeAll();fadeTo(sc,'Map');},30));
  },
  update:function(time,dt){
    if(this.paused||this.over){sloopsOff();return;}var s=Math.min(dt,100)/1000,sc=this;
    if(this.daily&&!this.big){var before=Math.ceil(this.timeLeft);this.timeLeft-=s;if(Math.ceil(this.timeLeft)!==before)this.updLeft();
      if(this.timeLeft<=10&&Math.ceil(this.timeLeft)!==before&&this.timeLeft>0){this.left.setColor('#ffcf4a');this.tweens.add({targets:this.left,scale:1.15,yoyo:true,duration:120});}
      if(this.timeLeft<=0){this.over=true;sloopsOff();this.dailyEnd();return;}}
    var potOn=false,panOn=false;if(!this.big)this.stations.forEach(function(x){if(x.state==='cook'&&x.kind==='pot')potOn=true;if(x.kind==='pan'&&(x.state==='cook'||x.state==='ready'))panOn=true;});
    if(this.big){var bm=this.big.mode,bst=this.big.steps[this.big.i];if(bm&&bm.t==='fry')panOn=true;if(bst&&(bst.t==='stir'||bst.t==='wait'||(bst.t==='pick'&&bst.into==='pot')))potOn=true;}
    sloop('boil',potOn);sloop('sizzle',panOn);
    if(this.big){this.bigTick(s,time);this.seats.forEach(function(g){if(g&&!g.leaving)sc.drawBar(g);});return;}
    var hold=this.tut&&this.served===0;if(this.tut)this.tutTick();
    this.spawnT-=s;if(this.spawnT<=0&&!(hold&&this.seats.some(function(x){return x;}))){this.spawn();this.spawnT=this.daily?Phaser.Math.FloatBetween(2.2,3.6):Phaser.Math.FloatBetween(3.5,6);}
    var slow=1;
    this.seats.forEach(function(g){if(!g||g.leaving||g.cooking||g.inflight>0)return;if(!hold)g.p-=s*slow/g.max;sc.drawBar(g);if(g.p<=0)sc.guestAngry(g);});
    this.stations.forEach(function(st){var rr=st.rr;
      if(st.state==='ready'&&st.kind==='pan'){st.burn+=s;var bp=Math.min(1,st.burn/6);st.ring.clear().lineStyle(12,0x3fae62,1).strokeCircle(0,st.ry,rr).lineStyle(12,0xe8434f,1).beginPath();st.ring.arc(0,st.ry,rr,-Math.PI/2,-Math.PI/2+bp*Math.PI*2);st.ring.strokePath();
        if(bp>=1){st.state='burnt';st.smoke.start();st.img.setTint(0x4a3a2a);st.ring.clear();st.lbl.setText('اتحرق!').setColor('#b3202a');toast(sc,st.c.x,st.c.y-130,'اتحرق!');snd('burnt');}return;}
      if(st.state!=='cook')return;st.t+=s;var p=Math.min(1,st.t/st.dur);
      st.ring.clear().lineStyle(12,0xe4e0d6,1).strokeCircle(0,st.ry,rr).lineStyle(12,0xffb02e,1).beginPath();st.ring.arc(0,st.ry,rr,-Math.PI/2,-Math.PI/2+p*Math.PI*2);st.ring.strokePath();
      if(p>=1)sc.finishCook(st);});
  }
});

// ---------- Result ----------
var Fridge=new Phaser.Class({Extends:Phaser.Scene,initialize:function(){Phaser.Scene.call(this,{key:'Fridge'});},
  create:function(){var sc=this;fit(this,'#dfeef3');
    this.add.rectangle(W/2,H/2,W,H+2*OFF,0xdfeef3);this.add.image(W/2,H/2,'room').setAlpha(.18);
    var top=this.add.graphics();top.fillStyle(0x3f6fb0,1).fillRect(0,-OFF,W,130+OFF);
    this.head=T(this,W/2,62-OFF,'',32,'#fff');btn(this,620,62-OFF,150,64,'خروج','#8a7a5a','#fff',function(){fadeTo(sc,'Menu');},26);
    this.dots=this.add.graphics().setDepth(5);
    var keys=Object.keys(FRIDGE_ING);this.rounds=[];var pool=Phaser.Utils.Array.Shuffle(keys.slice().concat(Phaser.Utils.Array.Shuffle(keys.slice())));
    for(var i=0;i<10;i++)this.rounds.push({t:i%2?'B':'A',dk:pool[i%pool.length],hard:i>=5});
    this.i=0;this.score=0;this.layer=null;this.cameras.main.fadeIn(250);this.next();},
  drawDots:function(){var g=this.dots.clear();for(var k=0;k<10;k++){var x=W/2+(k-4.5)*40,y=112-OFF,st=this.res&&this.res[k];g.fillStyle(st===1?0x3fae62:st===0?0xe8434f:k===this.i?0xffcf4a:0x9fb6d8,1).fillCircle(x,y,k===this.i?11:9);}},
  fillers:function(dk,n,opts){var own=FR[dk].need,sigs=[];Object.keys(FR).forEach(function(k){sigs=sigs.concat(FR[k].sig);});
    var c=[];Object.keys(FR).forEach(function(k){FR[k].need.forEach(function(x){if(own.indexOf(x)<0&&sigs.indexOf(x)<0&&c.indexOf(x)<0)c.push(x);});});return Phaser.Utils.Array.Shuffle(c).slice(0,n);},
  decoys:function(dk,n){var d=FR[dk],c=['rozz'];Object.keys(FR).forEach(function(k){if(k!==dk)FR[k].sig.forEach(function(x){if(d.need.indexOf(x)<0&&d.ok.indexOf(x)<0&&c.indexOf(x)<0)c.push(x);});});return Phaser.Utils.Array.Shuffle(c).slice(0,n);},
  shelfPos:function(n){var plan={3:[3],4:[2,2],5:[3,2],6:[3,3],7:[3,2,2],8:[3,3,2]}[n]||[3,3,3],ys=[375,573,771],p=[];plan.forEach(function(cnt,r){for(var j=0;j<cnt;j++)p.push([W/2+(j-(cnt-1)/2)*165,ys[r]]);});return p;},
  next:function(){var sc=this;this.res=this.res||[];if(this.layer){this.layer.destroy(true);}if(this.i>=10)return this.finish();
    var R=this.rounds[this.i],L=this.add.container(0,0);this.layer=L;this.drawDots();this.head.setText('سؤال '+(this.i+1)+' من 10');
    var fr=this.add.image(W/2,210,'fridge').setOrigin(.5,0).setScale(1.1);L.add(fr);
    var oy=0;
    if(R.t==='A'){
      var items=FR[R.dk].need.concat(this.fillers(R.dk,R.hard?2:1));items=Phaser.Utils.Array.Shuffle(items);
      L.add(T(this,W/2,172,'شنو تقدري تطبخي من التلاجة؟',32,COL.ink));
      var pos=this.shelfPos(items.length);items.forEach(function(id,k){var im=sc.add.image(pos[k][0],oy+pos[k][1],'i_'+id).setScale(.78);var lb=T(sc,pos[k][0],oy+pos[k][1]+78,A.ING[id].n,22,'#36505e','800');L.add([im,lb]);popIn(sc,[im],k*60);});
      var opts=[R.dk].concat(Phaser.Utils.Array.Shuffle(Object.keys(FR).filter(function(k){if(k===R.dk)return false;return FR[k].sig.every(function(x){return items.indexOf(x)<0;});})).slice(0,2));
      opts=Phaser.Utils.Array.Shuffle(opts);
      opts.forEach(function(k,j){var y=1135,b=sc.add.container(W/2+(1-j)*218,y),bg=sc.add.graphics();
        var draw=function(c){bg.clear().fillStyle(0x000000,.15).fillRoundedRect(-100,-80,200,170,26).fillStyle(c,1).fillRoundedRect(-100,-86,200,170,26);};draw(0x0d7c84);
        b.add(bg);b.add(sc.add.image(0,-28,'d_'+k).setScale(.62));b.add(T(sc,0,48,DISH[k].n,34,'#fff'));b.setSize(200,170).setInteractive({useHandCursor:true});L.add(b);
        b.on('pointerup',function(){if(L.done)return;L.done=1;var ok=k===R.dk;draw(ok?0x3fae62:0xe8434f);
          if(ok){SFX.ok();sc.score++;sc.res[sc.i]=1;burst(sc,W/2,y,null,12);}else{SFX.bad();sc.res[sc.i]=0;toast(sc,W/2,y-80,'غلط!');}
          sc.time.delayedCall(ok?700:1300,function(){sc.i++;sc.next();});});
        popIn(sc,[b],300+j*90);});
    }else{
      var need=FR[R.dk].need,items=Phaser.Utils.Array.Shuffle(need.concat(this.decoys(R.dk,(R.hard?7:6)-need.length))),got=0,wrong=0;
      L.add(this.add.image(W-120,172,'d_'+R.dk).setScale(.5));L.add(T(this,W/2-60,172,'حطي مكونات ال'+DISH[R.dk].n+' في الطنجرة',30,COL.ink));
      var pot=this.add.image(W/2,1112,'pot').setScale(.78);L.add(pot);var prog=T(this,W/2,1200,'0 من '+need.length,28,'#36505e','800');L.add(prog);
      var tb=this.add.graphics();L.add(tb);var tl=R.hard?16:22,tt=tl;
      L.tick=this.time.addEvent({delay:100,loop:true,callback:function(){if(L.done)return;tt-=.1;tb.clear().fillStyle(0xd6dde3,1).fillRoundedRect(110,1238,500,16,8).fillStyle(tt>tl*.3?0x3fae62:0xe8434f,1).fillRoundedRect(110,1238,Math.max(8,500*tt/tl),16,8);
        if(tt<=0){L.done=1;L.tick.remove();SFX.bad();sc.res[sc.i]=0;toast(sc,W/2,980,'خلص الوقت');sc.time.delayedCall(1200,function(){sc.i++;sc.next();});}}});
      var pos=this.shelfPos(items.length);
      items.forEach(function(id,k){var c=sc.add.container(pos[k][0],oy+pos[k][1]);var im=sc.add.image(0,0,'i_'+id).setScale(.78);c.add(im);c.add(T(sc,0,78,A.ING[id].n,22,'#36505e','800'));
        c.setSize(150,160).setInteractive({useHandCursor:true,draggable:true});L.add(c);c.hx=c.x;c.hy=c.y;popIn(sc,[c],k*60);
        var take=function(){if(L.done||c.used)return;
          if(need.indexOf(id)>=0){c.used=1;c.disableInteractive();got++;SFX.ok();prog.setText(got+' من '+need.length);
            sc.tweens.add({targets:c,x:pot.x,y:pot.y-40,scale:.4,alpha:.0,duration:380,onComplete:function(){sc.tweens.add({targets:pot,scaleY:.84,yoyo:true,duration:90});}});
            if(got===need.length){L.done=1;L.tick.remove();var ok=wrong<=1;sc.res[sc.i]=ok?1:0;if(ok){sc.score++;burst(sc,pot.x,pot.y-60,null,16);}else toast(sc,W/2,980,'غلطتي أكثر من مرة');sc.time.delayedCall(900,function(){sc.i++;sc.next();});}}
          else{wrong++;SFX.bad();toast(sc,c.hx,c.hy-70,'غلط!');sc.tweens.add({targets:c,x:c.hx,y:c.hy,duration:200});sc.tweens.add({targets:im,angle:12,yoyo:true,repeat:3,duration:50});}};
        c.on('pointerup',function(){if(!c.dragged)take();});
        c.on('dragstart',function(){c.dragged=false;c.setDepth(50);});
        c.on('drag',function(p,x,y){if(Math.abs(x-c.hx)+Math.abs(y-c.hy)>14)c.dragged=true;c.x=x;c.y=y;});
        c.on('dragend',function(){if(!c.dragged)return;if(Phaser.Math.Distance.Between(c.x,c.y,pot.x,pot.y)<170)take();else sc.tweens.add({targets:c,x:c.hx,y:c.hy,duration:200});});
      });
    }},
  finish:function(){var sc=this;this.drawDots();this.head.setText('خلصت الأسئلة');var e=this.score*5;S.coins+=e;S.points+=e;save();
    var c=this.add.container(0,0).setDepth(100);c.add(this.add.rectangle(W/2,H/2,W,H+2*OFF,0x0d3a5c,.85).setInteractive());
    c.add(panel(this,W/2,H/2,580,680));c.add(T(this,W/2,H/2-260,this.score>=8?'ممتازة!':this.score>=5?'شاطرة!':'جربي مرة ثانية',50,COL.ink));
    c.add(T(this,W/2,H/2-160,this.score+' من 10',84,COL.ink));c.add(T(this,W/2,H/2-80,'+'+e+' بقشيش',34,'#a86b0c'));
    c.add(btn(this,W/2,H/2+30,500,96,'شوفي شنو تطبخي من تلاجتك',COL.teal,'#fff',function(){window.open('https://libyanhomecozen.vercel.app/'+(window.EN_ON?'en/':'')+'#fridge','_blank');},28));
    c.add(btn(this,W/2,H/2+150,420,88,'عاودي',COL.acc,'#fff',function(){sc.scene.restart();},36));
    c.add(btn(this,W/2,H/2+256,420,78,'القائمة','#8a7a5a','#fff',function(){fadeTo(sc,'Menu');},30));
    if(this.score>=5){SFX.win();confetti(this,W/2,-40);}else SFX.lose();}
});

var Result=new Phaser.Class({Extends:Phaser.Scene,initialize:function(){Phaser.Scene.call(this,{key:'Result'});},
  create:function(d){var sc=this,st=STAGES[d.i];fit(this,'#0d5c63');adOn(this);
    this.add.rectangle(W/2,H/2,W,H+2*OFF,0x0d5c63);
    var ok=d.stars>0;
    var rays=this.add.graphics();rays.fillStyle(0xffcf4a,.13);for(var i=0;i<14;i++){var a=i*Math.PI/7;rays.fillTriangle(0,0,Math.cos(a-.1)*800,Math.sin(a-.1)*800,Math.cos(a+.1)*800,Math.sin(a+.1)*800);}
    rays.setPosition(W/2,440);this.tweens.add({targets:rays,angle:360,duration:24000,repeat:-1});
    var hd=T(this,W/2,200,ok?'نجحتي!':'قربتي!',72,'#fff');popIn(this,[hd],100);
    if(ok)this.time.delayedCall(600,function(){confetti(sc,W/2,-40);confetti(sc,120,-40);confetti(sc,W-120,-40);});
    T(this,W/2,280,st.n,30,'#d8efec','600');
    for(var k=0;k<3;k++){var s=this.add.image(W/2+(1-k)*150,440,k<d.stars?'star1':'star0').setDisplaySize(130,130).setScale(0);this.tweens.add({targets:s,scale:130/90,delay:300+k*250,duration:350,ease:'Back.easeOut',onComplete:(function(on,x){return function(){if(on){burst(sc,x,440,null,16);SFX.coin();}};})(k<d.stars,W/2+(1-k)*150)});}
    if(ok)SFX.win();else SFX.lose();
    panel(this,W/2,660,520,200);T(this,W/2,610,'بقشيش العزومة',30,'#5a4630');
    var n=T(this,W/2,684,'+0',64,COL.ink);this.tweens.addCounter({from:0,to:d.earned,duration:900,onUpdate:function(t){n.setText('+'+Math.round(t.getValue()));}});
    T(this,W/2,800,d.served+' من '+d.total+' ضيوف فرحانين',30,'#d8efec','600');
    if(d.first)T(this,W/2,850,'زيادة أول مرة: +30',26,COL.sun);
    var next=STAGES[d.i+1];
    if(ok&&next&&next.seats)btn(this,W/2,960,480,108,'العزومة الجاية',COL.acc,'#fff',function(){fadeTo(sc,'Intro',{i:d.i+1});},42);
    else btn(this,W/2,960,480,108,ok?'الخريطة':'عاودي',COL.acc,'#fff',function(){ok?fadeTo(sc,'Map'):fadeTo(sc,'Feast',{i:d.i});},42);
    btn(this,W/2-130,1110,230,84,'عاودي',COL.teal,'#fff',function(){fadeTo(sc,'Feast',{i:d.i});},30);
    btn(this,W/2+130,1110,230,84,'المتجر','#8a7a5a','#fff',function(){fadeTo(sc,'Shop',{back:'Map'});},30);
    this.cameras.main.fadeIn(250);
  }});

// ---------- Shop ----------
var Shop=new Phaser.Class({Extends:Phaser.Scene,initialize:function(){Phaser.Scene.call(this,{key:'Shop'});},
  create:function(d){var sc=this;fit(this,'#fff8ea');this.back=(d&&d.back)||'Menu';
    this.add.rectangle(W/2,H/2,W,H+2*OFF,0xfff8ea);
    var top=this.add.graphics();top.fillStyle(0x0d5c63,1).fillRect(0,-OFF,W,130+OFF);
    T(this,W/2-30,66-OFF,'المتجر',42,'#fff');this.add.image(W/2+70,62-OFF,'shop').setDisplaySize(84,84);this.hud=coinHud(this);
    btn(this,100,66-OFF,150,70,'رجوع','#8a7a5a','#fff',function(){fadeTo(sc,sc.back);},28);
    this.rows=[];this.draw();this.cameras.main.fadeIn(250);
  },
  draw:function(){var sc=this;this.rows.forEach(function(r){r.destroy(true);});this.rows=[];this.hud.t.setText(String(S.coins));
    UPG.forEach(function(u,i){var y=220+i*212,c=sc.add.container(W/2,y);sc.rows.push(c);if(!sc.drawn){c.x=W/2+W;sc.tweens.add({targets:c,x:W/2,duration:420,delay:i*90,ease:'Back.easeOut'});}
      var lv=S.up[u.k],max=u.cost.length,locked=u.need&&!((S.stars[STAGES[u.need-1].id]||0)>0);
      var g=sc.add.graphics();g.fillStyle(0x000000,.1).fillRoundedRect(-320,-92,640,200,26);g.fillStyle(0xffffff,1).fillRoundedRect(-320,-100,640,200,26);g.fillStyle(0xf1e3c8,1).fillRoundedRect(186,-80,120,120,22);c.add(g);
      var ic={pot:['pot',.46],counter:['counterIcon',.62],incense:['incense',.82],water:['mw'+Math.min(3,1+S.up.water),.46],tea:['mt'+Math.min(3,1+S.up.tea),.46]}[u.k];c.add(sc.add.image(246,-22,ic[0]).setScale(ic[1]));
      c.add(T(sc,170,-56,u.n,32,COL.ink,'800',{align:'right'}).setOrigin(1,.5));
      c.add(T(sc,170,-12,u.d,20,'#4d6064','600',{align:'right',wordWrap:{width:250,useAdvancedWrap:true}}).setOrigin(1,.5));
      for(var k=0;k<max;k++){var bx=170-k*62;var bg=sc.add.graphics();bg.fillStyle(k<lv?0x3fae62:0xe2ddd2,1).fillRoundedRect(bx-54,40,54,16,8);c.add(bg);}
      if(lv>=max)c.add(T(sc,-200,0,'كامل',30,COL.green));
      else if(locked)c.add(T(sc,-200,0,'تتفتح بعد '+STAGES[u.need-1].n,24,'#8a7a5a','600',{align:'center',wordWrap:{width:200,useAdvancedWrap:true}}));
      else{var cost=u.cost[lv],can=S.coins>=cost;
        var b=btn(sc,-200,0,200,84,'',can?COL.sun:'#ddd','#3a2a00',function(){if(S.coins<cost){SFX.bad();return;}S.coins-=cost;S.up[u.k]++;save();SFX.coin();burst(sc,W/2-200,y,null,18);sc.draw();},30);
        b.add(sc.add.image(-56,-2,'coin').setDisplaySize(40,40));b.label.setText(String(cost)).setX(16);c.add(b);}
    });
    if(!this.drawn)T(this,W/2,1200,'التطويرات تخدم في كل العزومات',24,'#4d6064','600');this.drawn=true;
  }});

window.addEventListener('load',function(){
  window.__G=new Phaser.Game({type:Phaser.AUTO,parent:'game',backgroundColor:'#0d5c63',scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH,width:W,height:GH},
    input:{activePointers:2},scene:[Boot,Splash,Menu,MapS,Intro,Feast,Fridge,Result,Shop]});
});
})();
