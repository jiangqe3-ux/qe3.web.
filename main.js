const $=s=>document.querySelector(s),D=window.SITE_DATA,P=[0,3,6,1,2,5,4].map(i=>D.PROJECTS[i]),dlg=$('dialog'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
let lang="zh",filter='all'
try{if(localStorage.getItem('qe3-language')==='en')lang='en'}catch{}
const t=v=>v?.[lang]||'',tr=(z,e)=>lang==='zh'?z:e
// Prefer the native asset on small displays and the wide delivery asset at 2K or high pixel density.
const wideName=file=>'hd/'+file.split('/').pop()
const wideDisplay=matchMedia('(min-width: 1920px), (min-resolution: 1.5dppx)')
function rendition(file){
 return wideDisplay.matches&&!(sizes[file]?.[0]>=2560)?wideName(file):file
}
function art(i){
 const file=i===3?'spark-cover.webp':i===4?'serum-cover.webp':P[i].thumb.file
 return `<span class="art art-${i}"><img draggable="false" class="c${i}" decoding="async" data-native="${file}" src="${rendition(file)}" alt=""><b>↗</b></span>`
}
// Source coordinates keep the live type aligned at any zoom level.
function typeset(file,w,h){
 const name=file.split('/').pop()
 const rect=(x,y,width,height,fill='#fbfbfb',r=0)=>`<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${r}" fill="${fill}"/>`
 const line=(x,y,size,value,weight=400,fill='#151519',anchor='middle')=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}">${value}</text>`
 let html=''
 if(name==='muse-ai-part-01.webp'){
  html=rect(64,940,846,49)+line(487,982,35,'让灵感被理解 <tspan fill="#4939db">·</tspan> 让创造更简单 <tspan fill="#4939db">·</tspan> 让知识产生价值',700)
   +rect(120,1012,734,90)
   +line(487,1037,16,'大多数创作者都在不断积累灵感片段，却很少能系统地管理与利用它们。')
   +line(487,1063,16,'Muse AI 将灵感捕捉、知识管理与 AI 辅助创作整合到一个专注的体验中，')
   +line(487,1089,16,'打通从想法到产出的链路，帮助用户把模糊的灵感转化为可沉淀、可复用的创作资产。')
   +rect(215,1165,544,102)+line(487,1187,12,'<tspan letter-spacing="2">FOR CREATORS</tspan>',600,'#433c91')
   +line(487,1220,23,'我们为谁而设计',700)+rect(475,1230,24,1.5,'#453cff')
   +line(487,1254,16,'为相信创意直觉、也需要高效工具协同的创作者而设计。')
  const label=(x,y,width,height,value,size,bg='#09090c',color='#fafafa')=>
   rect(x,y,width,height,bg,2)+line(x+2,y+height*.5+size*.35,size,value,500,color,'start')
  html+=label(407,94,90,19,'晚上好，Lily',11.5,'#111338')
   +label(400,151,129,21,'搜索灵感、项目或笔记…',9.6,'#191a1c','#cdccd2')
   +label(363,196,69,20,'今日灵感',12)
   +['AI 与创意','色彩趋势','品牌故事','视觉参考'].map((title,i)=>{
    const x=398+i*62
    return rect(x-27,261,54,31,i?'#19191c':'#211e2b',4)
     +line(x,273,9.7,title,500,'#fafafa')+line(x,288,8.3,[12,8,6,10][i]+' 条灵感',400,'#ceccd6')
   }).join('')
   +label(363,312,69,20,'创作任务',12)
   +label(393,344,172,19,'为春季新品系列的主视觉概念',10.5,'#18181a')
   +label(405,363,88,15,'截止 5月20日',9,'#18181a','#d1cfd6')
   +label(363,394,69,18,'推荐方案',12)
   +rect(374,429,107,38,'#282337',3)+line(376,444,12,'春日觉醒',500,'white','start')
   +line(376,461,12,'品牌视觉提案',500,'white','start')
   +label(363,570,69,19,'项目进度',12)
   +label(399,599,94,18,'夏日营销活动',10.5,'#18181a')
 }else if(name==='muse-ai-part-02.webp'){
  html=rect(645,158,240,73)+line(653,189,22,'Lily Zhang',700,'#111','start')
   +line(653,216,16,'Muse AI 联合创始人',400,'#484850','start')
   +rect(430,244,530,151)
   +['“ 我们希望 Muse AI 不只是一个工具，','而是每个人的 AI 创意伙伴，','陪你思考、陪你创造、陪你成长。”'].map((s,i)=>line(i?482:455,287+i*45,26,s,500,'#141415','start')).join('')
 }else if(/^IP1-part-0[24]\.webp$/.test(name)){
  const angel=name.endsWith('02.webp'),y=angel?292:836
  html=rect(62,y-46,662,170,'white')+line(393,y,38,'IP DESIGN',800)
   +(angel?line(393,y+26,19,'SHH, IT’S A MAGICAL PAJAMA PARTY',700,'#414144'):'')
   +["Shh, as night falls, the magical world's pajama party begins in secret!",
     "Everyone puts on their fluffy pajamas, gathers around the warm yellow fireplace, and",
     "shares hot cocoa and bedtime stories. There are no troubles here, just gentle",
     "companionship and healing dreams, protecting every pure child's heart."].map((s,i)=>line(393,y+52+18*i,13,s,500,'#46464d')).join('')
  if(angel)html+='<defs><linearGradient id="skyType" x2="1" y2="1"><stop stop-color="#c7dcf5"/><stop offset="1" stop-color="#e4e9f7"/></linearGradient></defs>'
   +rect(486,926,216,102,'url(#skyType)',7)
   +['云云是睡衣派对里温柔的小天使，','像云朵一样轻盈柔软。','她总是带着安静甜甜的微笑，','用星星般的陪伴和温暖，','守护大家的每一个甜梦。'].map((s,i)=>line(493,943+i*18,13,s,500,'#2c5685','start')).join('')
 }
 // A registered hair detail follows the source even when zooming.
 if(name==='IP1-part-05.webp')return '<span aria-hidden="true" class="yunyun"></span>'
 return html?`<svg class="live-type" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">${html}</svg>`:''
}
function board(b){
 const [width,height]=sizes[b]
 const src=width>=2560?b:wideName(b)
 return `<div class="sheet" style="--limit:${width<1000?Math.round(width*1.13):1580}px;aspect-ratio:${width}/${height}"><img loading="lazy" decoding="async" width="${width}" height="${height}" data-source="${b}" onload="this.parentElement.style.setProperty('--detail','url('+this.currentSrc+')')" onerror="this.onerror=null;this.src=this.dataset.source" src="${src}" alt=""><span class="detail-layer" aria-hidden="true"></span>${typeset(b,width,height)}</div>`
}
function toggleBoardZoom(node,event){
 const sheet=event.target.closest('.sheet')||node.querySelector('.sheet')
 const box=sheet.getBoundingClientRect()
 const x=event.target.closest('.sheet')?event.clientX:innerWidth/2
 const y=event.target.closest('.sheet')?event.clientY:box.top
 node.classList.toggle('zoom')
 const next=sheet.getBoundingClientRect()
 node.scrollLeft+=next.left+(x-box.left)*next.width/box.width-x
 dlg.scrollTop+=next.top+(y-box.top)*next.height/box.height-y
}

function videoGallery(videos){
 if(!videos?.length)return ''
 return `<div class="case-videos">${videos.map(v=>`<video controls playsinline preload="none" aria-label="${t(v.title)}" src="${v.src}" poster="${rendition(v.poster)}"></video>`).join('')}</div>`
}
wideDisplay.addEventListener?.('change',()=>{
 document.querySelectorAll('img[data-native]').forEach(img=>img.src=rendition(img.dataset.native))
 document.querySelectorAll('video[poster]').forEach(video=>{
  const item=P[4].videos.find(v=>video.getAttribute('src')===v.src)
  if(item)video.poster=rendition(item.poster)
 })
})
const hero=$('#intro'),scene=$('#scene'),wall=$('#walltext'),list=$('#indexList'),spot=$('#spot'),head=$('header')
const film=document.createElement('section')
film.id='film'
film.innerHTML='<article><h2>Motion<br>studies.</h2><a href="#project/huiboyuntong">Hybotone　↗</a></article>'+P[4].videos.map(v=>'<video muted playsinline loop preload="none" poster="'+rendition(v.poster)+'" src="'+v.src+'"></video>').join('')
spot.after(film)
const reels=[...film.querySelectorAll('video')]
let playing=false
const names=['AI Planet','Meow Coffee','Pajama Party','Spark AI','Hybotone','Melora','Muse AI']
// Each row cycles through the seven cases. Non-consecutive phases break vertical and diagonal repeats.
const covers=[6,0,1,5,4,2,3]
const wallPhases=[0,2,5,3,6,4]
const make=(parent,cls,i)=>{
 const node=document.createElement('button')
 node.className=cls
 node.innerHTML=art(i)
 node.setAttribute('aria-label',names[i])
 node.onclick=()=>{source=node.querySelector('.art');showCase(i)}
 parent.append(node)
 return node
}
const cards=Array.from({length:48},(_,j)=>{
 const i=covers[(j%8+wallPhases[Math.floor(j/8)])%7],el=make(scene,'poster',i)
 el.tabIndex=j<7?0:-1
 return el
})
const pieces=P.map((_,i)=>make(spot,'piece',i))
const rows=names.map((n,i)=>{
 const el=document.createElement('button')
 el.innerText=n;el.onclick=()=>showCase(i);list.append(el);return el
})
let paused=reduce.matches,clock=0,lastTime=0,dirty=true,px=0,py=0,mx=0,my=0
const lenis=new Lenis({duration:.5,easing:t=>1-(1-t)**3,smoothWheel:!reduce.matches,allowNestedScroll:true,anchors:true})
const pause=$('#pause')
pause.onclick=()=>{paused=!paused;pause.textContent=paused?'▶':'Ⅱ';pause.setAttribute('aria-label',paused?'Resume':'Pause');dirty=true}
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5})
const min=Math.min,max=Math.max,cos=Math.cos,sin=Math.sin,pi=Math.PI,tau=pi*2
const mix=(x,y,f)=>x+(y-x)*f,clamp=x=>max(0,min(1,x)),ease=(a,b,v)=>{let t=clamp((v-a)/(b-a));return t*t*(3-2*t)}
const show=(e,on)=>{e.style.visibility=on?'visible':'hidden';e.inert=!on}
function place(el,x,y,h,rx,ry,rz,z){
 el.style.transform='translate(-50%,-50%) translate3d('+x+'px,'+y+'px,0) perspective(1100px) rotateX('+rx+'deg) rotateZ('+rz+'deg) rotateY('+ry+'deg) scale('+h/(el.classList.contains('piece')?pieceH:posterH)+')'
 el.style.zIndex=String(Math.round(z+100))
}
let W,H,M,range,pieceH,posterH
function size(){
 W=innerWidth
 // Rasterize the orbit at its largest displayed size. Only scale down on the GPU.
 pieceH=Math.ceil(Math.min(1400,Math.max(400,W*.47))/5)*5
 posterH=Math.ceil(Math.min(850,Math.max(300,W*.32))/5)*5
 for(const [container,height] of [[scene,posterH],[spot,pieceH]]){
  container.style.setProperty('--plane-h',height+'px')
  container.style.setProperty('--plane-w',height*.8+'px')
 }
 H=$('#stage').clientHeight;M=W<=850;range=$('#home').clientHeight-H
 dirty=true
}
size();addEventListener('resize',size);addEventListener('scroll',()=>dirty=true)
function draw(){
 const u=range>0?scrollY/range*13.45:0,p=u/3
 const out=ease(.03,.17,p),roll=ease(.04,.34,p),zoom=ease(.28,.9,p)
 const mask=ease(.7,.97,p),peel=ease(4.32,6.32,u),intro=ease(5.55,6.32,u)
 const unit=min(W,H),offset=clock*.28
 head.style.transform='translateY('+(-150*ease(0,.09,p))+'%)'
 if(scrollY>range+H||reduce.matches)head.style.transform=''
 show(hero,out<1)
 hero.style.opacity=1-out;hero.style.transform='translateY('+(-out*H*.46)+'px)'
 pause.style.opacity=1;show(pause,true)
 $('#track b').style.top=clamp(u/13.45)*99+'%'
 show(wall,mask>0&&peel<.75)
 wall.style.opacity=ease(.81,.97,p)*(1-ease(0,.75,peel))
 wall.style.transform='translateY('+((1-mask)*100-peel*230)+'px)'
 show(scene,u<6.32)
 const inset=mask*(1-ease(0,.55,peel))*50
 scene.style.clipPath=M?'inset(0 0 '+inset+'% 0)':'inset(0 '+inset+'% 0 0)'
 if(u<6.32)cards.forEach((el,j)=>{
  const front=j<16,first=j<10
  const order=(j%8)*6+Math.floor(j/8)
  const fly=ease(.42+order/47*.36,.58+order/47*.36,p)
  const leave=ease(4.32+order/47*1.16,5.16+order/47*1.16,u)
  if((j>=32&&!fly)||(j>=16&&!roll)||leave>=1){el.style.display='none';return}
  el.style.display='block'
  const a=(first?j/10:(j-10)/6)*tau+(first?offset:-offset)+.26
  const depth=sin(a+.65)
  const radius=first?1:.54
  let x=cos(a)*radius*W*(M?.47:.414)+px*depth*unit*.065
  let y=sin(a)*radius*H*(M?.34:.51)+py*depth*unit*.05
  const startH=unit*(first?(M?.265:.204):.148)*(1+.17*depth)
  let rz=sin(a*2+.2)*35,ry=cos(a*2)*34,rx=sin(a*3)*22
  const b=j*tau/32+clock*.23+roll*1.65+zoom*.67
  const r=unit*(.245+.35*zoom)
  const bookX=r*cos(b),bookY=r*sin(b)*.21+H*.03
  const bookH=unit*(.275+.18*zoom)*(1+.12*sin(b))
  x=mix(x,bookX,roll);y=mix(y,bookY,roll)
  let h=mix(startH,bookH,roll)*(front?1:roll)
  ry=mix(ry,180-b*180/pi,roll)
  rz*=1-roll;rx=mix(rx,-10,roll)
  const col=j%8-3.5,row=Math.floor(j/8)-2.5
  const s=M?W*.34:max(W*.172,H*.27)
  const dx=(col+.16*sin(clock*.36))*s*.846,dy=(row+.2*cos(clock*.27))*s*1.06
  const wx=dx*.913+dy*.407-(M?0:W*.25)
  const wy=(-dx*.407+dy*.913)*.66-(M?H*.25:0)
  const arc=sin(pi*fly)
  x=mix(x,wx,fly)+arc*unit*.1
  y=mix(y,wy,fly)-arc*H*.34
  h=mix(h,s,fly)
  const path=j*tau/8+u
  x=mix(x,(M?0:W*.25)+unit*.21*cos(path),leave)
  y=mix(y,(M?-H*.24:0)+unit*.09*sin(path),leave)-sin(pi*leave)*H*.20
  ry+=leave*68;rx-=leave*74
  const nearTitle=(M?(x<0&&y<-.17*H||x>0&&y>.17*H):Math.abs(x)>W*.19&&y<-.13*H)
  el.style.opacity=1-(1-roll)*(nearTitle ? .28 : y>.32*H ? .4 : 0)
  place(el,x,y,h*(1-leave),mix(rx,49,fly),mix(ry,0,fly),mix(rz,-24,fly),mix(depth,sin(b),roll)*30)
 })
 spot.classList.toggle('stack',u>9.82)
 const stack=ease(9.82,10.92,u),expand=ease(10.95,11.98,u)
 show(list,intro>0&&stack<1);show(spot,intro>0&&expand<1)
 show(film,expand>0)
 if(expand>0){
  const pad=(1-expand)*42
  film.style.clipPath='inset('+pad+'% '+pad+'% round '+(1-expand)*36+'px)'
  film.style.transform='translateY('+(1-expand)*28+'%)'
  film.firstChild.style.opacity=ease(11.6,12.35,u)
  reels.forEach((v,i)=>v.style.transform='scale('+(1+(1-expand)*.5)+') translateY('+(1-expand)*(i%2?1:-1)*25+'%)')
 }
 const play=u>10.8&&!paused&&!dlg.open&&scrollY<range+H
 if(playing!==play){
  playing=play
  reels.forEach(v=>play?v.play().catch(()=>{}):v.pause())
 }
 if(intro>0&&expand<1)categories(u,intro,stack,expand)
}
let hovered=-1
function highlight(i){
 if(hovered===i)return
 hovered=i
 list.classList.toggle('inspecting',i>=0)
 spot.classList.toggle('inspecting',i>=0)
 rows.forEach((row,k)=>{
  row.classList.toggle('highlight',k===i)
  pieces[k].classList.toggle('highlight',k===i)
 })
 dirty=true
}
rows.forEach((row,i)=>{
 row.onpointerenter=e=>{if(e.pointerType!=='touch')highlight(i)}
 row.onfocus=()=>{if(row.matches(':focus-visible'))highlight(i)}
 row.onblur=()=>highlight(-1)
})
list.onpointerleave=()=>highlight(-1)
window.addEventListener('blur',()=>highlight(-1))
function categories(u,intro,stack,expand){
 if(stack>0||intro<.95)highlight(-1)
 const index=clamp((u-6.52)/3)*6
 list.style.opacity=intro*(1-stack)
 list.style.transform='translateY('+((1-intro)*110-stack*160)+'px)'
 const sw=spot.clientWidth,sh=spot.clientHeight,unit=min(sw,sh)
 rows.forEach((row,i)=>{
  let q=hovered<0?max(0,1-Math.abs(index-i)):Number(i===hovered)
  row.style.setProperty('--prefix',q+'em');row.style.opacity=.32+q*.68
 })
 pieces.forEach((el,i)=>{
  const t=i*tau/7+pi/2+.48*sin(clock*.74)+index*.67
  const radius=unit*.35
  const poses=[
   [cos(t)*radius,sin(t)*radius*.24,unit*.32,cos(t)*64,0,sin(t)],
   [cos(t)*radius,sin(t)*radius,unit*.235,0,cos(t)*18,sin(t)],
   [(i%3-1)*unit*.245,(Math.floor(i/3)-1)*unit*.302,unit*.28,0,0,0],
   [0,(i-3)*unit*.71,unit*.675,0,0,0],
   [cos(t)*unit*.34,sin(t*2)*unit*.31,unit*(i===4?.48:.195),0,0,i===4?2:0],
   [(i-5)*unit*.052,0,unit*.72,0,(i-5)*3,i===5?2:-i],
   [(i-3)*unit*.094,unit*.17*sin(t*.7+clock),unit*.33,0,0,i]
  ]
  const j=Math.floor(index),v=ease(.08,.92,index-j)
  const [x,y,h,ry,rz,z]=poses[j].map((val,k)=>mix(val,poses[min(6,j+1)][k],v))
  const centerX=M?0:-W*.26,centerY=M?H*.255:0
  if(i===hovered){
   place(el,0,0,min(sw*.88,sh*1.35)/1.25,0,0,0,99)
   return
  }
  place(el,mix(x,centerX+(i-3)*unit*.034,stack),mix(y,centerY+(expand*.38-.07)*H,stack),mix(h,unit*.54,stack)*intro*(1-expand),0,ry*(1-stack),mix(rz,(i-3)*7,stack),mix(z*10,i,stack))
 })
}
function tick(ms){
 lenis.raf(ms)
 if(playing&&(scrollY>range+H||dlg.open)){playing=false;reels.forEach(v=>v.pause())}
 const dt=min(.05,(ms-lastTime)/1000);lastTime=ms
 if(!dlg.open&&scrollY<=range+H&&(dirty||(!paused&&!reduce.matches))){
  if(!paused&&!reduce.matches){clock+=dt;px+=(mx-px)*.06;py+=(my-py)*.06}
  draw();dirty=false
 }
 requestAnimationFrame(tick)
}
requestAnimationFrame(tick)
// Keep motion on the independent scale property so scroll and hover transforms stay intact.
document.addEventListener('click',event=>{
 const control=event.target.closest?.('button,a[href]')
 if(!control||control.disabled||reduce.matches||!control.animate)return
 const box=control.getBoundingClientRect()
 if(!box.width||!box.height)return
 const depth=Math.min(.075,7/Math.max(box.width,box.height))
 control.animate([{scale:'1'},{scale:String(1-depth),offset:.24},
  {scale:String(1+depth*.23),offset:.66},{scale:'1'}],
  {duration:340,easing:'ease-out'})
 // The pulse survives immediate re-rendering of filters, modes and languages.
 const pulse=document.createElement('span')
 pulse.className='tap-pulse'
 pulse.setAttribute('aria-hidden','true')
 const x=event.detail?event.clientX:box.left+box.width/2
 const y=event.detail?event.clientY:box.top+box.height/2
 pulse.style.left=x+'px'
 pulse.style.top=y+'px'
 ;(control.closest('dialog')||document.body).append(pulse)
 const wave=pulse.animate([{transform:'scale(.28)',opacity:.65},{transform:'scale(1.28)',opacity:0}],
  {duration:410,easing:'cubic-bezier(.19,.78,.32,1)',fill:'forwards'})
 wave.onfinish=wave.oncancel=()=>pulse.remove()
},true)
const folderColors=['#9074ed','#bd8959','#7ba4dc','#71a084','#c07948','#ad6948','#6864b7']
function folder(i,number){
 return `<button type="button" class="folder" aria-label="${t(P[i].title)}" style="--ink-folder:${folderColors[i]}">
  <span class="folder-body" aria-hidden="true">
   <span class="folder-back"></span><span class="folder-paper"></span>${art(i)}
   <span class="folder-lip"><span>${number}</span></span>
  </span></button>`
}
let galleryMode='show',selection=0
const tones=['#e9e4ff','#f3e6d2','#f1e6ee','#e4ecdf','#f2dfcc','#f7e4d2','#e1e3fa']
function archive(f='all'){
 if(filter!==f)selection=0
 filter=f
 const works=$('#works')
 const ids=P.map((p,i)=>i).filter(i=>f==='all'||f===P[i].category||f==='internship'&&D.INTERNSHIPS.some(j=>j.linkedProject===P[i].slug))
 const cats=[['all',tr('全部','All')],...D.CATEGORIES.map(c=>[c.id,t(c.name)])]
 const num=n=>String(n).padStart(2,'0')
 const grid=galleryMode==='grid'
 works.innerHTML=`<div class="workhead"><h2>${tr('作品索引','Work Index')}<sup> / ${num(ids.length)}</sup></h2>
 <div class="languages modes"><button data-mode="show" aria-pressed="${!grid}">${tr('展廊','Gallery')}</button><button data-mode="grid" aria-pressed="${grid}">${tr('网格','Grid')}</button></div></div>
 <div id="filters">${cats.map(([id,n])=>`<button data-filter="${id}" class="${id===f?'chosen':''}" aria-pressed="${id===f}">${n}</button>`).join('')}</div>
 <div class="${grid?'grid '+(f==='all'?'editorial':'filtered'):'showcase'}"></div>`
 works.querySelectorAll('[data-filter]').forEach(el=>el.onclick=()=>archive(el.dataset.filter))
 works.querySelectorAll('[data-mode]').forEach(el=>el.onclick=()=>{galleryMode=el.dataset.mode;archive(filter)})
 works.onkeydown=null
 if(grid){
  works.querySelector('.grid').innerHTML=ids.map(i=>`<button class="tile item-${i}" onclick="showCase(${i})">${art(i)}<span class="caption"><span>${t(P[i].title)}</span><small>${t(P[i].subtitle)}</small></span></button>`).join('')
  return
 }
 const stage=works.querySelector('.showcase')
 stage.innerHTML=`<div class="feature"></div><div class="rail"><div class="frames">${ids.map((i,j)=>folder(i,num(j+1))).join('')}</div><div class="steps" ${ids.length===1?'hidden':''}><button aria-label="${tr('上一件','Previous')}">←</button><button aria-label="${tr('下一件','Next')}">→</button></div></div>`
 const feature=stage.querySelector('.feature'),frames=stage.querySelectorAll('.frames button')
 function choose(n){
  selection=(n+ids.length)%ids.length
  const i=ids[selection],p=P[i]
  stage.style.setProperty('--tone',tones[i])
  frames.forEach((btn,j)=>btn.setAttribute('aria-pressed',j===selection))
  feature.innerHTML=`<button class="tile feature-image" aria-label="${t(p.title)}">${art(i)}</button><div class="story" aria-live="polite"><div class="eyebrow">${num(selection+1)} / ${num(ids.length)}　 · 　${t(p.subtitle)}</div><h3>${t(p.title)}</h3><p>${t(p.value)}</p><button class="readcase">${tr('查看项目','View project')} ↗</button></div>`
  const cover=feature.querySelector('.tile')
  cover.onclick=()=>showCase(i)
  feature.querySelector('.readcase').onclick=()=>{source=cover.firstElementChild;showCase(i)}
  cover.onpointermove=e=>{
   if(reduce.matches||e.pointerType!=='mouse')return
   const r=cover.getBoundingClientRect()
   cover.style.setProperty('--x',100*(e.clientX-r.left)/r.width+'%')
   cover.style.setProperty('--y',100*(e.clientY-r.top)/r.height+'%')
  }
 }
 frames.forEach((btn,j)=>btn.onclick=()=>choose(j))
 stage.querySelectorAll('.steps button').forEach((btn,j)=>btn.onclick=()=>choose(selection+(j?1:-1)))
 let down
 feature.onpointerdown=e=>{down=e.target.closest('.feature-image')?[e.clientX,e.clientY]:null}
 feature.onpointerup=e=>{
  if(down&&Math.abs(e.clientX-down[0])>38&&Math.abs(e.clientY-down[1])<65)choose(selection+(e.clientX<down[0]?1:-1))
  down=null
 }
 feature.onpointercancel=()=>down=null
 works.onkeydown=e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();choose(selection+(e.key==='ArrowLeft'?-1:1));frames[selection].focus({preventScroll:true})}
 }
 choose(selection)
}
function render(){
 const {about:a,contact:c,nav:n,workflow:w}=t(D.I18N)
 $('nav').innerHTML=`<a href="#home">${tr('首页','Home')}</a><a href="#works">${tr('作品','Work')}</a><a href="#about">${n.about}</a>`
 document.documentElement.lang=tr('zh-CN','en')
 $('aside').innerHTML=`<div class="languages" role="group" aria-label="Language / 语言"><button data-set="zh" aria-pressed="${lang==='zh'}" aria-label="中文">中</button><button data-set="en" aria-pressed="${lang==='en'}" aria-label="English">EN</button></div><a href="#contact">${tr('联系我','Contact')} ↗</a>`
 document.querySelectorAll('[data-set]').forEach(btn=>btn.onclick=()=>{
  lang=btn.dataset.set
  try{localStorage.setItem('qe3-language',lang)}catch{}
  render()
  document.querySelector('[data-set="'+lang+'"]').focus({preventScroll:true})
 })
 $('#about').innerHTML=`<img loading="lazy" data-native="${a.photo}" src="${rendition(a.photo)}" alt="姜懿珊 Jiang Yishan"><div><h2>${tr("关于我","About Me")}</h2><h3>${a.lead}</h3><p>${a.bio}</p><p>${a.edu}</p><small>${a.tools}</small><h3>${tr('创意工作流','Workflow')}</h3><p>${w.map(v=>v.t).join(' → ')}</p><h3>${tr('实习经历','Experience')}</h3>${D.INTERNSHIPS.map(j=>`<button class="job internship" onclick="showCase(${P.findIndex(p=>p.slug===j.linkedProject)})">${art(P.findIndex(p=>p.slug===j.linkedProject))}<span>${t(j.company)} · ${t(j.role)} ↗<small>${t(j.period)}</small></span></button>`).join('')}</div>`
 $('footer').innerHTML=`<h2>Let's talk ↗</h2><p>${c.sub}</p><p><a href="mailto:${c.email}">${c.email}</a>　<a href="tel:${c.phone}">${c.phone}</a></p><a href="#home">© 2026 Jiang Yishan ↑</a>`
 $('#bio').innerHTML=`<div><strong>${tr('姜懿珊','Jiang Yishan')}</strong><span>${tr('视觉传达设计师','Visual Designer')}</span></div><p>${tr('AI 影像　/　品牌视觉　/　数字产品　/　角色设计','AI films　/　Branding　/　Digital products　/　Characters')}</p>`
 $('#explore').innerHTML=tr('浏览作品','Explore work')+' <em>↓</em>'
 wall.innerHTML='<h2>Selected<br>work<span style="color:var(--accent)">.</span></h2><p>'+tr('从 AI 影像到品牌识别，<br>七个项目，七种视觉语言。','From AI films to visual identities.<br>Seven projects, seven perspectives.')+'</p><a href="#works">'+tr('全部作品','All work')+'　↗</a>'
 archive(filter)
}
let source,currentTransition
document.addEventListener('click',e=>{
 if(!dlg.open)source=e.target.closest('.tile,.poster,.piece,.internship')?.querySelector('.art')
},true)
function showCase(i){location.hash='project/'+P[i].slug}
function route(){
 if(currentTransition){currentTransition.skipTransition();currentTransition=null;document.querySelectorAll('.art').forEach(el=>el.style.viewTransitionName='')}
 
 const opening=location.hash.startsWith('#project/')
 if(!opening&&!dlg.open)return
 
 const from=dlg.open?dlg.querySelector('.art'):source
 const r=from?.getBoundingClientRect()
 if(reduce.matches||!document.startViewTransition||!r||r.bottom<0||r.top>innerHeight){paint();return}
 from.style.viewTransitionName='cover'
 let to
 const trans=document.startViewTransition(()=>{
  from.style.viewTransitionName=''
  paint()
  to=dlg.open?dlg.querySelector('.art'):source
  if(to)to.style.viewTransitionName='cover'
 })
 currentTransition=trans
 trans.ready.catch(()=>{})
 trans.finished.then(()=>{
   if(currentTransition===trans){
    if(to)to.style.viewTransitionName=''
    currentTransition=null
    if(!dlg.open)source=null
   }
 })
}
function paint(){
 const i=P.findIndex(p=>location.hash==='#project/'+p.slug),p=P[i]
 if(!p){dirty=true;dlg.close();dlg.innerHTML='';return}
 dlg.innerHTML=`<button id="close" onclick="dismiss()">${tr('关闭','Close')} ×</button><div class="case-head">${art(i)}<div><h2>${t(p.title)}</h2><p>${t(p.subtitle)} · ${t(p.role)}<br>${t(p.date)}</p><p>${t(p.value)}</p><small>${t(p.tools)}</small><p>${t(p.keywords).join(' / ')}</p></div></div>${videoGallery(p.videos)}<svg class="detail-filter" aria-hidden="true"><defs><filter id="fineDetail" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%"><feGaussianBlur stdDeviation="0.95" edgeMode="duplicate" result="soft"/><feComposite in="SourceGraphic" in2="soft" operator="arithmetic" k2="1.55" k3="-0.55"/></filter></defs></svg><div class="boards" onclick="toggleBoardZoom(this,event)">${p.boards.map(board).join('')}</div><button class="job" onclick="showCase(${(i+1)%7})">${tr('下一个项目','Next project')} ↗</button>`
 dlg.showModal();dlg.scrollTop=0
}
function dismiss(){history.replaceState(null,'',location.href.split('#')[0]);route()}
dlg.oncancel=e=>{e.preventDefault();dismiss()}
window.onhashchange=route
render();route()
