const app=document.querySelector('#app')
let bank,auto=false,deck=[],rounds=[],human=null,stone=null,seen=[]
const lengths=[5,10,20]
let matchSize=5
function chooseLength(n){
  if(!lengths.includes(n))return
  matchSize=n
  document.querySelectorAll('#lengths button').forEach((el,i)=>el.setAttribute('aria-pressed',lengths[i]===n))
}
const digits=[0,1,2]
function random(n){
  const byte=new Uint32Array(1)
  do crypto.getRandomValues(byte)
  while(byte[0]>=4294967296-4294967296%n)
  return byte[0]%n
}
function show(html){
  app.innerHTML=html
  window.scrollTo(0,0)
}
let persistent=true
function readHistory(){
  if(!persistent)return
  try{
    const raw=localStorage.getItem('kamienie1')
    const saved=raw?JSON.parse(raw):[]
    seen=Array.isArray(saved)?[...new Set(saved.filter(id=>ids.has(id)))]:[]
  }catch(error){
    if(error instanceof SyntaxError)seen=[]
    else persistent=false
  }
}
let ids
function home(){
  readHistory()
  show(`<img src="duel.webp" alt=""><h1>Ludzie <span>kontra</span><br>Kamienie</h1>
   <p class="lead">Cała impreza przeciwko ślepemu trafowi.</p>
   <section class="controls">
   <label id="lengthTitle">Ile pytań w rundzie?</label>
   <div class="pair" id="lengths" role="group" aria-labelledby="lengthTitle">
   ${lengths.map(n=>`<button onclick="chooseLength(${n})" aria-pressed="${n===matchSize}">${n}</button>`).join('')}</div>
   <label>Kto losuje za kamienie?</label><div class="pair" id="modes">
   <button onclick="mode(false)" aria-pressed="${!auto}">My ręcznie</button>
   <button onclick="mode(true)" aria-pressed="${auto}">Gra losuje</button></div>
   <button class="primary" onclick="start()">Zaczynamy! <span>➜</span></button>
   <small>Wyświetlone pytania: ${seen.length} z ${bank.length}.<br>${persistent?'Powtórki dopiero po wyczerpaniu talii.':'Historia działa tylko do zamknięcia lub odświeżenia strony.'}</small></section>`)
}
function mode(value){
  auto=value
  document.querySelectorAll('#modes button').forEach((el,i)=>el.setAttribute('aria-pressed',auto===!!i))
}
function start(){
  rounds=[]
  deck=[]
  next()
}
function draw(){
  readHistory()
  const used=new Set(seen)
  let pool=bank.filter(q=>!used.has(q.id))
  if(!pool.length){
    const recent=new Set(seen.slice(-matchSize))
    seen=[]
    pool=bank.filter(q=>!recent.has(q.id))
    if(!pool.length)pool=bank
  }
  const other=pool.filter(q=>!deck.some(d=>d.id===q.id))
  if(other.length)pool=other
  const fresh=pool.filter(q=>!deck.some(d=>d.category===q.category))
  if(fresh.length)pool=fresh
  const q=pool[random(pool.length)]
  deck.push(q)
  seen.push(q.id)
  if(persistent){
    try{localStorage.setItem('kamienie1',JSON.stringify(seen))}
    catch{persistent=false}
  }
  human=stone=null
  paint()
}
function next(){
  if(rounds.length===matchSize)return finish()
  // Serialize draws across tabs sharing the same browser storage.
  if(globalThis.navigator?.locks){
    app.innerHTML=''
    return navigator.locks.request('kamienie1',draw)
  }
  draw()
}
function points(side){
  return rounds.filter(r=>r[side]===r.q.answer).length
}
function score(title){
  return `<div class="score"><div>Ludzie　${points('human')}</div><b>${title}</b><div>${points('stone')}　Kamienie</div></div>`
}
function choices(side,title){
  return `<label>${title}</label><div role="group" aria-label="${title}" class="options ${side}">${digits.map(n=>`<button aria-pressed="false" onclick="select('${side}',${n})">${n}</button>`).join('')}</div>`
}
function select(side,n){
  if(side==='human')human=n
  else stone=n
  document.querySelectorAll('.'+side+' button').forEach((el,i)=>el.setAttribute('aria-pressed',n===i))
  document.querySelector('#reveal').disabled=human===null||(!auto&&stone===null)
}
function card(q,tail=''){
  return `<article><b class="tag">${q.category}</b><h2>${q.question}</h2>${tail}</article>`
}
function paint(){
  show(score(`Tura ${rounds.length+1} / ${matchSize}`)+card(deck[rounds.length])+choices('human','Wasza odpowiedź')+
    (auto?'':choices('stone','Wynik kamieni'))+
    `<button class="primary" id="reveal" onclick="reveal()" disabled>${auto?'Losuj i sprawdź':'Sprawdź odpowiedź'} <span>➜</span></button>
    <div class="sub"><button onclick="leave()">Zakończ grę</button></div>`)
}
function leave(){
  if(confirm('Przerwać rozgrywkę i wrócić na start?')){
    home()
  }
}
function mark(n,q){
  return n===q.answer?`<strong class="good">${n} ✓</strong>`:`${n} ✗`
}
function reveal(){
  if(human===null||(!auto&&stone===null))return
  const q=deck[rounds.length]
  if(auto)stone=random(3)
  rounds.push({human,stone,q})
  const h=human===q.answer,s=stone===q.answer
  show(score(`Tura ${rounds.length} / ${matchSize}`)+card(q,`
   <div class="answer">${q.answer}</div><p>${q.explanation}</p>
   <div class="result">${h?s?'Punkt dla obu stron!':'Punkt dla ludzi!':s?'Punkt dla kamieni!':'Pudło po obu stronach!'}<br>
   Ludzie ${mark(human,q)}　 Kamienie ${mark(stone,q)}</div>
   <a target="_blank" rel="noopener noreferrer" href="${q.source}">${q.category==="Logika"?"Sprawdź rozwiązanie w kodzie":"Źródło"} · ${new URL(q.source).hostname.replace(/^www\./,'')} ↗</a>${q.extra?`<br><a target="_blank" rel="noopener noreferrer" href="${q.extra}">Drugie źródło · ${new URL(q.extra).hostname} ↗</a>`:""}`)+
   `<button class="primary" onclick="next()">${rounds.length===matchSize?'Zobacz wynik':'Następne pytanie'} <span>➜</span></button>`)
}
function finish(){
  const diff=points('human')-points('stone')
  show(`<img src="duel.webp" alt="">`+score('Wynik')+`<article><h2>${diff>0?'Ludzie górą!':diff<0?'Kamienie wygrały!':'Remis!'}</h2><p class="result">${diff>0?'Możecie wrócić do dyskusji, kto to wiedział.':diff<0?'Cisza na sali. Zwycięzcy też milczą.':'Tyle samo punktów. A ile mniej gadania.'}</p>
  <div class="line"><span>Ludzie</span><span>Kategoria</span><span>Kamienie</span></div>
  ${rounds.map(r=>`<div class="line"><div>${mark(r.human,r.q)}</div><span>${r.q.category}</span><div>${mark(r.stone,r.q)}</div></div>`).join('')}</article>
  <button class="primary" onclick="start()">Rewanż <span>➜</span></button><div class="sub"><button onclick="home()">Wróć na start</button></div>`)
}
fetch('questions.json?v=1000', {cache:'no-cache'}).then(r=>r.json()).then(data=>{
  bank=data
  ids=new Set(bank.map(q=>q.id))
  home()
}).catch(()=>show('<button onclick="location.reload()">Nie udało się pobrać pytań. Spróbuj ponownie.</button>'))
