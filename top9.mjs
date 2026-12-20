const limit = 301
const year = new Intl.DateTimeFormat('en',{timeZone:'Europe/Madrid',year:'numeric'})
export function input(handle) {
  const name = handle.trim().replace(/^@/,'').toLowerCase()
  if(!/^(?!\.)(?!.*\.\.)[a-z0-9._]{1,30}(?<!\.)$/.test(name)) throw Error('Usuario incorrecto')
  return {username:[name],resultsLimit:limit,skipPinnedPosts:false,
    onlyPostsNewerThan:'2025-12-31T22:59:59Z',includeMusicData:false,dataDetailLevel:'basicData'}
}
export async function collect(handle,token,request=fetch) {
  const body=JSON.stringify(input(handle))
  if(!token) throw Error('Falta APIFY_TOKEN en el servidor')
  const response=await request('https://api.apify.com/v2/actors/apify~instagram-post-scraper/run-sync-get-dataset-items?format=json&fields=id,shortCode,timestamp,likesCount,displayUrl,type,error,errorDescription',{
    method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
    body,redirect:'manual'
  })
  if(response.status!==200 && response.status!==201) throw Error('Consulta fallida. HTTP '+response.status)
  return response.json().catch(()=>{throw Error('Consulta fallida. Formato inesperado')})
}
export function rank(rows){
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
