# material.md – Beton555.com (stan na 10.12.2026)

Zebrane z https://beton555.com/ (platforma CStore). Tylko desktop. Tokeny wizualne szczegółowo w `DESIGN.md`.
Wszystkie ścieżki obrazów są względem `https://beton555.com/`.

## 1. Design tokeny

```css
:root {
  /* kolory */
  --color-bg: #FFFFFF;            /* tło strony, karty, kafle */
  --color-surface: #F1F2F4;       /* panele: pasek nad listą, podsumowanie koszyka, box doradcy */
  --color-primary: #AB1313;       /* wszystkie główne przyciski, cena promocyjna, linki akcji */
  --color-primary-hover: #BD1A1A; /* hover głównego przycisku (z CSS sklepu) */
  --color-nav: #545C66;           /* pasek menu */
  --color-topbar: #2B3138;        /* górny pasek kontaktowy, badge START 50% */
  --color-text: #1F2328;          /* nagłówki, nazwy produktów */
  --color-text-strong: #000000;
  --color-text-muted: #5F6874;    /* etykiety kategorii, tekst pomocniczy */
  --color-text-meta: #6B7280;     /* indeks, cena brutto */
  --color-border: #E3E5E8;        /* ramki kart i kafli */
  --color-border-input: #CFD4DA;  /* obrys pól */
  --color-success: #1E7B34;       /* „Dostępny od ręki” (wartość przybliżona, nie zmierzona) */

  /* typografia: Montserrat (Google Fonts) w całym sklepie */
  --font: "Montserrat", sans-serif;
  /* H2 sekcji: 28px/700; tytuły karuzel: 22px/400 z czerwoną kreską z lewej;
     nazwa produktu 15px/700; cena netto 17px/700; brutto 12–13px/400;
     body 13–15px/400, lh 1.5; menu 14px/600 białe; badge 11px/700.
     Strona główna nie ma H1. H1 produktu ~32px/700. */

  /* kształty */
  --radius-pill: 999px;   /* przyciski, wyszukiwarka, pola formularza */
  --radius-card: 12px;    /* karty produktów, kafle kategorii */
  --radius-badge: 6px;

  /* layout */
  --container: 1430px;    /* oryginał; w prototypie 1320px na 1440px */
}
```
Przyciski: główny czerwony pill, biały tekst 15px/700, wysokość 40–48px, padding 0 20–24px, często z ikoną koszyka; hover #BD1A1A. Drugi wariant (strona produktu): biały z czarnym obrysem 2px. Karty bez cienia, ramka 1px, padding 14px. Cienie tylko na nakładkach (modal, dropdown).

## 2. Strona główna

- Logo: `/images/logo/logo-resize.jpg` (415×90, wersja świąteczna z czapką Mikołaja), `/images/logo/logo.png` (415×104).
- Górny pasek: +48 518 961 321 · info@beton555.com · FB, YouTube, Instagram, LinkedIn · Zaloguj się · Załóż konto: indywidualne rabaty · PL.
- Header: logo, wyszukiwarka „Czego szukasz? Np. szlifierka planetarna, pad diamentowy” + przycisk „Szukaj”, ikony: Konto, Porównaj, Ulubione, Koszyk.
- Menu: [Produkty] Rozwiązania ▾ · Producenci ▾ · Serwis & Naprawa ▾ · Szkolenia · Program START 50% · Dla klienta ▾ · Kontakty.
- Hero: slider 8 banerów (`/images/banners/…`). **Wszystkie mają tekst wtopiony w grafikę** (Lavina ECO, Trowel Shine, rabat 5% do 31.12.2026, Ultralit GR-D70, START 50%, odkurzacze, zacieraczki, „Zrób ze starej posadzki nową”). Nie nadają się jako tło pod nowy tekst.
- Czyste zdjęcia (bez tekstu), z bloga:
  - `/images/blog/IMG_7460.jpeg` 1280×853: szorowarka w jasnej hali, polerowana posadzka. **Kandydat na hero.**
  - `/images/blog/IMG_7206-1.jpg` 1280×960: maszyna w pustej hali.
  - `/images/blog/Lavina_ECO_1200x1200.jpg` 1200×1200: Lavina ECO z kolorowymi padami.
  - `/images/blog/Pioneer_Eclipse_21.jpg` 600×335 (za małe na duży format).
- Pasek korzyści (dosłownie):
  - 2 lata gwarancji: na wszystkie szlifierki do posadzek kupione u nas
  - Program START 50%: połowa przy odbiorze, reszta po 60 dniach
  - Szkolenia i pokazy: 3-4 razy w roku w Warszawie, próby na obiektach
  - Serwis i doradztwo: obsługa serwisowa i dobór technologii
- Sekcja „O nas” (dosłownie): „Lavina Sp. z o.o.: sprzęt, technologie i wsparcie. Od ponad 15 lat Lavina Sp. z o.o. dostarcza sprzęt i środki chemiczne do szlifowania, polerowania, renowacji i pielęgnacji posadzek betonowych. Doradzamy wykonawcom i przede wszystkim pomagamy dobierać rozwiązania do konkretnych zadań. Naszym kluczowym priorytetem jest bliska współpraca z wykonawcami, wsparcie technologiczne oraz szybki i skuteczny serwis.”
- „Szukasz rozwiązania do konkretnego zadania?” – 3 grupy:
  - Obróbka powierzchni: Zdzieranie kleju i żywicy · Beton polerowany Lavina Floor · Beton polerowany Lavina ECO · Trowel Shine · Groszkowanie · Szlifowanie mleczka · Renowacja marmuru i granitu · Naprawa i uzupełnianie ubytków
  - Czyszczenie posadzek przemysłowych: Mycie posadzek padem diamentowym · Mycie i czyszczenie posadzek szorowarką · Lavina ECO dogłębne czyszczenie, polerowanie betonu · Mycie posadzek betonowych przemysłowych
  - Posadzkarstwo betonowe: Posadzka betonowa zacierana · Impregnacja i curing świeżego betonu · Szlifowanie mleczka pod żywice · Czyszczenie pobudowlane posadzki betonowej · Posadzka betonowa bezpyłowa · Naprawa i uzupełnianie ubytków · Uzupełnianie dylatacji
- Blog (3 ostatnie): 23.11.2026 „Ultralit GR-D70 – skuteczne szlamowanie i naprawa posadzek betonowych przed polerowaniem” · 10.09.2026 „Beton polerowany do magazynów i hal przemysłowych — czy to najlepsze rozwiązanie posadzkowe?” · 01.06.2026 „Renowacja, szlifowanie i polerowanie betonu – biznes z dużym potencjałem”.

Stopka:
- Newsletter: promocje i nowości (pole e-mail + „Zapisz się”).
- „Lavina Sp. z o.o.: sprzęt, technologie i wsparcie dla posadzek betonowych.”
- Sklep: Wszystkie kategorie · Producenci · 555 Wyprzedaż (/555-wyprzedaz-c9315) · Program START 50% (/program-start-50-r224)
- Informacje: Dostawa i płatność (/contact#dostawa) · Serwis i naprawa (/serwis-r98) · Szkolenia i seminaria (/seminaria-szkolenia-c9313) · Blog · Regulamin · Polityka prywatności
- Kontakt: +48 518 961 321 · info@beton555.com · Pon.-Pt. 08:00-16:30 · Lavina Sp. z o.o., ul. Parowcowa 4B, 02-445 Warszawa · NIP: 522-30-11-204
- Linki: lavinaeco.com · suprashine.eu

## 3. Kategorie (kolejność ze strony głównej, wszystkie klikalne)

Kafle: białe, ramka 1px, rogi 12px, ikona liniowa po lewej, podpis 14px po prawej, 4 w rzędzie. Ikony to rysunki, nie zdjęcia. Na stronie jest link „Wszystkie kategorie (18)”.

| Nazwa | Link | Ikona |
|---|---|---|
| Szlifierki, polerki, szorowarki | /szlifierki-polerki-szorowarki-c9288 | /images/categories/7f6c17649593955173ad82053229482f.jpg |
| Zacieraczki, dyski, łopatki | /zacieraczki-dyski-lopatki-c9366 | /images/categories/17967a96ee3330be8b6a3285a058c44f.jpg |
| Frezarki, nacinarki, akcesoria | /frezarki-nacinarki-akcesoria-c9414 | /images/categories/316111e6ece0c24425f4451c94cacb11.jpg |
| Śrutownice, akcesoria | /srutownice-akcesoria-c9420 | /images/categories/b1d808016d8dda5ed8b6f3fc101d047d.jpg |
| Odkurzacze przemysłowe, separatory | /odkurzacze-przemyslowe-separatory-c9368 | /images/categories/e298df1e1a56dc37d1a9902f1329e196.jpg |
| Narzędzia do szlifierek, polerek | /narzedzia-do-szlifierek-polerek-c9299 | /images/categories/b57c5d8b19582bf31f5d7f3502291a7c.jpg |
| Pady diamentowe, siatki | /pady-diamentowe-siatki-c9396 | /images/categories/5eec57bcdb1313e42c266faf1b49bf71.jpg |
| Krzemiany, impregnaty, barwniki | /krzemiany-impregnaty-barwniki-c9310 | /images/categories/0a8dbc3a6f20b986bb4d9d18b78bfde0.jpg |

Podkategorie „Szlifierki, polerki, szorowarki”: Szlifierki planetarne i jednogłowicowe · Polerki wysokoobrotowe, pady i akcesoria · Szorowarki, pady i akcesoria · Maszyny Demo · Adaptery i akcesoria. Liczba produktów w kategorii: 59.

## 4. Produkty

### Lista „Szlifierki, polerki, szorowarki” (kolejność ze strony, parametry z tabel na kartach produktów)

Zdjęcia: `/images/full/<plik>` (800 px). Miniatury z listy (`/images/mini/…`, 250 px) są za małe.

| # | Nazwa | Link | Zdjęcie /images/full/ | Netto | Brutto | Moc | Średnica robocza | Zasilanie | Waga | Sterowanie | Badge |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Szlifierka podwójna planetarna, sterowana pilotem TQ Grind | /szlifierka-podwojna-planetarna-sterowana-pilotem-tq-grind-p745 | 27e274de70873f79ddc0fecd98f5da1e.jpg | 148 035,00 | 182 083,05 | 15 kW × 2 | 1400 mm | Elektryczne 380V | 1200 kg | Pilot | – |
| 2 | Lavina LP36 zestaw szlifujący na bazie zacieraczki | /lavina-lp36-zestaw-szlifujacy-na-bazie-zacieraczki-p466 | 73686af1bb5ba6ad6aaedecd8e58d217.jpg | 142 778,00 | 175 616,94 | 17 kW | 2× 914 mm | Propan | 645 kg | Samojezdna | – |
| 3 | Lavina LP30E | /lavina-lp30e-p693 | 2f1ec1f0daf9224e9581ec7812e06fcf.jpg | 105 173,00 | 129 362,79 | 11 kW | brak danych | Elektryczne 400V | 445 kg | Samojezdna | – |
| 4 | Szlifierka TQ Grind A5-L34 elektryczna, zdalnie sterowana | /szlifierka-tq-grind-a5-l34-elektryczna-zdalnie-sterowana-p767 | 6631b8a9c23536aabc69588a1122138f.jpg | 48 300,00 (przekreślone 58 650,00) | 59 409,00 | 18,5 kW | 835 mm | Elektryczne 380V | 720 kg | Pilot | START 50% |
| 5 | Szlifierka Lavina L30RS7 elektryczna, zdalnie sterowana | /szlifierka-lavina-l30rs7-elektryczna-zdalnie-sterowana-p809 | 026da81547d5b1e2fe299bfd0ea58892.jpg | 118 000,00 | 145 140,00 | 11 kW | 783 mm | Elektryczne 380V | 528 kg | Pilot | – |
| 6 | Szlifierka Lavina L31RES7 elektryczna, zdalnie sterowana | /szlifierka-lavina-l31res7-elektryczna-zdalnie-sterowana-p757 | 0458d3501c368c3efdbf84bbbe4f8b4a.jpg | 132 571,00 | 163 062,33 | 15 kW | brak danych | Elektryczne 380V | 569 kg | Pilot | – |
| 7 | Lavina 25RS7 szlifierka planetarna | /lavina-25rs7-szlifierka-planetarna-p778 | cfcdf0de281dbed93865ad9ee1961cf1.jpg | 108 750,00 | 133 762,50 | 11 kW | 673 mm | Elektryczne 380V | 515 kg | Pilot | – |
| 8 | LAVINA B36G-S, szlifierka | /lavina-b36g-s-szlifierka-p342 | 6c35204ed1e8d5a7b1e3a099bbf75eae.jpg | 68 645,00 | 84 433,35 | 13,3 kW | 965 mm | Propan | 280 kg | Pchana | START 50% |
| 9 | Lavina L30GKS7, szlifierka planetarna | /lavina-l30gks7-szlifierka-planetarna-p700 | 16b5b4f264f8df8f2b1072760cc9e180.jpg | 111 548,00 | 137 204,04 | 17,9 kW (24 hp) | 783 mm | brak danych | 420 kg | brak danych | – |
| 10 | Lavina 30ES7, szlifierka planetarna | /lavina-30es7-szlifierka-planetarna-p699 | 482bbcb5989b0d2b92e909dff7671663.jpg | 78 436,56 | 96 476,97 | 11 kW | 760 mm | Elektryczne 400V | 412 kg | Pchana | – |
| 11 | Lavina 25LES7 szlifierka planetarna | /lavina-25les7-szlifierka-planetarna-p714 | 6eb92895b4591d5f611fa9994527bb9b.jpg | 66 725,00 | 82 071,75 | 11 kW (15 hp) | 673 mm | brak danych | 440 kg | brak danych | START 50% |
| 12 | Szlifierka Lavina L38REU elektryczna, zdalnie sterowana | /szlifierka-lavina-l38reu-elektryczna-zdalnie-sterowana-p879 | (zdjęcie prawie puste, pominąć) | 149 000,00 | 183 270,00 | 18,5 kW | 924 mm | brak danych | 732 kg | Pilot | – |

Filtry na liście: Producent (Lavina Superabrasive, Pioneer Eclipse, TQ Grind, Von Arx) · Średnica robocza · Ilość narzędzi (12/24, 18/36) · Obroty · Moc silnika · Rodzaj zasilania + przycisk „Pokaż wyniki”. Sortowanie: „domyślne”, „Pokazuj 100”.

### Inne produkty (do strony głównej i dosprzedaży)

| Nazwa | Link | Zdjęcie /images/full/ | Netto | Brutto | Uwagi |
|---|---|---|---|---|---|
| Lavina 16EU, szlifierka planetarna | /lavina-16eu-szlifierka-planetarna-p12 | f4d5b72b209abb6621955d22eade8ff8.jpg | 24 760,00 | 30 454,80 | START 50% |
| LAVINA LV650EU odkurzacz przemysłowy | /lavina-lv650eu-odkurzacz-przemyslowy-p823 | 1ba4b7fa1e0cc6d1e91c8543e92dda48.jpg | 20 240,00 | 24 895,20 | START 50% |
| Ultralit Hard Premium krzemian litu do betonu 18% | /ultralit-hard-premium-krzemian-litu-do-betonu-18-p130 | 2ad368c084ee0fb87ddb05c658b95d95.jpg | od 291,74 | od 358,84 | warianty |
| Ultralit Gloss Shield impregnat do betonu o dużej zawartości nano polimeru | /ultralit-gloss-shield-impregnat-do-betonu-o-duzej-zawartosci-nano-polimeru-p134 | a56269f23991af55cc37b5af901e0f08.jpg | od 637,07 | od 783,60 | warianty |
| DO ŚREDNIO TWARDEGO BETONU segment diamentowy podwójny (okrągły) | /do-srednio-twardego-betonu-segment-diamentowy-podwojny-okragly-p27 | fe2c35dc75e58782723b32bc9795aefd.jpg | od 137,00 | od 168,51 | |
| DO BARDZO TWARDEGO BETONU segment czarny X2R-EHC | /do-bardzo-twardego-betonu-segment-czarny-x2r-ehc-p816 | 8733f10d115d15d7c5bc3fee7df96249.jpg | 167,00 | brak odczytu | |
| Segment do zdzierania powierzchni QuickChange EPCD bez paska | /segment-do-zdzierania-powierzchni-quickchange-epcd-bez-paska-p446 | f950364aa607b673024f82ceabf69128.jpg | 295,00 | brak odczytu | |

Uwaga: nie wiemy, które narzędzia pasują do konkretnej maszyny. Opis TQ Grind wspomina „12 lub 24 narzędzia XQC Lavina”. Dobór akcesoriów w prototypie to placeholder do potwierdzenia z klientem.

### Karta produktu: TQ Grind A5-L34 (/szlifierka-tq-grind-a5-l34-elektryczna-zdalnie-sterowana-p767)

- Breadcrumbs: Strona główna › Szlifierki, polerki, szorowarki › Szlifierki planetarne i jednogłowicowe › Szlifierki planetarne (pilot) › produkt.
- Kategoria: Szlifierki planetarne (pilot) · Marka: TQ Grind · Indeks: A5-L34 · „Dostępny od ręki”.
- Ceny: przekreślone 58 650,00 PLN netto; 48 300,00 PLN netto; 59 409,00 PLN brutto; „Najniższa cena z ostatnich 30 dni: 59 408,99 PLN”.
- Box doradcy: „Nie wiesz, czy to produkt dla Ciebie? Nasz doradca dobierze rozwiązanie do Twojego projektu i przygotuje indywidualną ofertę.” Przycisk „Skontaktuj się z doradcą”, +48 518 961 321, Pon.-Pt. 08:00-16:30.
- Lista korzyści: 2 lata gwarancji na szlifierki · Program START 50%: połowa teraz, reszta po 60 dniach · Serwis i części w Warszawie · Dostawa w Polsce i UE.
- Parametry (tabela): Ilość narzędzi 12/24 · Moc silnika 18,5 kW · Średnica robocza 835 mm · Rodzaj zasilania Elektryczne 380V · Sterowanie Na pilocie · Napięcie 380-400V · Waga 720 kg. (Opis podaje 840 mm, niezgodność.)
- Zakładki: Opis produktu · Specyfikacja · Video · Pliki.
- Opis (skrót oryginału): 4-głowicowa szlifierka planetarna do intensywnego szlifowania i polerowania posadzek betonowych na dużych powierzchniach przemysłowych i komercyjnych, zdalne sterowanie pilotem. Zastosowanie: hale, magazyny, centra handlowe; zdzieranie starych warstw; posadzki dekoracyjne; renowacja betonu, lastryko i kamienia. Gwarancja 24 miesiące (Lavina Poland, Warszawa), dostawa i serwis w Warszawie, narzędzia i akcesoria od ręki z magazynu.
- Galeria (/images/full/, 14 zdjęć): 6631b8a9c23536aabc69588a1122138f (packshot na białym), e6ba64e818dbd7591c47e3fb8cf0a873, d7cb5b6b071cfd21a4fa94c6a5d623ef, 6c649a81c62a1d93c8d003836f72e5c6, e64d531a06392a2b14293cfece008548, b554ce548d01fea9f511afa67d4ed6fa, ea975384b5f828ddacaa68e6ae7c859c, 31d538658d3295d76779956873f741ae, 87279c155c1f06bbb393d228f87c24fd, e1c6fb14203dac40879ad696bf6fdf36, 7c654510e4e4eeb53adb2a3caeadc3ea, 713b0dcae65591f3ec59a1d0eff75e6c, 4032d3a9a1cc74c0090296342599fc0a, 26e5cfb619fdcfe1fa71915c73028f9e (wszystkie .jpg; poza pierwszym to zdjęcia na zewnątrz i detale).

## 5. Program START 50% (/program-start-50-r224)

Dosłownie: „Potrzebujesz nowej maszyny, ale nie chcesz od razu angażować całego budżetu? Z Programem START 50% kupisz wybrane szlifierki, odkurzacze przemysłowe, zacieraczki, chemię i inne produkty, wpłacając tylko 50% wartości zamówienia. Pozostałe 50% zapłacisz dopiero za 60 dni.”
Jak to działa: wybierasz produkty objęte programem → przy zakupie wpłacasz 50% → otrzymujesz sprzęt i od razu pracujesz → pozostałe 50% po 60 dniach.
Dlaczego warto: tylko 50% wpłaty na start · bez leasingu i kredytu · szybka weryfikacja, wystarczy NIP firmy · minimum formalności.
Brak informacji, jak złożyć wniosek lub wybrać program przy zamówieniu.

## 6. Kontakt, dostawa, płatność (/contact)

- Dział handlowy: Tomasz Grzegorzewski +48 518 961 321, t.grzegorzewski@lavina-eu.com · Artem Burtsev +48 786 864 362, a.burtsev@lavina-eu.com
- Serwis maszyn i magazyn: Slawomir Chaczykowski +48 786 864 829, service@lavina-eu.com
- Zamówienia i obsługa klienta: Administracja +48 786 864 361, info@lavina-eu.com
- Siedziba i odbiór osobisty: Lavina Sp. z o.o., ul. Parowcowa 4B, 02-445 Warszawa, NIP 522-30-11-204, Pon.-Pt. 08:00-16:30.
- Dostawa (dosłownie, skrót): na terenie Polski i UE; kurierzy ekspresowi, standardowi i firmy transportowe; możliwy odbiór osobisty z biura w Warszawie; „system automatycznie przedstawi dostępne opcje dostawy wraz z orientacyjnym kosztem i czasem realizacji”; jeśli warunki nie odpowiadają, kontakt.
- Formy płatności wg strony: Przelewy24 · Przedpłata na konto bankowe · Płatność za pobraniem przy odbiorze · Odroczony termin płatności · Program START 50%.

### Obecny proces zamówienia (/shopcart)
Koszyk → „Przejdź do dostawy” → kraj wysyłki (lista ~120 krajów), sposób płatności (tylko: Przedpłata na konto bankowe, Przelewy24), sposób wysyłki (Przesyłka kurierska 0,00 PLN, Odbiór osobisty w magazynie 0,00 PLN, Dostawa poprzez doradcę techniczno-handlowego 0,00 PLN; przy kurierze: „Dostawa firmą kurierską DHL. W przypadku wysyłki paletowej lub niestandardowych opakowań towaru może być naliczony dodatkowy koszt transportu zgodnie z cennikiem DHL.”) → „Przejdź dalej” → „Masz już konto? Zaloguj się”, Typ dokumentu (Paragon [domyślnie] / Faktura VAT / Faktura VAT na osobę fizyczną), Dane zamawiającego (Imię, Nazwisko, Adres, Nr domu, Kod pocztowy, Miejscowość, Kraj, Telefon, E-mail).

## Niespójności i rzeczy, które zmieniają decyzje projektowe

1. **Brak czystego zdjęcia do hero na stronie głównej**: banery mają tekst w grafice. Używamy zdjęć z bloga (IMG_7460).
2. **Strona kontaktu wymienia 5 form płatności, a przy zamówieniu są 2.** Za pobraniem, odroczony termin i START 50% istnieją tylko w tekście.
3. **Dwie domeny e-mail**: info@beton555.com (stopka) i …@lavina-eu.com (kontakt). Do wyjaśnienia, w prototypie podajemy to, co jest w stopce.
4. **Logo świąteczne** (czapka Mikołaja) – w prototypie zostaje, bo tak jest teraz; do ustalenia z klientem.
5. **Parametry maszyn są niekompletne** (brak średnicy przy LP30E i L31RES7, brak zasilania przy kilku) i zapisane różnie (11 / 15 hp / 11 kW / 24 hp / 17.9 kW). Na kartach w prototypie ujednolicamy zapis, braki jako „—”.
6. **Koszty i terminy dostawy nie są znane**: tylko placeholdery.
7. **Dobór akcesoriów do maszyny nieznany**: dosprzedaż jako placeholder.
8. **Przecena TQ Grind**: najniższa cena z 30 dni = obecna cena brutto; zostawiamy linię Omnibus, bo jest przekreślona cena.
9. **Opinie, liczby klientów, terminy dostaw**: brak w materiale, nie wymyślamy.
