function jewelDie(c,img,n,x,y,size,k=0,i=1){
 const {sin,cos,PI}=Math, r=1-k, pitch=.19+PI*2*(i+1)*r*r,yaw=(i-1)*.20+.045+PI*2*r*r,spin=(i-1)*.055+sin(PI*r)*.35
 // Local axes projected onto the tabletop camera
 const X=[cos(yaw),0,-sin(yaw)],Y=[sin(yaw)*sin(pitch),cos(pitch),cos(yaw)*sin(pitch)],Z=[sin(yaw)*cos(pitch),-sin(pitch),cos(yaw)*cos(pitch)]
 const neg=v=>v.map(a=>-a),a=[0,3,3,6,1,3,4][n],b=[0,2,6,2,2,1,2][n]
 c.save();c.translate(x,y);c.rotate(spin);c.scale(size,size)
 for(let [id,u,v,w] of [[n,X,Y,Z],[7-n,neg(X),Y,neg(Z)],[a,neg(Z),Y,X],[7-a,Z,Y,neg(X)],[b,X,neg(Z),Y],[7-b,X,Z,neg(Y)]]){
 if(w[2]<.002)continue
 c.save();c.transform(u[0],u[1],v[0],v[1],w[0]/2,w[1]/2)
 c.drawImage(img['die'+id],-.505,-.505,1.01,1.01)
 c.fillStyle='rgba(6,2,15,'+.79*(1-w[2])+')';c.fillRect(-.5,-.5,1,1)
 c.strokeStyle=w[0]<0?'#f9b278':'#ffd997';c.lineWidth=.012;c.strokeRect(-.497,-.497,.994,.994)
 c.restore()
 }
 c.restore()
}
