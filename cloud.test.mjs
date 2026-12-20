import worker from './top9-cloud.mjs'
import assert from 'node:assert/strict'
import test from 'node:test'
const host='https://example.org'
const env={APIFY_TOKEN:'fake-local-only'}
const req=(name,origin=host)=>new Request(host+'/api/top9',{method:'POST',headers:{Origin:origin,'Content-type':'application/json'},body:JSON.stringify({name})})
const map=new Map()
globalThis.caches={default:{match:async k=>map.get(k)?.clone(),put:async(k,v)=>map.set(k,v)}}
let calls=0
globalThis.fetch=async (url,options)=>{
 if(options.method==='POST'){
 calls++
 return Response.json(Array.from({length:11},(_,i)=>({id:String(i+1),timestamp:'2026-03-01T12:00:00Z',likesCount:i,displayUrl:'https://s.cdninstagram.com/'+i+'.jpg'})))
 }
 assert.equal(options.headers,undefined)
 return new Response('sample',{headers:{'Content-Type':'image/jpeg'}})
}
test('HTML sin secretos ni identificadores personales',async()=>{
 const res=await worker.fetch(new Request(host),env)
 assert.doesNotMatch(await res.text(),/@gmail|APIFY_TOKEN|fake-local-only|apify_api_/i)
 assert.match(res.headers.get('Content-Security-Policy'),/frame-ancestors 'none'/)
})
test('petición sin secreto y origen no autorizado',async()=>{
 assert.equal((await worker.fetch(req('abc'),{})).status,503)
 assert.equal((await worker.fetch(req('abc','https://example.net'),env)).status,403)
 assert.equal(calls,0)
})
test('usuario inválido y portada sin autorización',async()=>{
 assert.equal((await worker.fetch(req('no válido'),env)).status,422)
 assert.equal((await worker.fetch(new Request(host+'/photo'),env)).status,403)
 assert.equal(calls,0)
})
test('consulta, portadas, caché y límite',async()=>{
 const result=await worker.fetch(req('abc'),env)
 const data=await result.json()
 assert.equal(result.status,200,JSON.stringify(data.error))
 assert.equal(data.top.length,9)
 assert.doesNotMatch(JSON.stringify(data),/fake-local-only/)
 assert.equal((await worker.fetch(new Request(host+data.top[0].image),env)).status,200)
 assert.equal((await worker.fetch(req('abc'),env)).status,200)
 assert.equal((await worker.fetch(req('xyz'),env)).status,429)
 assert.equal(calls,1)
})

test('no_items de Apify produce un aviso útil sin incluir datos privados',async()=>{
 const original=globalThis.fetch
 try{
  globalThis.fetch=async()=>Response.json([{error:'no_items',errorDescription:'Empty or private data for provided input',requestErrorMessages:[],inputUrl:'sensitive-example'}])
  const request=req('ejemplo')
  request.headers.set('CF-Connecting-IP','192.0.2.33')
  const response=await worker.fetch(request,env)
  assert.equal(response.status,422)
  const {error}=await response.json()
  assert.match(error,/publicaciones públicas de 2026/)
  assert.match(error,/Si el perfil es privado/)
  assert.doesNotMatch(error,/sensitive-example|no_items|fake-local-only/)
 }finally{globalThis.fetch=original}
})
