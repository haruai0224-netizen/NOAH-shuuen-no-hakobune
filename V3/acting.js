// A cue has two breaths. Each symbol is a 105 ms exposure, dots hold silence.
const cues={
 pin:['えっ。','ちょっと、今の見た？','e..','oo.o.ima.mia','shock'],
 triple:['三つとも？','……その顔、ずるい。','iuoo','..oo.ao..uui','shock'],
 high:['へえ。','まだ、隠してたんだ。','ee','aa..auiea.a','smile'],
 laugh:['ふふっ。','今の、なしにしよっか？','uu.','iao..aiiio.a','laugh'],
 none:['ね、もう一回。','今度は私が見てるから。','e.oo.i.ai','o.oa.aaia.ieuaa','smile'],
 pair:['その目でいくの？','……ほんとに？','ooeeiuo','..o.oi','smile'],
 again:['また？','その賽、貸して。','aa','ooai..aie','laugh'],
 tense:['待って。','……もう少し、ここにいて。','a.e','..oo.uoi..ooiie','fear'],
 late:['よかったね。','……うん。よかった。','oa.ae','..u...oa.a','soft'],
 quiet:['もう一回だけ。','……だめ？','ooi.aiae','..ae','soft'],
 rain:['ねえ。','雨の音、聞こえる？','ee','aeooo..ioeu','soft']
}
function reaction(d){
 const [a,b,c]=[...d].sort((x,y)=>x-y)
 if(a===c)return a===1?['ピンゾロ','pin']:[a+'のゾロ目','triple']
 if(a===4&&b===5&&c===6)return ['シゴロ','high']
 if(a===1&&b===2&&c===3)return ['ヒフミ','laugh']
 if(a!==b&&b!==c)return ['目なし','none']
 return [(a===b?c:a)+'の目','pair']
}
function pick(s){
 const k=reaction(s.roll)[1],big=['pin','triple','high'].includes(k)
 if(s.lv>=36)return big?(s.lv>=45?'late':'tense'):'quiet'
 if(s.prev===k&&s.repeat)return 'again'
 if(s.lv>=15&&k==='none')return 'rain'
 return k
}
// Match the center of each eye line and the resting lips to the same portrait.
const eyes={talk1:[0,0],react0:[6,-14],react1:[6,-14],react2:[4,5],emote0:[2,6],emote1:[2,6],emote2:[2,6],emote3:[2,6]}
const lips={talk2:[0,-3],talk3:[0,-3],react0:[6,-19],react1:[6,-19],react2:[4,3],emote0:[2,5],emote1:[2,4],emote2:[2,5],emote3:[2,5]}
const cache=new WeakMap()
function patch(c,img,key,eye){
 if(key==='talk0')return
 const face=img[key], [dx,dy]=(eye?eyes:lips)[key]
 if(!cache.has(face))cache.set(face,{})
 const bin=cache.get(face),w=eye?266:86,h=eye?146:60,x=eye?197:299,y=eye?178:305
 if(!bin[eye]){
  const q=typeof document!=='undefined'?document.createElement('canvas'):createCanvas(w,h)
  q.width=w;q.height=h
  const b=q.getContext('2d')
  b.drawImage(face,dx-x,dy-y)
  b.globalCompositeOperation='destination-in'
  b.translate(w/2,h/2);b.scale(w/2,h/2)
  const g=b.createRadialGradient(0,0,0,0,0,1)
  g.addColorStop(.78,'#000');g.addColorStop(1,'#0000')
  b.fillStyle=g;b.fillRect(-1,-1,2,2);bin[eye]=q
 }
 c.drawImage(bin[eye],x,y)
}
function perform(s){
 const t=s.t,k=pick(s),[a,b,p,q,m]=cues[k],late=s.lv>=36
 let eye=late?'emote3':'talk0',lip=eye,line='……',dip=0,tilt=0
 const u=t-1210,wait=late?800:440,start2=wait+p.length*105+(late?555:330),end=start2+q.length*105
 const ease=x=>.5-.5*Math.cos(Math.PI*Math.max(0,Math.min(1,x)))
 const beat=(v,d)=>Math.sin(Math.PI*Math.min(1,Math.max(0,v/d)))**2
 if(t<0||u>end+1030){
  const cycle=s.clock%11860
  if([2070,5640,5900,10410].some(n=>Math.abs(cycle-n)<55))eye='talk1'
  if(cycle>7900&&cycle<8540){eye='react0';dip=4*beat(cycle-7900,640)}
  line=late?'……まだ、ここにいてくれる？':'あと一回だけ、私と遊んでいく？'
 }else if(u<130){
  eye=t<85?eye:t<170?'talk1':t<820?'react0':'react1'
  lip='react0';dip=6*ease(t/300);tilt=.013*ease((t-550)/380)
 }else{
  const shock=m==='shock',laugh=m==='laugh',fear=m==='fear'
  dip=6*(1-ease((u-130)/180))-(shock?6:2)*beat(u-135,490)+3*beat(u-start2+120,440)
  tilt=(late?-.022:.026)*ease((u-185)/570)*(1-ease((u-end)/840))
  eye=shock?'react2':late?'emote2':'emote0'
  lip=shock||fear?'react2':late?'react0':'emote0'
  if(u>=wait){line=a;lip=laugh?'talk0':shock||late?'react0':'talk0'
   if(laugh){eye='emote1';dip+=4*beat(u-wait,250)+3*beat(u-wait-220,250)}
   if(u>start2-(late?430:210))eye=late?'react0':'talk1'
   if(u>=start2-80){eye=late?(fear?'emote2':'emote3'):shock?'talk0':'emote0';lip=late?'react0':'talk0'}
   if(u>=start2)line=a+b
   const v=u>=start2?q[Math.floor((u-start2)/105)]:p[Math.floor((u-wait)/105)]
   if(v&&'aiueo'.includes(v))lip=laugh&&u<start2?'emote1':({a:late?'emote2':'talk3',i:late?'react1':'emote0',e:late?'emote2':'react2',o:'talk2',u:'react1'})[v]
   if(u>=end){eye=fear?'react0':late?'emote3':shock?'emote1':'talk0';lip=fear?'react0':late?'emote3':shock?'emote0':'talk0'}
   if(u>end+650){eye=u<end+760?'talk1':late?'emote3':'talk0';lip=late?'emote3':'talk0'}
  }
 }
 return {eye,lip,line,dip,tilt}
}
function act(c,img,s){
 if(s.face!=='auto'){
  const w=s.face==='base'?495:444
  c.drawImage(img[s.face],640-w/2,78,w,444);return '……'
 }
 const {eye,lip,line,dip,tilt}=perform(s)
 c.save()
 c.translate(640,529+dip+1.8*Math.sin(s.clock/708))
 c.rotate(tilt);c.scale(.73,.73);c.translate(-313.5,-627)
 c.drawImage(img.talk0,0,0)
 patch(c,img,eye,true);patch(c,img,lip,false)
 c.restore()
 return line
}
function cast(c,img,s){
 c.save();c.shadowBlur=0
 for(let i=0;i<3;i++){
 const u=Math.min(1,Math.max(0,(s.t<0?1210:s.t)/(780+i*215))),x=640+(i-1)*(128-20*(1-u)),lift=Math.abs(Math.sin(u*Math.PI*3))*23*(1-u)**1.5
 const y=578-lift,sz=79-18*Math.sin(u*Math.PI)
 let g=c.createRadialGradient(x,604,1,x,604,65)
 g.addColorStop(0,'#000');g.addColorStop(1,'#05011000')
 c.fillStyle=g;c.fillRect(x-65,539,130,130)
 jewelDie(c,img,s.roll[i],x,y,sz,u,i)
 let f=(s.t-780-i*215)/360
 if(f>=0&&f<1){c.save();c.translate(x-34+f*66,y-36);c.globalAlpha=Math.sin(Math.PI*f);c.fillStyle='#fff7cf';c.beginPath();c.moveTo(-18,0);c.lineTo(-2,-2);c.lineTo(0,-13);c.lineTo(2,-2);c.lineTo(18,0);c.lineTo(2,2);c.lineTo(0,13);c.lineTo(-2,2);c.fill();c.restore()}
 }
 c.restore()
}
