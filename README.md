# Ludzie kontra Kamienie

[Zagraj](https://ziemniaki.github.io/ludzie-kontra-kamienie/)

Jedna drużyna, trzy możliwości. Wybierzcie 5, 10 lub 20 pytań. Rewanż zachowuje długość rundy. Każda strona dostaje punkt za poprawną odpowiedź. Remis kończy mecz. Domyślnie sami losujecie i wpisujecie wynik kamieni. W trybie automatycznym aplikacja losuje niezależnie z równym prawdopodobieństwem 1/3. Przy dwóch uporządkowanych monetach użyjcie OO = 0, OR = 1, RO = 2 i powtórzcie RR.

Gra działa jako statyczna strona. Lokalnie uruchom `python3 -m http.server 8000` i otwórz http://localhost:8000. Gra zapamiętuje każde pytanie przy wyświetleniu, także w przerwanym meczu. Historia jest wspólna dla osób korzystających z tego samego profilu przeglądarki. Po wyczerpaniu talii zaczyna się nowy cykl. Wyczyszczenie danych witryny usuwa historię. Kolejne pytania z innych kategorii mają pierwszeństwo.

## Talia

Gra ma 1000 kart w 26 kategoriach. W talii jest 333 zera, 333 jedynki i 334 dwójki. Karty 911–1000 obejmują m.in. badania nagrodzone Ig Noblem, niezwykłe zdarzenia historyczne i rekordy Guinnessa. Karty 811–910 dotyczą kuchni, napojów i nauki o żywności. Karty 711–810 dotyczą II wojny światowej. Karty 661–710 to autorskie łamigłówki logiczne. Każda zawiera wyjaśnienie i odsyła do obliczeń w logic.cjs. Karty 611–660 dotyczą głównie polskiej telewizji, muzyki i sportu z pierwszej dekady XXI wieku. Karty 561–610 dodają po dwa pytania w każdej kategorii. Karty 511–560 dotyczą polskiej popkultury, telewizji, muzyki i sportu, głównie z pierwszej dekady XXI wieku. Karty 461–510 to 50 kolejnych pytań z różnych dziedzin, z wyjaśnieniami i źródłami. Karty 411–460 to pytania o filmy i seriale. Karty 361–410 pochodzą z kolejnej nadesłanej paczki.

Pierwsze 360 kart zawiera po 120 odpowiedzi każdego rodzaju. Karty 311–360 pochodzą z nadesłanej paczki. Zawierają 17 zer, 17 jedynek i 16 dwójek.

 W serii 211–310 są 33 zera, 33 jedynki i 34 dwójki. Tematy to Wenecja, Peggy Guggenheim, Frank Zappa, beton, polskie przepisy, teorie spiskowe, Batman i sprawy kryminalne. Karty prawne odnoszą się do tekstów podlinkowanych przy odpowiedziach.

Pierwsze 210 kart zawiera po 70 odpowiedzi każdego rodzaju. W serii 111–210 są po cztery nowe karty na kategorię. Poprawne odpowiedzi w tej serii to 36 zer, 33 jedynki i 31 dwójek. Każda nowa karta ma dwa odnośniki. Czasem są to dwie publikacje tej samej instytucji lub dodatkowy kontekst dla wyjaśnienia. Nie należy traktować ich jako dwóch niezależnych ekspertyz.

Testy można uruchomić poleceniem `node test.cjs` w Node.js 22 lub nowszym. Sprawdzają przebieg gier i spójność talii. Ocena treści źródeł wymaga oddzielnej weryfikacji.

## Redakcja

Pierwsza talia to opracowanie przesłanego zestawu z zamianami i dodatkami. Numery oznaczają miejsca w talii, nie tożsamość z pierwowzorem. W questions.json każdy wpis zawiera id, category, question, answer (liczba 0, 1 lub 2), explanation i source. Odnośnik służy do sprawdzenia faktu po odsłonięciu. Czasem odpowiedź wynika z policzenia pozycji w źródle. Źródła różnią się rangą. Zgłoszenie błędu powinno zawierać treść pytania i kontrźródło.

W seriach tematycznych rozkład kategorii zależy od tematu. Szukamy w katalogach dzieł, regulaminach, wykazach nagród, archiwach muzeów i opisach konkretnych produktów. Zero wymaga pełnej listy lub wyraźnego wykluczenia. Przy pytaniach o rekordy i wyjątki szukamy niezależnego potwierdzenia. Odrzucamy nieostre definicje i odpowiedzi zmieniające się bez daty granicznej. Dążymy do równowagi odpowiedzi w całej puli. Nie narzucamy rozkładu w meczu.

Przed kolejną publikacją sprawdzamy unikalność faktów, odnośniki, zakres odpowiedzi i poprawność wyjaśnień. W próbie przy stole zapisujemy liczbę trafień i spory o brzmienie. Przy większej puli warto przechowywać daty weryfikacji, drugie źródła i historię zmian.
