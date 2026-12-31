const cues=['hall','floor','candle','road','hull','ark','pier','river','room','room','room']
function render(c,images,k,t,d){
 const W=1280,H=720,pi=Math.PI*2, sin=Math.sin
 const key=k===10?(t<3?'room':t<6?'ward':t<9?'truck':'rain'):cues[k]
 c.save();c.fillStyle='black';c.fillRect(0,0,W,H);c.drawImage(images[key],0,0,W,H)
 if(key==='room'){
 c.drawImage(images[k===8?'08':k===9?'10':'11'],390,12,500,500)
 if(k===8)c.drawImage(images.core,510,386,260,260)
 }
 c.globalCompositeOperation='lighter'
 for(let i=0;i<230;i++){
 const rand=j=>Math.abs(sin(i*73.35+j*7.9)*135.13)%1,s=rand(4),x=W*rand(1),y=H*rand(2)
 if(['road','truck','rain','hull','river','pier','ark'].includes(key)){
 let v=(y+t*(580+650*s))%780
 c.strokeStyle='rgba(196,221,255,'+(.08+.19*s)+')';c.lineWidth=.5+s
 c.beginPath();c.moveTo(x-v*.13+50,v);c.lineTo(x-v*.13+48-s*3,v+14+s*22);c.stroke()
 }else if(key!=='ward'){
 c.fillStyle='rgba(255,201,135,'+(.15+.13*sin(3*t+i))+')'
 c.beginPath();c.arc(x+9*sin(i+t),((y-t*(10+6*s)+720)%720),s*2,0,pi);c.fill()
 }
 }
 function glow(x,y,r,a,col){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'transparent');c.globalAlpha=a;c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
 if(key==='candle')glow(390,290,290,.24+.11*sin(t*9)+.06*sin(t*21),'orange')
 if(k===8)glow(640,520,320,.2+.33*Math.pow(sin(t*4),8),'#72dfff')
 if(['river','ark','hull','truck'].includes(key))glow(640,260,930,Math.exp(-((t%3-2.25)**2)*15)*.52,'#caeaff')
 if(k===0)glow(640,146,420,.2+.1*sin(t*2),'#86baff')
 c.globalCompositeOperation='source-over';c.globalAlpha=1
 let dt=k===10?Math.min(...[0,3,6,9,15].map(a=>Math.abs(t-a))):Math.min(t,d-t)
 c.fillStyle='rgba(3,3,10,'+Math.max(0,1-dt/(k===10&&t>12?1.6:.42))+')';c.fillRect(0,0,W,H);c.restore()
}
