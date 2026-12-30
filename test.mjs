import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'

const html=readFileSync(new URL('index.html',import.meta.url),'utf8')
const demo=runInNewContext(html.split('<script>')[1].split('const {b,ua,')[0]+';demo',{URLSearchParams})
test('local only and safe defaults',()=>{
 assert.doesNotMatch(html,/https?:|\/\/|\b(?:src|href|fetch)\s*[=(]/i)
 for(const query of ['', '?b=constructor&lang=uk','?b=unknown&lang=fr']){
  assert.equal(demo(query).b,'homeservices')
  assert.equal(demo(query).ua,false)
 }
})
for(const b of 'dental vet beauty barber medspa auto cleaning homeservices'.split(' ')){
 for(const lang of ['en','ua'])test(b+' '+lang,()=>{
  const d=demo('?b='+b+'&lang='+lang)
  assert.equal(d.b,b)
  assert.equal(d.ua,lang==='ua')
  assert.equal(d.messages.length,8)
  for(const s of [...d.messages,d.name,d.need,d.time,d.summary]){
   assert.ok(s.trim())
   assert.doesNotMatch(s,/[!\p{Pd}\p{Sc}]/u)
  }
  assert.equal(Boolean(d.urgent),['vet','dental'].includes(b))
  assert.doesNotMatch(d.urgent,/[!\p{Pd}\p{Sc}]/u)
  assert.match(d.messages[5],/10.*(?:14|2):30/)
  assert.ok(d.messages[7].toLowerCase().includes(d.time.toLowerCase()))
  const ms=d.messages.reduce((n,s)=>n+1800+s.length*35,7*850)
  assert.ok(ms>=25000&&ms<=35000,String(ms))
 })
}
