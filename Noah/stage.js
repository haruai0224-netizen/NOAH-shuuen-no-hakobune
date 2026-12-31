function stage(c,img,s){
 const {face,dragon,roll,t,speed}=s
 const gold='#edd099',white='#fff5df',pi=Math.PI
 const line=(x,y,w)=>{c.fillStyle=gold;c.fillRect(x,y,w,1)}
 function text(a,x,y,n,col=white,align='center'){c.font='bold '+n+'px "Noto Serif CJK JP",serif';c.fillStyle=col;c.textAlign=align;c.fillText(a,x,y)}
 function panel(x,y,w,h,fill='#0b080fdf'){
 c.beginPath();let b=9;c.moveTo(x+b,y);for(let p of [[x+w-b,y],[x+w,y+b],[x+w,y+h-b],[x+w-b,y+h],[x+b,y+h],[x,y+h-b],[x,y+b]])c.lineTo(...p)
 c.closePath();c.fillStyle=fill;c.fill();c.strokeStyle='#bd9768';c.lineWidth=1.4;c.stroke()
 }
 c.save();c.drawImage(img.room,0,0,1280,720)
 const base=face==='base',h=base?452:444,w=base?h*1312/1199:h
 c.drawImage(img[face],640-w/2,(base?519:509)-h,w,h)
 c.drawImage(img[dragon],36,300,266,266)
 c.shadowColor='black';c.shadowBlur=6
 panel(354,14,572,50)
 text('「あと一回だけ、私と遊んでいく？」',640,47,22)
 text('L V .   0 6',37,53,25,gold,'left')
 panel(1148,22,90,47);text('× '+speed,1193,54,24,gold)
 for(let j=0;j<2;j++){
 let x=j?978:28,y=j?114:540
 panel(x,y,274,77)
 text(j?'N O A H':s.name,x+17,y+33,22,gold,'left')
 text(j?'1,440 / 1,800':'350 / 400',x+256,y+32,16,white,'right')
 line(x+18,y+49,238);c.fillStyle=j?'#df305c':'#54d6cb';c.fillRect(x+18,y+52,j?190:208,8)
 }
 text('T U R N   0 3',1115,222,17,gold)
 for(let i=0;i<3;i++){
 c.save();let a=Math.max(0,1-t/(580+i*80));c.translate(532+108*i,582-Math.abs(Math.sin(a*8))*14*a);c.rotate(a*11+(i-1)*.045)
 c.drawImage(img['die'+(a?1+Math.floor(a*20)%6:roll[i])],-41,-41,82,82);c.restore()
 }
 for(let j=0;j<4;j++){let x=217+j*216;panel(x,645,198,54,j===1?'#6e1729f7':'#110c14f0');text(['再　賽','賽を振る','竜核盤','恩　寵'][j],x+99,680,21)}
 c.restore()
}
