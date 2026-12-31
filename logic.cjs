// Niezależne obliczenia dla zagadek. Uruchom node test.cjs.
const range=n=>Array.from({length:n},(_,i)=>i), D=range(3)
const sum=p=>p.reduce((a,b)=>a+Number(b),0)
const tuples=(n,k)=>n?tuples(n-1,k).flatMap(p=>range(k).map(x=>[...p,x])):[[]]
const bits=n=>tuples(n,2)
const perm=p=>p.length?p.flatMap(x=>perm(p.filter(y=>x!==y)).map(r=>[x,...r])):[[]]
const hits=(p,q)=>p.filter((x,i)=>x===q[i]).length
function only(p){
 if(new Set(p).size!==1)throw Error('Brak jednoznacznej odpowiedzi: '+p)
 return p[0]
}
const pairs=n=>range(n).flatMap(i=>range(i).map(j=>(1<<i)|(1<<j)))
const weight=n=>sum(n.toString(2).split(''))
function swap(p,m){
 const q=p.slice(),[a,b]=range(p.length).filter(i=>m>>i&1)
 q[a]=p[b];q[b]=p[a];return q
}
function reach(start,moves){
 const visited=new Set([start])
 for(const x of visited)for(const m of moves)visited.add(x^m)
 return visited
}
function minimumChecks(worlds,rule){
 return sum(range(worlds[0].length).map(i=>worlds.some(p=>rule(p)!==rule(p.map((x,j)=>i===j?1-x:x)))))
}
const memo=new Map()
function ends(p){
 if(p.length===1)return new Set(p)
 const key=p.join()
 if(memo.has(key))return memo.get(key)
 const result=new Set()
 for(const m of pairs(p.length)){
  const [a,b]=p.filter((x,i)=>m>>i&1)
  const rest=p.filter((x,i)=>!(m>>i&1))
  for(const x of ends([...rest,Math.abs(a-b)].sort()))result.add(x)
 }
 memo.set(key,result);return result
}
function weigh(n){
 const outcomes=range(n).map(light=>Math.sign((light!==0)-(light!==1)))
 if(n>1&&new Set(outcomes).size===n)return 1
}
function records(n,directed){
 const edges=pairs(n)
 return bits(edges.length).map(p=>{
  const counts=range(n).fill(0)
  edges.forEach((m,k)=>{
   const [a,b]=range(n).filter(i=>m>>i&1)
   if(directed)counts[p[k]?a:b]++
   else if(p[k]){counts[a]++;counts[b]++}
  })
  return counts
 })
}
const graphs=n=>records(n,false),scores=n=>records(n,true)
const uniquePrefix=(ps,n)=>ps.some(p=>ps.filter(q=>hits(p.slice(0,n),q)===n).length===1)
function boxes(){
 const ps=perm(D).filter(p=>!hits(p,D))
 if(ps.length>1&&ps.every(p=>p[2]!==2)&&new Set(ps.map(p=>p[2])).size===ps.length)return 1
}
const months=range(7).flatMap(start=>range(4).map(extra=>range(7).map(d=>4+Number((d-start+7)%7<extra))))
function trail(x,edges){
 return !edges.length||edges.some(([a,b],i)=>(a===x||b===x)&&trail(a===x?b:a,edges.filter((_,j)=>i!==j)))
}
function hats(){
 const possible=bits(3).filter(p=>sum(p)<=2)
 const unsure=(ps,i,see)=>ps.filter(p=>ps.some(q=>q[i]!==p[i]&&see.every(j=>q[j]===p[j])))
 return only(unsure(unsure(possible,0,[1,2]),1,[2]).map(p=>p[2]))
}
module.exports={
 // Klucz jest w jednej ze skrytek 0, 1, 2. Napisy na nich głoszą kolejno „Tu”, „Nie w zerowej”, „Nie tutaj”. Tylko jeden mówi prawdę. Jaki numer ma skrytka z kluczem?
 661: only(D.filter(x=>sum([x===0,x!==0,x!==2])===1)),
 // Każde z dwojga, Ada i Bartek, albo zawsze kłamie, albo zawsze mówi prawdę. Ada mówi „Oboje kłamiemy”. Ilu z nich mówi prawdę?
 662: only(bits(2).filter(([a,b])=>a===+(!a&&!b)).map(sum)),
 // W urnie są kule z numerami od 1 do 6. Losujesz trzy różne kule. Ile trójek o sumie 10 składa się wyłącznie z liczb nieparzystych?
 663: tuples(3,7).filter(p=>p[0]<p[1]&&p[1]<p[2]&&sum(p)===10&&p.every(x=>x%2)).length,
 // W kolejce stoją Iga, Ola, Ewa i Jan. Ola jest tuż za Igą. Jan jest za Olą, ale nie jest ostatni. Ile osób stoi za Janem?
 664: only(perm([0,1,2,3]).filter(([i,o,e,j])=>o===i+1&&j>o&&j<3).map(x=>3-x[3])),
 // Trzy skrzaty mają różne dodatnie liczby monet, razem siedem. Ile monet ma środkowy pod względem bogactwa?
 665: only(tuples(3,8).filter(([a,b,c])=>a>0&&a<b&&b<c&&a+b+c===7).map(x=>x[1])),
 // Na trzech kartach są liczby 1, 2 i 3, każda raz. Każda karta ma z tyłu inną z tych liczb niż z przodu. Z tyłu też nie ma powtórek. Ile układów tyłów jest możliwych?
 666: perm([1,2,3]).filter(p=>p.every((x,i)=>x!==i+1)).length,
 // W zamkniętym kręgu siedzi siedem osób. Każda ma mieć jednego sąsiada w kapeluszu i jednego bez. Ile układów kapeluszy spełnia warunek?
 667: bits(7).filter(p=>p.every((x,i)=>x!==p[(i+2)%7])).length,
 // Na stole są karty A, K, 4 i 7. Każda ma literę po jednej stronie i cyfrę po drugiej. Ile kart co najmniej trzeba odwrócić, by sprawdzić zasadę „Każda samogłoska ma z tyłu parzystą cyfrę”?
 668: minimumChecks(bits(4),([a,k,f,s])=>a&&!s),
 // Każdy z trzech braci ma dokładnie tyle samo braci co sióstr. Wszyscy mają tych samych rodziców. Ile sióstr ma każda z dziewczynek w tej rodzinie?
 669: only(range(6).filter(s=>s===3-1).map(s=>s-1)),
 // Zapisano liczby od 1 do 9. W ruchu ścierasz dwie i wpisujesz ich różnicę bez znaku. Ile parzystych wartości może mieć ostatnia liczba?
 670: [...ends([1,2,3,4,5,6,7,8,9])].filter(x=>x%2===0).length,
 // Trzy lampy A, B, C są zgaszone. Jeden guzik przełącza A i B, drugi B i C. Ile różnych zestawów dokładnie dwóch świecących lamp można uzyskać, jeśli B ma być zgaszona?
 671: [...reach(0,[3,6])].filter(x=>!(x&2)&&weight(x)===2).length,
 // W worku są trzy czerwone i trzy niebieskie kule. Wyjęto cztery. Ile czerwonych trzeba było wyjąć, jeśli w worku zostało po tyle samo kul każdego koloru?
 672: only(range(4).filter(r=>3-r===3-(4-r))),
 // Na wyspie każdy zawsze kłamie albo zawsze mówi prawdę. Ala mówi „Ben kłamie”, Ben „Celina kłamie”, Celina „Ala kłamie”. Ile jest spójnych podziałów ról?
 673: bits(3).filter(([a,b,c])=>a!==b&&b!==c&&c!==a).length,
 // Kłódka ma kod z cyfr 0, 1, 2 użytych po jednej. Próby 012 i 120 mają po jednej cyfrze na właściwym miejscu. W próbie 201 środkowa cyfra jest trafiona. Jaka jest pierwsza cyfra kodu?
 674: only(perm(D).filter(p=>hits(p,D)===1&&hits(p,[1,2,0])===1&&p[1]===0).map(p=>p[0])),
 // W szufladzie są czarne, białe i szare skarpety, po pięć każdego koloru. Wyciągasz pięć w ciemno. Ile par jednakowego koloru na pewno da się utworzyć, jeśli każdej skarpety wolno użyć raz, a pary mogą mieć różne kolory?
 675: Math.min(...tuples(3,6).filter(p=>sum(p)===5).map(p=>sum(p.map(x=>Math.floor(x/2))))),
 // Na wadze dwie gruszki równoważą jabłko i śliwkę. Jabłko waży tyle co trzy śliwki. Ile śliwek równoważy gruszkę, jeśli owoce tego samego rodzaju ważą tyle samo?
 676: (3+1)/2,
 // W turnieju czterech drużyn każda gra raz z każdą, bez remisów. Ile drużyn może mieć po trzy zwycięstwa, jeśli każda drużyna przegrała co najmniej raz?
 677: Math.max(...scores(4).filter(p=>p.every(x=>x<3)).map(p=>p.filter(x=>x===3).length)),
 // W kwadracie 3 × 3 zaznaczono cztery narożne pola. Nie wolno przesuwać kawałków. Ile prostych cięć co najmniej trzeba wykonać, by każde znalazło się na osobnym kawałku?
 678: Math.min(...range(5).filter(n=>1+n*(n+1)/2>=4)),
 // Pociąg ma pięć wagonów. Bar jest tuż przed sypialnym i za pocztowym. Między pocztowym a sypialnym są dwa wagony. Ile wagonów dzieli pocztowy od baru?
 679: only(tuples(3,5).filter(([p,b,s])=>p<b&&b+1===s&&s-p===3).map(([p,b])=>b-p-1)),
 // Na tarczy zegara pionek startuje na 12. W każdym ruchu skacze o cztery godziny do przodu. Ile spośród pól 2, 6 i 10 może odwiedzić?
 680: [2,6,10].filter(x=>range(12).some(i=>4*i%12===x)).length,
 // Z trzech identycznych z wyglądu monet jedna jest lżejsza. Ile ważeń na wadze szalkowej bez odważników wystarczy w najgorszym przypadku, jeśli wybierzesz najlepszą strategię?
 681: weigh(3),
 // Dwie kostki mają ścianki od 1 do 6. Suma oczek wynosi 8, a iloczyn jest nieparzysty. Ile takich wyników jest możliwych, jeśli kostki mają różne kolory?
 682: tuples(2,7).filter(([a,b])=>a+b===8&&a*b%2).length,
 // W pokoju są cztery osoby. Każda uścisnęła dłoń innej liczbie osób z tej czwórki. Ile układów powitań spełnia ten opis?
 683: graphs(4).filter(p=>new Set(p).size===4).length,
 // Na stole leżą cztery zakryte karty. Dokładnie dwie są czerwone. Ile kart trzeba odsłonić w najlepszym możliwym przypadku, żeby znać kolor wszystkich czterech?
 684: Math.min(...range(5).filter(n=>uniquePrefix(bits(4).filter(x=>sum(x)===2),n))),
 // Tylko jedno ze zdań jest prawdziwe. A mówi „W sejfie jest zero monet”. B mówi „Jest najwyżej jedna”. C mówi „Jest mniej niż trzy”. Ile monet jest w sejfie?
 685: only(range(5).filter(n=>sum([n===0,n<=1,n<3])===1)),
 // Trzy osoby zajęły miejsca 1, 2 i 3. Ada jest przed Benem, Ben przed Celiną, a Celina przed Adą. Ile kolejności spełnia wszystkie trzy relacje?
 686: perm(D).filter(([a,b,c])=>a<b&&b<c&&c<a).length,
 // W pewnym miesiącu są aż pięć poniedziałków, pięć wtorków i pięć śród. Ile czwartków przypada w nim ponad zwykłe cztery?
 687: only(months.filter(p=>p.slice(0,3).every(x=>x===5)).map(p=>p[3]-4)),
 // Na starcie jest pięciu biegaczy. Każdy z nich dokładnie raz wyprzedził każdego, kto startował przed nim. Innych zmian kolejności nie było. Ilu biegaczy ukończyło wyścig przed osobą, która startowała trzecia?
 688: only(perm(range(5)).filter(p=>range(5).every(i=>range(i).every(j=>p.indexOf(i)<p.indexOf(j)))).map(p=>p.indexOf(2))),
 // Są trzy pudełka. Jedno zawiera tylko migdały, drugie tylko orzechy laskowe, trzecie mieszankę. Wszystkie etykiety są błędne. Ile pojedynczych sztuk wystarczy wyjąć bez patrzenia do środka, by na pewno poprawić wszystkie etykiety?
 689: boxes(),
 // Na kartce widnieje 100. W ruchu wolno dodać 6 lub odjąć 9. Ile liczb ze zbioru 0, 3, 6 można w ten sposób osiągnąć?
 690: [0,3,6].filter(n=>(100-n)%3===0).length,
 // W rzędzie pięciu foteli trzeba posadzić trzy osoby tak, by nikt nie siedział obok nikogo. Ile różnych zestawów zajętych foteli jest możliwych, jeśli nie rozróżniamy osób?
 691: bits(5).filter(p=>sum(p)===3&&p.every((x,i)=>!x||!p[i+1])).length,
 // Pies goni kota po okrągłym torze z sześcioma polami. Kot jest dwa pola przed nim. W każdym takcie pies idzie o trzy pola, kot o dwa w tę samą stronę. Po ilu taktach po raz pierwszy skończą ruch na tym samym polu?
 692: range(7).find(t=>3*t%6===(2+2*t)%6),
 // Ktoś schował monetę pod jednym z kubków A, B, C. Wiadomo, że jeśli nie leży pod A, to leży pod B. Pod B jej nie ma. Ile kubków trzeba podnieść, żeby wyjąć monetę bez zgadywania?
 693: D.filter(x=>(x===0||x===1)&&x!==1).length,
 // Dziewięć pól planszy 3 × 3 trzeba pokryć kostkami domina, każda zajmuje dwa sąsiednie pola. Ile jest pełnych pokryć bez nakładania i wystawania poza planszę?
 694: range(6).filter(n=>2*n===9).length,
 // W ciemności masz znaleźć dwie baterie tej samej marki. W pudełku są cztery marki, po trzy sztuki. Masz już trzy różne marki w dłoni. Ile dodatkowych baterii musisz wyjąć, żeby mieć pewność trafienia pary?
 695: range(4).find(n=>tuples(n,4).every(p=>new Set([0,1,2,...p]).size<3+n)),
 // Na planszy 2 × 3 każdy rząd ma zawierać dokładnie jeden pusty kubek, a każda kolumna co najmniej jeden pusty. Reszta kubków jest pełna. Ile układów spełnia oba warunki?
 696: bits(6).filter(p=>sum(p.slice(0,3))===1&&sum(p.slice(3))===1&&D.every(i=>p[i]||p[i+3])).length,
 // Na stole leżą karty z cyframi 0, 1 i 2. Ile różnych trzycyfrowych liczb parzystych większych od 150 ułożysz, używając każdej karty raz?
 697: perm(D).map(p=>Number(p.join(''))).filter(n=>n>150&&n%2===0).length,
 // Na mapie są cztery miasta A, B, C, D. Drogi prowadzą w obie strony między A i B, B i C, C i D, D i A oraz B i D. Ile miast może być początkiem spaceru każdą drogą dokładnie raz?
 698: range(4).filter(x=>trail(x,[[0,1],[1,2],[2,3],[3,0],[1,3]])).length,
 // Ktoś zmienił kolejność trzech różnych książek na półce. Dokładnie jedna została na swoim miejscu. Ile zamian dwóch książek wystarczy, by przywrócić początkowy porządek?
 699: only(perm(D).filter(p=>hits(p,D)===1).map(p=>pairs(3).filter(m=>hits(swap(p,m),D)===3).length)),
 // W skrzyni są żetony po 4 i po 7 punktów. Ile kombinacji liczby żetonów obu rodzajów daje dokładnie 13 punktów?
 700: tuples(2,5).filter(([a,b])=>4*a+7*b===13).length,
 // Ala i Ben mają na czołach po liczbie z zestawu 0, 1, 2. Liczby różnią się o jeden. Każde widzi tylko cudzą liczbę. Ala szczerze mówi „Nie znam swojej”. Jaką liczbę ma Ben?
 701: only(D.filter(b=>D.filter(a=>Math.abs(a-b)===1).length>1)),
 // Z trzech białych i dwóch czarnych czapek rozdano trzy. Ala widzi czapki Bena i Celiny, Ben tylko Celiny. Oboje znają zasady i rozumują bezbłędnie. Ala mówi zgodnie z prawdą, że nie zna swojego koloru. Ben słyszy to i też nie zna swojego. Ile czarnych czapek nosi Celina?
 702: hats(),
 // Jedne z trojga drzwi prowadzą na wolność. Obaj strażnicy wiedzą które. Jeden zawsze kłamie, drugi zawsze mówi prawdę. Możesz pytać o to, co odpowiedziałby drugi. Ile pytań typu „tak lub nie” trzeba zadać jednemu z nich przy najlepszej strategii w najgorszym przypadku?
 703: range(4).find(n=>2**n>=3&&D.every(d=>bits(2).some(p=>p.every((v,i)=>v===+(d!==i))))),
 // Na pięciu kartach zapisano po jednym zdaniu. Karta numer n głosi „Dokładnie n z tych pięciu zdań jest prawdziwych”. Numery to 1, 2, 3, 4, 5. Ile różnych liczb prawdziwych zdań jest logicznie możliwych?
 704: range(6).filter(n=>range(5).filter(i=>i+1===n).length===n).length,
 // Siedem osób głosuje na A lub B. A wygrywa. Gdyby dwie osoby głosujące na A zmieniły głos na B, wygrałoby B. O ile głosów co najmniej wygrało A?
 705: Math.min(...range(8).filter(a=>a>7-a&&a-2<9-a).map(a=>2*a-7)),
 // Każdy z czterech podejrzanych wskazał jedną inną osobę z tej czwórki. Nikt nie wskazał tego, kto wskazał jego. Ile osób co najwyżej mogło wskazać tę samą osobę?
 706: Math.max(...tuples(4,4).filter(p=>p.every((x,i)=>x!==i&&p[x]!==i)).map(p=>Math.max(...range(4).map(i=>p.filter(x=>x===i).length)))),
 // Na stole leżą cztery żetony z literami A, B, C, D w tej kolejności. W ruchu przenosisz pierwszy na koniec. Ile razy podczas pierwszych czterech ruchów po zakończeniu ruchu zobaczysz kolejność D, C, B, A?
 707: range(4).filter(i=>'ABCDABCD'.slice(i+1,i+5)==='DCBA').length,
 // W poniedziałek zegar pokazywał właściwą godzinę. We wtorek o tej samej porze spóźniał się o 4 minuty. W środę o tej porze spóźniał się już o 8 minut. Jeśli chodzi stale w tym samym tempie, ile minut straci przez następne 6 godzin?
 708: (8-4)*6/24,
 // Ala wybrała dwie różne liczby całkowite od 1 do 6. Ben zna ich sumę i mówi „Nie znam pary”. Celina słyszy to i wie, że mniejszą liczbą jest 4. Ile par pozostaje jej do wyboru?
 709: tuples(2,7).filter(([a,b])=>a===4&&a<b&&tuples(2,7).some(([x,y])=>x>0&&x<y&&x!==a&&x+y===a+b)).length,
 // W sejfie jest 0, 1 albo 2 diamenty. Strażnik mówi „Jeżeli jest choć jeden, to są dwa”, a potem „Nie ma dwóch”. Oba zdania są prawdziwe. Ile diamentów jest w sejfie?
 710: only(D.filter(n=>(!n||n===2)&&n!==2)),
}
