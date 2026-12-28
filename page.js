const $=s=>document.querySelector(s),d=$('dialog')
$('#read').onclick=()=>{d.showModal();d.scrollTop=0}

$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$('nav').onclick=()=>{$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('arrive');io.unobserve(e.target)}}))
document.querySelectorAll('section:not(#home)>div,section article,footer').forEach(e=>io.observe(e))
let c=$('#dots'),g=c.getContext('2d')
function paint(){let w=c.width=c.clientWidth*2,h=c.height=c.clientHeight*2
for(let y=0;y<h;y+=14)for(let x=0;x<w;x+=13){if(Math.random()<.48)continue;g.fillStyle='rgba(255,249,232,'+(.08+.58*Math.sin(y/h*Math.PI)*(x/w)**.7)+')';g.beginPath();g.arc(x,y,1.8,0,7);g.fill()}}
paint();addEventListener('resize',paint)

let noticeTimer
document.querySelectorAll('.copy').forEach(btn=>btn.onclick=async()=>{
 const a=btn.previousElementSibling,feedback=document.querySelector('#feedback')
 let done=false
 try{await navigator.clipboard.writeText(a.textContent);done=true}catch{
 const selection=window.getSelection(),r=document.createRange();r.selectNodeContents(a);selection.removeAllRanges();selection.addRange(r)
 try{done=document.execCommand('copy')}catch{}
 if(done)selection.removeAllRanges()
 }
 feedback.textContent=done?(a.classList.contains('phone')?'Telefon numarası kopyalandı.':'E-posta adresi kopyalandı.'):'Metin seçildi. Kopyala komutunu kullanabilirsin.'
 clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>feedback.textContent='',3200)
})

;(()=>{
const photos={
 axis:[['axis','AXIS · Sistem mimarisi','İYTE Robotik Laboratuvarı','https://robotics.iyte.edu.tr/axis/']],
 ecowheels:[['ecowheels','EcoWheels · TEKNOFEST İzmir 2023','Haberler.com','https://www.haberler.com/teknoloji/teknofest-izmir-de-universite-ogrencileri-tarafindan-gelistirilen-elektrikli-otomobiller-sergileniyo-16374189-haberi/']],
 toyota:[['toyota-staj','Toyota · Gövde bölümü']],
 eco:[['eco-rover','EcoRover · Ön görünüm','DHA / Gündeme Bakış','https://www.gundemebakis.com/ieulu-ogrencilerden-uzay-kesfi-icin-yerli-robot'],['eco-ieu','EcoRover · Yan görünüm','İzmir Ekonomi Üniversitesi','https://www.ieu.edu.tr/tr/news/type/read/id/10181']],
 aks:[['aks-cift','Çift dingilli tekne römorku','AKS Römork','https://www.aksromork.com.tr/'],['aks-tek','Tek dingilli tekne römorku','AKS Römork','https://www.aksromork.com.tr/']]
}
const v=document.querySelector('#viewer'),pic=v.querySelector('img'),[close,prev,next]=v.querySelectorAll('button')
let list,i
function show(n){
 i=(n+list.length)%list.length
 const [file,title,credit,url]=list[i]
 pic.parentElement.className='shot '+file
 pic.src=file+(file==='axis'?'.png':'.jpg');pic.alt=title
 v.querySelector('strong').textContent=title
 v.classList.toggle('single',list.length===1&&!url);v.classList.toggle('sourceOnly',list.length===1&&!!url)
 if(list.length===1&&!url)return
 const link=document.createElement('a')
 link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.textContent=credit+' ↗'
 if(list.length===1){v.querySelector('span').replaceChildren(link);return}
 v.querySelector('span').replaceChildren((i+1)+' / '+list.length,document.createElement('br'),link)
}
document.querySelectorAll('.photos').forEach(b=>b.onclick=()=>{list=photos[b.dataset.set];show(0);v.showModal()})
close.onclick=()=>v.close();prev.onclick=()=>show(i-1);next.onclick=()=>show(i+1)
v.onkeydown=e=>{if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)}
v.onclick=e=>{if(e.target===v&&e.clientY!==0){let r=v.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)v.close()}}
})()
