# Ludzie kontra Kamienie

[Zagraj](https://ziemniaki.github.io/ludzie-kontra-kamienie/)

Jedna drużyna, pięć pytań, trzy możliwości. Każda strona dostaje punkt za poprawną odpowiedź. Remis kończy mecz. Domyślnie sami losujecie i wpisujecie wynik kamieni. W trybie automatycznym aplikacja losuje niezależnie z równym prawdopodobieństwem 1/3. Przy dwóch uporządkowanych monetach użyjcie OO = 0, OR = 1, RO = 2 i powtórzcie RR.

Gra działa jako statyczna strona. Lokalnie uruchom `python3 -m http.server 8000` i otwórz http://localhost:8000. Przeglądarka zapamiętuje identyfikatory odsłoniętych pytań do wyczerpania talii. Kolejne pytania z innych kategorii mają pierwszeństwo.

## Talia

Po drugim wydaniu w grze jest 210 kart w 25 kategoriach. Każda z odpowiedzi występuje 70 razy. W serii 111–210 są po cztery nowe karty na kategorię. Poprawne odpowiedzi w tej serii to 36 zer, 33 jedynki i 31 dwójek. Każda nowa karta ma dwa odnośniki. Czasem są to dwie publikacje tej samej instytucji lub dodatkowy kontekst dla wyjaśnienia. Nie należy traktować ich jako dwóch niezależnych ekspertyz.

Testy można uruchomić poleceniem `node test.cjs` w Node.js 22 lub nowszym. Sprawdzają przebieg gier i spójność talii. Ocena treści źródeł wymaga oddzielnej weryfikacji.

## Redakcja

Pierwsza talia to opracowanie przesłanego zestawu z zamianami i dodatkami. Numery oznaczają miejsca w talii, nie tożsamość z pierwowzorem. W questions.json każdy wpis zawiera id, category, question, answer (liczba 0, 1 lub 2), explanation i source. Odnośnik służy do sprawdzenia faktu po odsłonięciu. Czasem odpowiedź wynika z policzenia pozycji w źródle. Źródła różnią się rangą. Zgłoszenie błędu powinno zawierać treść pytania i kontrźródło.

Kolejne setki planujemy w 25 kategoriach. Na każdą zbieramy sześć kandydatur i wybieramy cztery. Szukamy w katalogach dzieł, regulaminach, wykazach nagród, archiwach muzeów i opisach konkretnych produktów. Zero wymaga pełnej listy lub wyraźnego wykluczenia. Przy pytaniach o rekordy i wyjątki szukamy niezależnego potwierdzenia. Odrzucamy nieostre definicje i odpowiedzi zmieniające się bez daty granicznej. Dążymy do równowagi odpowiedzi w całej puli. Nie narzucamy rozkładu w meczu.

Przed kolejną publikacją sprawdzamy unikalność faktów, odnośniki, zakres odpowiedzi i poprawność wyjaśnień. W próbie przy stole zapisujemy liczbę trafień i spory o brzmienie. Przy większej puli warto przechowywać daty weryfikacji, drugie źródła i historię zmian.
