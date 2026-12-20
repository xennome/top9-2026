const HTML="<!doctype html><html lang=\"es\"><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>Top9 · Instagram 2026</title>\n<style>\n*{box-sizing:border-box}body{margin:0;color:#1d1d1f;background:#fff;font:16px -apple-system,BlinkMacSystemFont,\"Segoe UI\",Arial,sans-serif;letter-spacing:-.02em}header,footer,main{max-width:1120px;margin:auto;padding:0 40px}header,footer,.brand,.stats{display:flex;align-items:center;justify-content:space-between}header{height:80px}.brand{font-size:23px;font-weight:700;letter-spacing:-1.3px;gap:9px}.logo{display:grid;grid-template-columns:repeat(3,6px);gap:2px}.logo i{background:currentColor;width:6px;height:6px;border-radius:2px}.logo i:last-child{background:#0071e3}header span,footer,.small{font-size:13px;color:#68686c}main{display:grid;grid-template-columns: .87fr 1.13fr;align-items:center;gap:7%;min-height:calc(100svh - 152px);padding-block:36px 56px}h1{font-size:clamp(50px,5.5vw,77px);line-height:1.02;letter-spacing:-.068em;margin:0 0 20px;font-weight:700}p{font-size:19px;color:#66666b;line-height:1.42;max-width:355px;margin:0 0 30px}form{max-width:367px}button,input{font:inherit;letter-spacing:inherit}button{cursor:pointer;background:#0071e3;color:white;border:0;border-radius:100px;padding:15px 20px;font-weight:500;transition:background .16s}button:hover{background:#0064ce}button:disabled{opacity:.55;cursor:wait}label{display:flex;border:1px solid #c8c8cf;color:#707077;align-items:center;gap:8px;border-radius:14px;padding:15px 17px}label:focus-within{outline:3px solid #98cbff}input{outline:none;border:none;width:100%;color:#1d1d1f;background:transparent}main:has(figure[hidden]){display:flex;justify-content:center;text-align:center}main:has(figure[hidden]) form,main:has(figure[hidden]) p{margin-inline:auto}main:has(figure[hidden]) h1{margin-top:-32px}form>button{width:100%;margin-top:16px}.small{line-height:1.5;margin:13px auto 0;text-align:center}figure{margin:0;min-width:0}canvas{width:100%;height:auto;display:block;border-radius:21px;background:#f5f5f7}.stats{padding:0 0 14px;gap:12px;font-size:14px;color:#69696c}.stats strong{font-size:17px;color:#1d1d1f}.actions{display:flex;justify-content:center;gap:8px;margin-top:17px}.actions button{background:#f1f6fc;color:#0066c6;font-size:14px;padding:12px 18px}.actions button:hover{background:#dfedff}footer{min-height:72px;border-top:1px solid #ededf0;gap:12px}summary{cursor:pointer}details{position:relative}details div{position:absolute;background:white;z-index:2;padding:18px;border-radius:16px;width:min(330px,85vw);right:0;top:25px;box-shadow:0 6px 40px #0002;line-height:1.55;font-size:15px}#msg[role=alert]{color:#a12716}\n@media(max-width:780px){main{grid-template-columns:1fr;gap:36px;padding:22px 22px 42px;max-width:540px}header,footer{padding:0 22px}header{height:65px}h1{font-size:51px;margin-bottom:12px}h1 br{display:block}p{font-size:17px;margin-bottom:20px}form,p{max-width:none}.stats{font-size:13px}.actions button{padding:12px}footer{flex-wrap:wrap;font-size:12px}canvas{border-radius:16px}}\n</style>\n<header><div class=\"brand\"><div class=\"logo\" aria-hidden=\"true\"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>Top9</div><details><summary>Cómo funciona</summary><div>Elegimos las nueve publicaciones de 2026 con más likes visibles y las colocamos de mayor a menor. En caso de empate, aparece antes la más antigua. Usamos la primera imagen de cada carrusel y la portada de cada vídeo. El servicio utiliza Apify y Cloudflare. Los resultados pueden reutilizarse durante 30 minutos. Se necesitan al menos 9 publicaciones con likes visibles. El límite de consulta es de 300 publicaciones. Proyecto independiente de Instagram.</div></details></header>\n<main><section><h1>Tu 2026<br> en 9 fotos.</h1><p>Reúne tus publicaciones de Instagram con más likes en un solo collage.</p>\n<form><label>@ <input aria-label=\"Usuario de Instagram\" required maxlength=\"31\" placeholder=\"Usuario de Instagram\" autocapitalize=\"none\" spellcheck=\"false\" value=\"\"></label>\n\n<button id=\"go\">Generar mi Top 9</button><div class=\"small\" id=\"msg\" aria-live=\"polite\"></div></form></section>\n<figure hidden><div class=\"stats\"><strong id=\"user\"></strong><span id=\"sum\"></span></div><canvas width=\"1080\" height=\"1080\" aria-label=\"Collage de nueve publicaciones\"></canvas><figcaption class=\"small\" id=\"omitted\" hidden></figcaption>\n<div class=\"actions\"><button id=\"square\">Descargar 1:1 ↓</button><button id=\"story\">Descargar Story ↓</button></div></figure></main>\n<footer><span>Top9 · Instagram 2026</span><span id=\"foot\">Sin contraseña de Instagram</span></footer>\n<script>\nconst $=s=>document.querySelector(s),c=$('canvas'),fmt=n=>n.toLocaleString('de-DE')\nlet current\nfunction note(s,error=false){$('#msg').setAttribute('role',error?'alert':'status');$('#msg').textContent=s}\nfunction paint(){\n if(!current)return\n const ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,1080,1080)\n const cards=current.top\n cards.forEach(({img},i)=>{let w=img.naturalWidth,h=img.naturalHeight,d=Math.min(w,h);ctx.drawImage(img,(w-d)/2,(h-d)/2,d,d,i%3*362,Math.floor(i/3)*362,356,356)})\n $('#user').textContent='@'+current.name;$('#sum').textContent=fmt(current.topLikes)+' likes en el Top 9'\n const n=current.excluded||0, caption=$('#omitted')\n caption.hidden=!n\n caption.textContent=n?'Top 9 de '+current.count+' publicaciones con likes visibles. '+(n===1?'Se ha excluido 1 publicación sin recuento disponible.':'Se han excluido '+n+' publicaciones sin recuento disponible.'):''\n $('#foot').textContent=n?fmt(current.total)+' likes visibles en '+current.count+' de '+(current.count+n)+' publicaciones':current.count+' publicaciones · '+fmt(current.total)+' likes en 2026'\n $('figure').hidden=false\n}\nasync function load(data){\n const top=await Promise.all(data.top.map(async p=>{let img=new Image();img.src=p.image;await img.decode().catch(()=>{throw Error('No se pudo cargar una portada. Vuelve a intentarlo.')});return {...p,img}}))\n current={...data,top};paint()\n}\nfunction save(vertical){\n if(!current)return\n let out=c\n if(vertical){out=document.createElement('canvas');out.width=1080;out.height=1920;let x=out.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,1080,1920);x.fillStyle='#1d1d1f';x.textAlign='center';x.font='bold 72px Arial';x.fillText('Top 9 · 2026',540,320);x.drawImage(c,0,420);x.font='48px Arial';x.fillText('@'+current.name,540,1630,980)}\n out.toBlob(blob=>{let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Top9-2026-'+current.name+(vertical?'-story':'')+'.jpg';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)},'image/jpeg',.96)\n}\n$('#square').onclick=()=>save(false);$('#story').onclick=()=>save(true)\n$('form').onsubmit=async e=>{\n e.preventDefault();let name=$('input').value.trim().replace(/^@/,'').toLowerCase()\n if(name===current?.name){paint();note('Collage listo. Elige el formato de descarga.');return}\n $('#go').disabled=true;note('Buscando tus fotos de 2026. Puede tardar un par de minutos…')\n try{let res=await fetch('/api/top9',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name})});let data=await res.json();if(!res.ok)throw Error(data.error);await load(data);note('Collage listo.')}catch(err){note(err.message+' '+(current?'Se conserva el collage anterior.':'')+'',true)}finally{$('#go').disabled=false}\n}\nnote('Necesitas al menos 9 publicaciones públicas de 2026 con likes visibles. Enviaremos el usuario a Apify para consultar las publicaciones.')\n</script></html>\n\n"
const limit = 301
const year = new Intl.DateTimeFormat('en',{timeZone:'Europe/Madrid',year:'numeric'})
function input(handle) {
  const name = handle.trim().replace(/^@/,'').toLowerCase()
  if(!/^(?!\.)(?!.*\.\.)[a-z0-9._]{1,30}(?<!\.)$/.test(name)) throw Error('Usuario incorrecto')
  return {username:[name],resultsLimit:limit,skipPinnedPosts:false,
    onlyPostsNewerThan:'2025-12-31T22:59:59Z',includeMusicData:false,dataDetailLevel:'basicData'}
}
async function collect(handle,token,request=fetch) {
  const body=JSON.stringify(input(handle))
  if(!token) throw Error('Falta APIFY_TOKEN en el servidor')
  const response=await request('https://api.apify.com/v2/actors/apify~instagram-post-scraper/run-sync-get-dataset-items?format=json&fields=id,shortCode,timestamp,likesCount,displayUrl,type,error,errorDescription',{
    method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
    body,redirect:'manual'
  })
  if(response.status!==200 && response.status!==201) throw Error('Consulta fallida. HTTP '+response.status)
  return response.json().catch(()=>{throw Error('Consulta fallida. Formato inesperado')})
}
function rank(rows){
  if(!Array.isArray(rows)) throw Error('El proveedor no pudo completar la consulta')
  if(!rows.length || rows.every(p=>p?.error==='no_items')) {
    throw Error('No encontramos publicaciones públicas de 2026. Comprueba el usuario. Si el perfil es privado, Top9 no puede acceder a sus fotos.')
  }
  if(rows.length>=limit) throw Error('Se alcanzó el límite de consulta. Faltan datos para confirmar el ranking.')
  const unique=new Map()
  for(const p of rows){
    if(!p||p.error||p.errorDescription) throw Error('El proveedor no pudo completar la consulta')
    const time=Date.parse(p.timestamp)
    if(!Number.isFinite(time)||!/(Z|[+-]\d\d:?\d\d)$/i.test(p.timestamp)) throw Error('Fecha incompleta')
    if(year.format(time)!=='2026') continue
    const id=String(p.shortCode||p.id||'')
    if(!id) throw Error('Falta identificador')
    const old=unique.get(id)
    const valid=Number.isSafeInteger(p.likesCount)&&p.likesCount>=0
    const likes=valid?p.likesCount:old?.likes
    if(old && (old.time!==time||(old.likes!==undefined&&old.likes!==likes))) throw Error('Datos contradictorios')
    unique.set(id,{id,time,likes,image:p.displayUrl||old?.image})
  }
  const posts=[...unique.values()].filter(p=>p.likes!==undefined)
  const excluded=unique.size-posts.length
  if(posts.length<9) throw Error('Solo hay '+posts.length+' de '+unique.size+' publicaciones de 2026 con likes visibles. Necesitamos al menos 9 para crear el collage.')
  const date=(a,b)=>a.time-b.time||a.id.localeCompare(b.id)
  const top=posts.sort((a,b)=>b.likes-a.likes||date(a,b)).slice(0,9)
  if(top.some(p=>!/^https:\/\//.test(p.image))) throw Error('Falta una portada entre las nueve seleccionadas')
  const sum=list=>list.reduce((n,p)=>n+p.likes,0)
  return {excluded,count:posts.length,total:sum(posts),average:sum(posts)/posts.length,topLikes:sum(top),top}
}

const encoder=new TextEncoder()
const fail=(error,status=422)=>Response.json({error},{status})
async function sign(value,token){
 const key=await crypto.subtle.importKey('raw',encoder.encode(token),{name:'HMAC',hash:'SHA-256'},false,['sign'])
 return Array.from(new Uint8Array(await crypto.subtle.sign('HMAC',key,encoder.encode(value))),b=>b.toString(16).padStart(2,'0')).join('')
}
const pending=new Map(), cooldown=new Map()
async function query(origin,name,token,key){
 try{
 const data=rank(await collect(name,token).catch(e=>{if(e.message.startsWith('Consulta fallida'))throw e;throw Error('Consulta fallida. No se pudo contactar con Apify.')}))
 const until=Date.now()+3600000
 await Promise.all(data.top.map(async p=>{
 const url=p.image
 const sig=await sign(until+'|'+url,token)
 p.image='/photo?'+new URLSearchParams({until,url,sig})
 }))
 const body={name,...data}
 await caches.default.put(key,Response.json(body,{headers:{'Cache-Control':'public, max-age=1800'}})).catch(()=>{})
 return body
 }finally{pending.delete(name)}
}
export default {async fetch(req,env){
 const {origin,pathname,searchParams:s}=new URL(req.url)
 if(pathname==='/'&&req.method==='GET')return new Response(HTML,{headers:{'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':"default-src 'self'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'",'Referrer-Policy':'no-referrer','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Permissions-Policy':'camera=(), microphone=(), geolocation=()','X-Robots-Tag':'noindex, nofollow'}})
 if(pathname!=='/photo'&&pathname!=='/api/top9')return new Response(null,{status:404})
 const token=env.APIFY_TOKEN
 if(!token)return fail('Conexión con Apify pendiente de activación.',503)
 let step=1
 try{
 if(pathname==='/photo'){
 const url=s.get('url'),until=s.get('until')
 if(req.method!=='GET'||!(+until>Date.now())||s.get('sig')!==await sign(until+'|'+url,token))return fail('Imagen caducada',403)
 const u=new URL(url)
 if(u.protocol!=='https:'||u.port||u.username||u.password||!/(^|\.)(cdninstagram\.com|fbcdn\.net|apifyusercontent\.com)$/.test(u.hostname))return fail('Imagen no admitida',403)
 const r=await fetch(u,{redirect:'manual'})
 const mime=r.headers.get('content-type')?.split(';')[0]
 if(!r.ok||!['image/jpeg','image/webp','image/png','image/avif'].includes(mime))return fail('Sin portada',502)
 return new Response(r.body,{headers:{'Content-Type':mime,'Cache-Control':'private, max-age=900','X-Content-Type-Options':'nosniff','Cross-Origin-Resource-Policy':'same-origin'}})
 }
 if(req.method!=='POST'||req.headers.get('Origin')!==origin||req.headers.get('Content-Type')!=='application/json'||Number(req.headers.get('content-length'))>256)return fail('Solicitud no válida',403)
 const name=input((await req.json()).name).username[0]
 const key=origin+'/cache2026/'+name
 step=2;const cached=await caches.default.match(key)
 if(cached)return Response.json(await cached.json())
 if(!pending.has(name)){
 const ip=await sign('limit|'+(req.headers.get('CF-Connecting-IP')||'local'),token)
 step=3;const now=Date.now()
 if(cooldown.get(ip)>now||await caches.default.match(origin+'/wait/'+ip))return fail('Espera un minuto para volver a consultar.',429)
 for(const [k,v] of cooldown)if(v<now)cooldown.delete(k)
 cooldown.set(ip,now+60000)
 await caches.default.put(origin+'/wait/'+ip,new Response('1',{headers:{'Cache-Control':'public,max-age=60'}})).catch(()=>{})
 step=4;if(!pending.has(name))pending.set(name,query(origin,name,token,key))
 }
 return Response.json(await pending.get(name))
 }catch(e){return fail(/^(No encontramos publicaciones públicas|Usuario incorrecto|Solo hay|Hay likes|Falta una portada|Perfil sin|Se alcanzó|Consulta fallida|El proveedor)/.test(e.message)?e.message:'Consulta interrumpida ('+step+'). Inténtalo más tarde.')}
}}
