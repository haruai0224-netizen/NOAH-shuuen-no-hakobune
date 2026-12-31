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
 const phrase=act(c,img,s)
 c.drawImage(img[dragon],36,300,266,266)
 c.shadowColor='black';c.shadowBlur=6
 panel(354,14,572,50)
 text('「'+phrase+'」',640,47,22)
 text('L V .   '+String(s.lv||6).padStart(2,'0'),37,53,25,gold,'left')
 panel(1148,22,90,47);text('× '+speed,1193,54,24,gold)
 for(let j=0;j<2;j++){
 let x=j?978:28,y=j?114:540
 panel(x,y,274,77)
 text(j?'N O A H':s.name,x+17,y+33,22,gold,'left')
 text(j?'1,440 / 1,800':'350 / 400',x+256,y+32,16,white,'right')
 line(x+18,y+49,238);c.fillStyle=j?'#df305c':'#54d6cb';c.fillRect(x+18,y+52,j?190:208,8)
 }
 text('T U R N   '+String(s.turn||1).padStart(2,'0'),1115,222,17,gold)
 cast(c,img,s)
 if(t>=1210){panel(858,556,167,51);text(reaction(roll)[0],941,590,23,gold)}
 for(let j=0;j<4;j++){let x=217+j*216;panel(x,645,198,54,j===1?'#6e1729f7':'#110c14f0');text(['再　賽','賽を振る','竜核盤','恩　寵'][j],x+99,680,21)}
 c.restore()
}
