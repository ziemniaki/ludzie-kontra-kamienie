const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const data=JSON.parse(fs.readFileSync('questions.json'))
for(const key of ['question','id'])assert.equal(new Set(data.map(x=>x[key])).size,data.length)
for(const q of data)assert([0,1,2].includes(q.answer)&&q.explanation&&new URL(q.source).protocol==='https:')
const app={}
vm.runInNewContext(fs.readFileSync('game.js','utf8').split("fetch('questions")[0]+`
bank=data
for(let test=0;test<Math.floor(data.length/5);test++){
 auto=test%2===1
 start()
 assert.equal(new Set(deck).size,5)
 for(let q of deck){
   assert(!app.innerHTML.includes('href='))
   select('human',test===2?(q.answer+1)%3:q.answer)
   if(!auto){
     assert(app.disabled)
     select('stone',test===0?(q.answer+1)%3:q.answer)
   }
   assert(!app.disabled)
   reveal()
   assert(app.innerHTML.includes(q.source)&&digits.includes(stone))
   next()
 }
 assert.equal(points('human'),test===2?0:5)
 if(!auto)assert(app.innerHTML.includes(test===0?'Ludzie górą!':test===2?'Kamienie wygrały!':'Remis!'))
}
assert.equal(new Set(seen).size,Math.floor(data.length/5)*5)
`,{data,assert,URL,crypto,document:{querySelector:()=>app,querySelectorAll:()=>[]},window:{scrollTo(){}}})
console.log('OK')
