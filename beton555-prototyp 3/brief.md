# Brief: prototyp ścieżki zakupowej – Beton555.com

## Kontekst
Beton555.com to sklep Lavina Sp. z o.o. (Warszawa) ze sprzętem i chemią do szlifowania, polerowania i pielęgnacji posadzek betonowych. Sklep działa na platformie CStore. Klienci to głównie wykonawcy i firmy: maszyny kosztują od kilku do ponad 100 tys. zł netto, a ceny są podawane w netto. Cel biznesowy: więcej zamówień złożonych samodzielnie w sklepie, zwłaszcza maszyn w programie START 50%, i mniej porzuceń na etapie zamówienia.

Problemy z audytu (FigJam „Beton555.com: audyt UX”), które rozwiązuje ten prototyp:
- U1 START 50%: nie wiadomo, jak z niego skorzystać (brak opcji przy zamówieniu).
- U2 Cena zmienia się z netto na brutto po dodaniu do koszyka.
- U3 Domyślnie paragon, brak NIP z GUS.
- U4 Dostawa maszyny 720 kg kurierem za 0 zł, bez kosztu i terminu.
- U5 Przecena bez jasnej informacji Omnibus (najniższa cena w brutto obok netto).
- U6 Brak dosprzedaży narzędzi i chemii do maszyny.
- U7 Lista maszyn bez parametrów, filtry z przyciskiem „Pokaż wyniki”, różne jednostki.
- U8 Porządek w kategoriach i nazwach.
- U10 Koszyk: „Przelicz” i „Wyczyść koszyk” jako dwa równorzędne czerwone przyciski.
- V1 Strona główna bez komunikatu, czym jest sklep, bez H1.
- V2 Galeria i przeładowany blok ceny na karcie produktu.
- V3 Pusta przestrzeń i nadmiar znaczków START 50%.
- V4 Checkout w innym stylu (zielone zaznaczenia, pola bez etykiet).

## Zadanie
Na podstawie material.md i DESIGN.md zbuduj klikalny prototyp ścieżki: strona główna → lista produktów → karta produktu → koszyk → zamówienie → potwierdzenie. Prototyp jest do pokazania klientowi, więc ma wyglądać jak ewolucja obecnej marki, a nie jak inna firma.

## Technicznie
- Kilka plików HTML (`index.html`, `lista.html`, `produkt.html`, `koszyk.html`, `zamowienie.html`, `potwierdzenie.html`) ze wspólnym `assets/styles.css` i `assets/app.js`. Bez frameworków i kroków budowania. (Odstępstwo od szablonu „jeden plik”, bo prototyp ma kilka ekranów.)
- Tylko desktop, projekt pod 1440 px, kontener max-width 1320 px.
- Font Montserrat z Google Fonts (400, 500, 600, 700). Kolory i style z material.md jako zmienne CSS w :root.
- Zdjęcia hot-linkowane z https://beton555.com/images/… (pełne ścieżki z material.md).
- Semantyczny HTML, klasy BEM, teksty po polsku.
- Interakcje w czystym JS: galeria, ilość w koszyku, przełącznik typu dokumentu, wybór płatności i dostawy, „pobierz dane z GUS” (symulacja z danymi demo), stan koszyka w localStorage z bezpiecznym fallbackiem (try/catch). Prototyp działa bez serwera, ale do testów: `python3 -m http.server`.

## Styl
- Skala nagłówków: H1 48 px (strona główna, hero) / 32 px (produkt, lista, koszyk), H2 28 px jak w oryginale, H3 20 px. Nazwy produktów 15–16 px/700.
- Przyciski: pill (999 px) jak w oryginale. Warianty: główny czerwony #AB1313 (hover #BD1A1A), obrysowy (2 px, ciemny tekst) dla akcji drugorzędnych, tekstowy link dla akcji pobocznych. Na zdjęciu: główny czerwony + biały obrysowy.
- Karty i kafle: biały, ramka 1 px #E3E5E8, rogi 12 px, bez cienia. Hover kart: delikatny cień i ramka #CFD4DA.
- Zaznaczenia w formularzu w kolorze marki (czerwony obrys + kropka), nie zielone.
- Biały tekst na zdjęciach zawsze z przyciemnieniem (kontrast min. 4.5:1).
- Badge START 50%: grafitowy jak dziś, ale tylko na kartach produktów objętych programem, nie w każdym miejscu.

## Sekcje

### Wspólne
0. Header: górny pasek (telefon, e-mail, godziny Pon.-Pt. 08:00-16:30, Zaloguj się, „Załóż konto: indywidualne rabaty”), wiersz z logo (logo-resize.jpg), szeroką wyszukiwarką z czerwonym przyciskiem, ikonami Konto / Porównaj / Ulubione / Koszyk z licznikiem i sumą netto; grafitowe menu z czerwonym „Produkty”. Bez zmian względem oryginału poza sumą w koszyku.
X. Stopka: newsletter, opis firmy, kolumny Sklep / Informacje / Kontakt jak w material.md, dane firmy z NIP. E-mail z stopki (info@beton555.com).

### index.html
1. Hero: zdjęcie IMG_7460 z przyciemnieniem z lewej, H1 (jedyny na stronie) z propozycją wartości z treści „O nas”, np. „Sprzęt i chemia do posadzek betonowych”, podtytuł o doborze i serwisie, CTA „Zobacz maszyny” (→ lista.html) i „Chemia i narzędzia”. Pod spodem pasek 4 korzyści z material.md. Rozwiązuje: V1.
2. Kategorie: 8 kafli z ikonami (jak dziś, ale równy rytm i bez pustego pasa pod spodem) + „Wszystkie kategorie (18)”. Rozwiązuje: V3, U8.
3. START 50% wyjaśniony w 3 krokach (z treści podstrony) + CTA „Zobacz maszyny w programie”. Rozwiązuje: U1, V3.
4. Wyróżnione maszyny: 4 karty z parametrami (moc, średnica, zasilanie) i ceną netto/brutto. Rozwiązuje: U7.
5. Rozwiązania do zadań: 3 kolumny linków z material.md. Bez zmian treści, czytelniejszy układ.

### lista.html (Szlifierki, polerki, szorowarki)
1. Breadcrumbs, H1 + licznik, podkategorie jako „chipy”.
2. Pasek: sortowanie (Polecane, Cena rosnąco, Cena malejąco), filtr „Tylko START 50%”, licznik wyników.
3. Filtry z lewej działające od razu (bez „Pokaż wyniki”): Producent, Zasilanie, Średnica robocza (zakresy w mm), Sterowanie. Aktywne filtry jako chipy z „Wyczyść”.
4. Siatka 3 kolumn z 11 produktami (bez L38REU – brak zdjęcia). Karta: zdjęcie, badge, nazwa, 3 parametry w ujednoliconym zapisie (kW, mm, zasilanie), cena netto + brutto, „Do koszyka” i „Porównaj”. Rozwiązuje: U7, U8.

### produkt.html (TQ Grind A5-L34)
1. Galeria: duże zdjęcie w stałej proporcji + miniatury (6 zdjęć). Rozwiązuje: V2.
2. Kolumna informacji: kategoria, H1, marka, indeks, dostępność, 4 kluczowe parametry.
3. Box zakupu (sticky): cena netto duża, brutto pod spodem, przekreślona cena i linia Omnibus drobnym tekstem (w PLN netto i brutto: [do potwierdzenia]), ilość + „Do koszyka”, box START 50% z wyliczeniem „dziś 24 150 zł netto, za 60 dni 24 150 zł netto”, dostawa „Transport paletowy, koszt i termin potwierdza doradca w ciągu [24 h]”, link „Zapytaj doradcę” (drugorzędnie), korzyści. Rozwiązuje: U1, U2, U4, U5, V2.
4. Zakładki jako sekcje: Opis (skrót z material.md, font marki), Specyfikacja (tabela, jedna średnica 835 mm z przypisem [do potwierdzenia 835/840]).
5. „Do tej maszyny przyda się” – 4 produkty z material.md z możliwością dodania jednym kliknięciem, oznaczone „[dobór do potwierdzenia]”. Rozwiązuje: U6.
6. Po dodaniu do koszyka: panel boczny z potwierdzeniem w netto + brutto i tymi samymi akcesoriami. Rozwiązuje: U2, U6.

### koszyk.html
1. Lista pozycji: zdjęcie, nazwa, indeks, ilość (auto-przeliczanie), cena netto i brutto, „Usuń” jako link.
2. Podsumowanie (sticky): Wartość netto, VAT 23%, Brutto, Dostawa „wycena / [koszt]”, przycisk „Przejdź do zamówienia”, informacja o START 50% gdy w koszyku jest produkt z programu. „Wyczyść koszyk” jako link. Rozwiązuje: U2, U10, U1.
3. Dosprzedaż pod listą. Rozwiązuje: U6.

### zamowienie.html (jedna strona, 3 kroki z numeracją)
1. Dane: przełącznik Firma (domyślnie) / Osoba prywatna; dla firmy NIP z przyciskiem „Pobierz dane z GUS” (demo wypełnia formularz), etykiety nad polami. Rozwiązuje: U3, V4.
2. Dostawa: Transport paletowy (maszyny) „[koszt] – wycena i termin od doradcy w 24 h”, Kurier DHL (narzędzia, chemia) „[koszt]”, Odbiór osobisty Warszawa, ul. Parowcowa 4B, 0 zł. Tylko Polska i kraje UE. Rozwiązuje: U4.
3. Płatność: START 50% (dla firm, weryfikacja po NIP, rozbicie kwoty), Odroczony termin płatności [warunki do potwierdzenia], Przelewy24, Przedpłata, Za pobraniem. Rozwiązuje: U1.
4. Podsumowanie z prawej: pozycje, netto, VAT, brutto, dostawa, przy START 50%: „Teraz” / „Za 60 dni”. Przycisk „Zamawiam z obowiązkiem zapłaty”.

### potwierdzenie.html
Numer zamówienia demo, co dalej (weryfikacja START 50% po NIP, kontakt doradcy w sprawie transportu), dane kontaktowe.

## Placeholdery
Wszystko, czego nie ma w material.md, w nawiasach kwadratowych, wyróżnione wizualnie (przerywana ramka, jasnożółte tło).
Znane placeholdery: koszt i termin transportu paletowego, koszt kuriera, czas odpowiedzi doradcy [24 h], warunki odroczonej płatności, dobór akcesoriów do maszyny, średnica TQ Grind 835/840 mm, brakujące parametry maszyn („—”), zdjęcie hero (docelowo stockowe), dane GUS (demo).

## Zasady
- Nie wymyślaj faktów (historia, liczby, opinie, ceny, warunki dostawy, raty). Copy przeredaguj tylko na bazie material.md.
- Ceny wyłącznie z material.md. Wyliczenia (VAT 23%, 50/50) liczone z tych cen.
- Pomiń zdjęcie L38REU i baner/zdjęcia z tekstem w grafice.
- Bez mobile, bez opinii klientów.

## Wynik
1. Pliki HTML + assets/styles.css + assets/app.js.
2. notes.md: placeholdery i potrzeby od klienta; 1–2 zdania na sekcję, jaki problem z audytu rozwiązuje (prosty język); założenia.

Pracujemy etapami: fundament + header + hero strony głównej, potem kolejne sekcje i ekrany, każdy po akceptacji poprzedniego.
