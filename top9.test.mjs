import {test} from 'node:test'
import assert from 'node:assert/strict'
import {collect,rank,input} from './top9.mjs'
const data=Array.from({length:12},(_,i)=>({id:String(i+1),likesCount:i+1,timestamp:new Date(Date.UTC(2026,1,i+1)).toISOString(),displayUrl:'https://example.org/'+i+'.jpg'}))
const extra=timestamp=>[...data,{...data[0],id:'abc',likesCount:500,timestamp}]
test('orden único descendente',()=>{
 assert.deepEqual(rank(data).top.map(x=>x.likes),[12,11,10,9,8,7,6,5,4])
})
test('Madrid y límites de año',()=>{
 for(const [stamp,n] of [['2025-12-31T23:00:00Z',13],['2025-12-31T22:59:59Z',12],['2026-12-31T23:00:00Z',12],['2026-12-31T22:59:59Z',13]]) assert.equal(rank(extra(stamp)).count,n)
})
test('deduplicación y totales',()=>{const r=rank([...data,...data]);assert.deepEqual([r.count,r.total,r.topLikes,r.average],[12,78,72,6.5])})
test('empates',()=>assert.equal(rank(data.map(p=>({...p,likesCount:0})).reverse()).top[8].id,'9'))
test('recuentos ocultos, ausentes y cero',()=>{
 const r=rank(data.map((p,i)=>({...p,likesCount:[-1,null,undefined,0][i]??(i<3?null:i)})))
 assert.deepEqual([r.count,r.excluded,r.top.at(-1).likes],[9,3,0])
 assert.throws(()=>rank(data.map((p,i)=>i<4?{...p,likesCount:-1}:p)),/8 de 12/)
})
test('20 resultados del perfil de prueba',()=>{
 const counts=[-1,2,-1,-1,8,7,5,3,9,-1,-1,-1,-1,10,-1,-1,12,6,11,4]
 const r=rank(counts.map((likesCount,i)=>({...data[0],id:String(i+1),likesCount})))
 assert.deepEqual([r.count,r.excluded,r.top.length,r.top[0].likes,r.top[8].likes],[11,9,9,12,4])
 assert.equal(r.total,counts.filter(n=>n>=0).reduce((a,b)=>a+b))
})
test('un duplicado sin likes no excluye la publicación',()=>{
 const missing={...data[0],likesCount:undefined}
 for(const rows of [[missing,...data],[...data,missing]])assert.equal(rank(rows).excluded,0)
})
test('sin portada de la ganadora',()=>assert.throws(()=>rank(data.map(p=>p.id==='12'?{...p,displayUrl:null}:p)),/portada/))
test('incompleto',()=>{for(const rows of [[],data.slice(0,8),Array(301).fill(data[0]),[{error:'private'}]]) assert.throws(()=>rank(rows))})
test('usuario',()=>{assert.equal(input('@Ejemplo').username[0],'ejemplo');assert.throws(()=>input('../foo'))})
test('solicitud simulada',async()=>{
 const rows=await collect('@ejemplo','test',async(url,opts)=>{
 assert.ok(!url.includes('test'));assert.equal(opts.headers.Authorization,'Bearer test')
 assert.deepEqual(JSON.parse(opts.body),input('ejemplo'));return Response.json(data)})
 assert.equal(rank(rows).count,12)
})
test('error de cuota',async()=>assert.rejects(collect('abc','test',async()=>new Response(null,{status:429})),/429/))
