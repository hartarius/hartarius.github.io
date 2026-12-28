import * as T from './three.module.min.js'
const view=document.querySelector('#model'),btn=document.querySelector('#pause')
if(view.getContext("webgl2",{alpha:true,antialias:true})){
const scene=new T.Scene(),cam=new T.OrthographicCamera(-4,4,4,-4,.1,100),renderer=new T.WebGLRenderer({canvas:view,alpha:true,antialias:true})
renderer.setPixelRatio(Math.min(devicePixelRatio,2))
const pi=Math.PI, V=T.Vector3, mat=(color,metalness=.46,roughness=.34)=>new T.MeshStandardMaterial({color,metalness,roughness})
const pearl=mat(0xe5e3d9,.36),metal=mat(0xa2a8a4,.77,.22),ink=mat(0x24262a,.43),rubber=mat(0x101117,.1,.58),gold=mat(0xf1a061,.49)
let env=document.createElement('canvas');env.width=1024;env.height=512
let ctx=env.getContext('2d'),grad=ctx.createLinearGradient(0,0,0,512)
;['#f7f5ff','#8992af','#374057','#fce1c5','#565765','#1f2433'].forEach((v,i)=>grad.addColorStop(i/5,v));ctx.fillStyle=grad;ctx.fillRect(0,0,1024,512)
for(let x of [30,245,550,640,900]){ctx.fillStyle='#ffffff';ctx.fillRect(x,70,45,230);ctx.fillStyle='#161821';ctx.fillRect(x+46,50,34,300)}
const map=new T.CanvasTexture(env);map.mapping=T.EquirectangularReflectionMapping;map.colorSpace=T.SRGBColorSpace;scene.environment=map
function add(p,m,x=0,y=0,z=0){p.add(m);m.position.set(x,y,z);return m}
const group=(p,...pos)=>add(p,new T.Group(),...pos),mesh=(p,geo,m,...pos)=>add(p,new T.Mesh(geo,m),...pos)
function cyl(p,m,r,h,y=0,r2=r,x=0,z=0){return mesh(p,new T.CylinderGeometry(r2,r,h,64),m,x,y,z)}
function box(p,m,w,h,d,x,y,z){return mesh(p,new T.BoxGeometry(w,h,d),m,x,y,z)}
function cable(p,points,r,m){mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>new V(...a))),48,r,12),m)}
function bolts(p,r,y,n,size){for(let i=0;i<n;i++){let a=2*pi*i/n,x=r*Math.sin(a),z=r*Math.cos(a);cyl(p,metal,size,.024,y,size,x,z);mesh(p,new T.CylinderGeometry(size*.56,size*.56,.026,6),rubber,x,y,z)}}
function joint(p,r){let q=group(p);q.rotation.x=pi/2
for(let [m,s,l,t] of [[ink,1,1.65,0],[metal,.97,.06,.82],[pearl,.96,.27,.98],[rubber,.81,.06,1.13],[metal,.76,.05,1.18],[ink,.69,.09,1.23],[metal,.44,.025,1.28],[rubber,.39,.04,1.3],[ink,.32,.04,1.33],[metal,.85,.14,-.87],[rubber,.69,.5,-1.16]])cyl(q,m,r*s,r*l,r*t)
bolts(q,r*.565,r*1.28,8,r*.066)
mesh(q,new T.TorusGeometry(r*.355,.012,10,64),gold,0,r*1.33,0).rotation.x=pi/2}
function link(p,h,r){for(let [m,y,len,a,b] of [[ink,0,.16,1,1],[metal,.16,.03,1,1],[pearl,.19,.13,1,.82],[pearl,.32,.43,.82,.72],[metal,.75,.015,.72,.72],[ink,.765,.08,.72,.72],[pearl,.845,.155,.76,.87]])cyl(p,m,r*a,h*len,h*(y+len/2),r*b)
for(let j of [-1,1]){cyl(p,metal,.047,h*.48,h*.53,.047,j*r*.81,0);for(let k of [.33,.69])cyl(p,ink,.075,.12,h*k,.075,j*r*.81,0)}
for(let i=0;i<5;i++)box(p,rubber,r*.56,.034,.035,0,h*.38+.072*i,r*(.799-.005*i))
cable(p,[[0,.1,-r],[r*.93,h*.28,-r],[r*1.17,h*.58,-r*.65],[r*.9,h*.94,-r],[0,h,-r]],.058,rubber)}
const root=group(scene,1.47,0,0)
for(let [m,r,t,h,y] of [[rubber,1.04,1.04,.1,.05],[metal,1.02,1.02,.06,.13],[ink,1,.98,.16,.24],[pearl,.85,.68,.38,.51],[rubber,.69,.69,.08,.74],[metal,.7,.7,.06,.81],[ink,.68,.56,.44,1.06]])cyl(root,m,r,h,y,t)
bolts(root,.917,.325,12,.057)
const base=group(root,0,1.27),shoulder=group(base);joint(shoulder,.64);link(shoulder,3.32,.55)
const elbow=group(shoulder,0,3.32);joint(elbow,.53);link(elbow,3.35,.425)
const wrist=group(elbow,0,3.35);joint(wrist,.34)
for(let [m,r,h,y] of [[ink,.29,.42,.29],[metal,.26,.22,.59],[rubber,.24,.14,.75],[gold,.245,.048,.835],[ink,.25,.16,.93]])cyl(wrist,m,r,h,y)
let hand=group(wrist,0,1);box(hand,ink,.84,.24,.43,0,.1,0)
const jaws=[-1,1].map(s=>{let a=group(hand);box(a,metal,.16,.42,.28,0,.37,0);box(a,ink,.14,.46,.19,-s*.055,.72,0);box(a,metal,.17,.09,.19,-s*.1,.92,0);for(let y of [.29,.46])mesh(a,new T.CylinderGeometry(.04,.04,.03,8),rubber,0,y,.14).rotation.x=pi/2;return a})
for(let i of [-1,1])cable(shoulder,[[.45,2.58,i*.19],[.78,3.52,i*.19],[.15,4.08,i*.19],[-.62,3.92,i*.19],[-.8,3.21,i*.19]],.066,rubber)
let shadow=document.createElement('canvas');shadow.width=shadow.height=256;let sc=shadow.getContext('2d'),sg=sc.createRadialGradient(128,128,1,128,128,128);sg.addColorStop(0,'#13111fee');sg.addColorStop(.48,'#14132170');sg.addColorStop(1,'#15152700');sc.fillStyle=sg;sc.fillRect(0,0,256,256)
mesh(root,new T.PlaneGeometry(5.5,3.8),new T.MeshBasicMaterial({map:new T.CanvasTexture(shadow),transparent:true,depthWrite:false}),0,-.008,0).rotation.x=-pi/2
add(scene,new T.DirectionalLight(0xfff4e1,2.5),-5,7,3);add(scene,new T.DirectionalLight(0xc1d8ff,2),4,3,-4);add(scene,new T.DirectionalLight(0xffca93,1.3),-2,-4,1)
cam.position.set(-3,6,18);cam.lookAt(0,2.55,0)
function resize(){let w=view.clientWidth,h=view.clientHeight,l=Math.max(6.93,7.1*h/w);cam.left=-l*w/h/2;cam.right=-cam.left;cam.top=l/2;cam.bottom=-l/2;cam.updateProjectionMatrix();renderer.setSize(w,h,false)}
resize();new ResizeObserver(resize).observe(view)
let pause=matchMedia('(prefers-reduced-motion: reduce)').matches,t=0,prev=0,start,angle=.06,visible=true
function label(){btn.textContent=pause?'▶':'Ⅱ';btn.setAttribute('aria-label',pause?'Animasyonu başlat':'Animasyonu durdur')}
btn.onclick=()=>{pause=!pause;label()};label()
view.onpointerdown=e=>{start=e.clientX;view.setPointerCapture(e.pointerId)}
view.onpointermove=e=>{if(start!=null){angle+=(e.clientX-start)*.01;start=e.clientX}}
view.onlostpointercapture=()=>start=null
new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(view)
function frame(ms){requestAnimationFrame(frame);let dt=Math.min(ms-prev,50);prev=ms;if(!visible)return
if(!pause&&start==null)t+=dt*.001
let a=Math.sin(t*.79),b=Math.sin(t*1.22)
base.rotation.y=angle+.24*Math.sin(t*.64)
root.position.x=1.47*Math.cos(base.rotation.y)+.23*Math.sin(base.rotation.y);shoulder.rotation.z=-.24+.105*a;elbow.rotation.z=2.02-.16*a+.092*b
wrist.rotation.z=.82+.24*Math.sin(t*1.35);hand.rotation.y=.58*Math.sin(t*.93)
jaws.forEach((q,i)=>q.position.x=(i?1:-1)*(.266+.079*Math.sin(2*t)))
renderer.render(scene,cam)}
frame(0)

}else{
const c=view.getContext('2d'), dark='#1d1c20',light='#eee9db'
let pause=matchMedia('(prefers-reduced-motion: reduce)').matches,t=0,last=0,offset=0,x=null
function label(){btn.textContent=pause?'▶':'Ⅱ';btn.setAttribute('aria-label',pause?'Animasyonu başlat':'Animasyonu durdur')}
btn.onclick=()=>{pause=!pause;label()};label()
view.onpointerdown=e=>{x=e.clientX;view.setPointerCapture(e.pointerId)}
view.onlostpointercapture=()=>x=null
view.onpointermove=e=>{if(x!==null){offset+=(e.clientX-x)/85;x=e.clientX}}
function box(a,b,w,h,r,color){c.fillStyle=color;c.beginPath();c.roundRect(a,b,w,h,r);c.fill()}
function joint(r){for(const [k,color] of [[1,dark],[.91,light],[.72,'#959290'],[.63,dark],[.39,'#46454a'],[.26,'#ff9047']]){c.beginPath();c.arc(0,0,r*k,0,7);c.fillStyle=color;c.fill()}}
function link(l,w,a){
c.rotate(a);box(-w/2,-l,w,l,w/4,dark);box(4-w/2,-l,w-8,l,12,light);box(6-w/2,-l,w/5,l,8,'#aaa79e');box(-5,-l+25,10,l-50,4,dark);joint(w*.71);c.translate(0,-l)}
function draw(ms){
requestAnimationFrame(draw);if(!pause&&x===null)t+=Math.min(ms-last,50)/1000;last=ms
const w=view.clientWidth*2,h=view.clientHeight*2
if(view.width!==w||view.height!==h){view.width=w;view.height=h}
c.resetTransform();c.clearRect(0,0,w,h);c.translate(w*.62,h*.84);let s=Math.min(w/600,h/505);c.scale(s,s)
box(-100,32,200,19,7,dark);box(-78,0,156,34,8,light);box(-62,-27,124,29,7,dark)
let a=Math.sin(t*.81+offset)
link(224,72,.34+.16*a);link(195,55,-1.66-.34*a);link(66,40,-1.05+.21*Math.sin(t+offset))
joint(24);c.rotate(-.65);box(-35,-35,70,18,4,dark)
for(let d of [-1,1])box(d*(21+6*Math.sin(t*2))-5,-74,10,40,3,dark)}
draw(0)}
