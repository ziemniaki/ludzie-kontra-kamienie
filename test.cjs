const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const data=JSON.parse(fs.readFileSync('questions.json'))
for(const key of ['question','id'])assert.equal(new Set(data.map(x=>x[key])).size,data.length)
for(const q of data)assert([0,1,2].includes(q.answer)&&q.explanation&&new URL(q.source).protocol==='https:')
const app={}
vm.runInNewContext(fs.readFileSync('game.js','utf8').split("fetch('questions")[0]+`
bank=data
ids=new Set(bank.map(q=>q.id))
assert.equal(matchSize,5)
for(const size of [5,10,20]){
 chooseLength(size)
 home()
 assert(app.innerHTML.includes('chooseLength('+size+')" aria-pressed="true"'))
 for(let test=0;test<Math.floor(data.length/size);test++){
 auto=test%2===1
 start()
 for(let i=0;i<size;i++){
   assert(app.innerHTML.includes("Tura "+(i+1)+" / "+size))
   const q=deck[i]
   assert(!app.innerHTML.includes('href='))
   select('human',test===2?(q.answer+1)%3:q.answer)
   if(!auto){
     assert(app.disabled)
     select('stone',test===0?(q.answer+1)%3:q.answer)
   }
   assert(!app.disabled)
   reveal()
   assert.equal(app.innerHTML.includes("Zobacz wynik"),i===size-1)
   assert(app.innerHTML.includes(q.source)&&digits.includes(stone))
   if(q.extra)assert(app.innerHTML.includes(q.extra))
   next()
 }
 assert.equal(new Set(deck).size,size)
 assert.equal(points('human'),test===2?0:size)
 if(!auto)assert(app.innerHTML.includes(test===0?'Ludzie górą!':test===2?'Kamienie wygrały!':'Remis!'))
}
assert.equal(new Set(seen).size,Math.floor(data.length/size)*size)
}
`,{data,assert,URL,crypto,document:{querySelector:()=>app,querySelectorAll:()=>[]},window:{scrollTo(){}}})

// Two tabs, interrupted matches, reloads and new questions.
let history=JSON.stringify(data.slice(0,7).map(q=>q.id))
const storage={getItem:()=>history,setItem:(key,value)=>{assert.equal(key,'kamienie1');history=value}}
function browser(localStorage=storage){
 const context=vm.createContext({navigator:{locks:{request:(name,fn)=>fn()}},localStorage,data,URL,crypto,confirm:()=>true,document:{querySelector:()=>({})},window:{scrollTo(){}}})
 const run=code=>vm.runInContext(code,context)
 run(fs.readFileSync('game.js','utf8').split("fetch('questions")[0]+"bank=data;ids=new Set(data.map(q=>q.id));home()")
 return run
}
const tabs=[browser(),browser()]
const shown=new Set(JSON.parse(history))
while(shown.size<data.length){
 const run=shown.size%11===0?browser():tabs[shown.size%2]
 const id=run('start();leave();deck[0].id')
 assert(!shown.has(id))
 shown.add(id)
 assert.deepEqual(JSON.parse(history),[...shown])
}
const run=browser()
assert(![...shown].slice(-5).includes(run('start();deck[0].id')))
assert.equal(JSON.parse(history).length,1)
history=JSON.stringify(data.slice(0,-2).map(q=>q.id))
run('start();next();next();next();next()')
assert.equal(run('new Set(deck).size'),5)
assert.equal(JSON.parse(history).length,3)
const blocked=browser({getItem(){throw Error()}})
assert.equal(blocked('start();leave();start();new Set(seen).size'),2)

// Seria 2 obejmuje po cztery pytania we wszystkich kategoriach pierwszej talii.
const series=data.filter(q=>q.id>=111 && q.id<=210)
const categories=new Set(data.filter(q=>q.id<=110).map(q=>q.category))
assert.equal(categories.size,25)
assert.equal(series.length,100)
for(const name of categories)assert.equal(series.filter(q=>q.category===name).length,4,name)
for(const q of series){
  assert(Number.isInteger(q.id)&&q.question.endsWith('?')&&q.explanation.trim())
  assert.equal(new URL(q.extra).protocol,'https:')
  assert.notEqual(new URL(q.source).hostname+new URL(q.source).pathname+new URL(q.source).search,new URL(q.extra).hostname+new URL(q.extra).pathname+new URL(q.extra).search,q.id+' sources')
}
for(const n of [0,1,2])assert.equal(data.filter(q=>q.id<=210&&q.answer===n).length,70)
const third=data.filter(q=>q.id>=211 && q.id<=310)
assert.equal(third.length,100)
assert.deepEqual([0,1,2].map(n=>third.filter(q=>q.answer===n).length),[33,33,34])
for(const q of third){
 assert(categories.has(q.category)&&Number.isInteger(q.id)&&q.question.endsWith('?'),q.id)
 assert.equal(new URL(q.extra).protocol,'https:')
 assert.notEqual(q.source.split('#')[0],q.extra.split('#')[0])
}
const fourth=data.filter(q=>q.id>=311 && q.id<=360)
assert.deepEqual(fourth.map(q=>q.id),Array.from({length:50},(_,i)=>311+i))
assert(fourth.every(q=>categories.has(q.category)&&q.question.endsWith("?")))
for(const n of [0,1,2])assert.equal(data.filter(q=>q.id<=360&&q.answer===n).length,120)
const fifth=data.filter(q=>q.id>=361 && q.id<=410)
assert.deepEqual(fifth.map(q=>q.id),Array.from({length:50},(_,i)=>361+i))
assert(fifth.every(q=>categories.has(q.category)&&q.question.endsWith("?")))
assert.deepEqual([0,1,2].map(n=>fifth.filter(q=>q.answer===n).length),[17,17,16])
const sixth=data.filter(q=>q.id>=411 && q.id<=460)
assert.deepEqual(sixth.map(q=>q.id),Array.from({length:50},(_,i)=>411+i))
assert(sixth.every(q=>categories.has(q.category)&&q.question.endsWith("?")))
assert.deepEqual([0,1,2].map(n=>sixth.filter(q=>q.answer===n).length),[16,17,17])
const seventh=data.filter(q=>q.id>=461 && q.id<=510)
assert.deepEqual(seventh.map(q=>q.id),Array.from({length:50},(_,i)=>461+i))
assert(seventh.every(q=>categories.has(q.category)&&q.question.endsWith("?")&&q.explanation.trim()))
assert.deepEqual([0,1,2].map(n=>seventh.filter(q=>q.answer===n).length),[17,16,17])
assert.deepEqual([0,1,2].map(n=>data.filter(q=>q.id<=510&&q.answer===n).length),[170,170,170])
const eighth=data.filter(q=>q.id>=511 && q.id<=560)
assert.deepEqual(eighth.map(q=>q.id),Array.from({length:50},(_,i)=>511+i))
assert(eighth.every(q=>categories.has(q.category)&&q.question.endsWith("?")&&q.explanation.trim()))
assert.deepEqual([0,1,2].map(n=>eighth.filter(q=>q.answer===n).length),[17,16,17])
const reviewed=[...seventh,...eighth]
assert.equal(new Set(reviewed.map(q=>q.explanation)).size,100)
for(const q of reviewed){
 assert(!/<[^>]*>/.test(q.question),q.id)
 if(q.extra)assert.equal(new URL(q.extra).protocol,'https:')
}
for(const [id,topic] of [[502,/zakwas/],[503,/Webba/],[504,/CC BY/]]){
 const q=reviewed.find(x=>x.id===id)
 assert.match(q.explanation,topic)
}
assert.deepEqual([0,1,2].map(n=>data.filter(q=>q.id<=560&&q.answer===n).length),[187,186,187])
const ninth=data.slice(560,610)
assert.deepEqual(ninth.map(q=>q.id),Array.from({length:50},(_,i)=>561+i))
assert(ninth.every(q=>q.question.endsWith("?")&&q.explanation.trim()))
for(const c of categories)assert.equal(ninth.filter(q=>q.category===c).length,2,c)
assert.deepEqual([0,1,2].map(n=>data.filter(q=>q.id<=610&&q.answer===n).length),[204,203,203])
const tenth=data.slice(610,660)
assert.deepEqual(tenth.map(q=>q.id),Array.from({length:50},(_,i)=>611+i))
assert(tenth.every(q=>categories.has(q.category)&&q.question.endsWith("?")&&q.explanation.trim()))
assert.deepEqual([0,1,2].map(n=>data.filter(q=>q.id<=660&&q.answer===n).length),[221,220,219])
const puzzles=data.slice(660,710)
const solutions=require('./logic.cjs')
const lines=fs.readFileSync('logic.cjs','utf8').split('\n')
assert.equal(data.length,1000)
assert.equal(Object.keys(solutions).length,50)
for(const [i,q] of puzzles.entries()){
 assert.equal(q.id,661+i)
 assert.equal(q.category,'Logika')
 assert(q.question.endsWith('?'))
 assert.equal(q.answer,solutions[q.id])
 const line=Number(new URL(q.source).hash.slice(2))
 assert(lines[line-1].trim().startsWith(q.id+':'))
 assert.equal(lines[line-2].trim(),'// '+q.question)
}
assert.deepEqual([0,1,2].map(n=>data.filter(q=>q.answer===n).length),[333,333,334])
const war=data.slice(710,810)
assert.deepEqual(war.map(q=>q.id),Array.from({length:100},(_,i)=>711+i))
assert(war.every(q=>categories.has(q.category)&&q.question.endsWith('?')&&q.explanation.trim()))
const food=data.slice(810,910)
assert.deepEqual(food.map(q=>q.id),Array.from({length:100},(_,i)=>811+i))
assert(food.every(q=>categories.has(q.category)&&q.question.endsWith('?')&&q.explanation.trim()))
const absurd=data.slice(910,1000)
assert.deepEqual(absurd.map(q=>q.id),Array.from({length:90},(_,i)=>911+i))
assert.deepEqual([0,1,2].map(n=>absurd.filter(q=>q.answer===n).length),[30,30,30])
assert(absurd.every(q=>categories.has(q.category)&&q.question.endsWith('?')&&q.explanation.trim()&&(!q.extra||new URL(q.extra).protocol==='https:')))
console.log('OK',data.length,'pytań,',new Set(data.map(q=>q.category)).size,'kategorii')
