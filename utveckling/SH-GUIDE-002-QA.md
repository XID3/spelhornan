# SH-GUIDE-002 – Kvalitetskontroll

Granskad den 11 december 2026, Europe/Stockholm.

## Genomfört arbete

Faktaunderlag för poker, baccarat, roulette och spelautomater i två språkversioner, plus ett tvåspråkigt JSON-underlag per spel. Samtliga fyra underlag innehåller grundregler, variationsgränser, ekonomisk risk, svenska konsumentskyddsregler, Stödlinjen och Spelpaus.

Markdown-filerna har publicerbar text följd av en intern bilaga. Bilagan och JSON bevarar källkopplingar och verifieringsstatus per innehållsblock, tabellrad och ordliste- eller FAQ-post. Källtexterna är sammanfattade i egen formulering. Källregistret anger utgivare, titel, länk, användningsområde och kontrolldatum.

## Omfattning

Svenska och engelska är samma innehållsmängd i varje kategori. Tabellen räknar varje struktur en gång. Redaktionella tabeller redovisas här utan ordlistornas visningstabeller och de interna källbilagorna.

| Kategori | Avsnitt | Tabeller | Tabellrader | Ordlista | Frågor och svar | Källor | Matematiska dataposter |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Poker | 10 | 7 | 41 | 28 | 6 | 28 | 4 |
| Baccarat | 10 | 4 | 26 | 18 | 6 | 19 | 24 |
| Roulette | 10 | 4 | 27 | 20 | 6 | 17 | 7 |
| Spelautomater | 11 | 6 | 31 | 25 | 7 | 29 | 8 |
| **Totalt** | 41 | 21 | 125 | 91 | 25 | 93 | 43 |

Källregistren innehåller 69 unika käll-ID:n sammantaget. Källor som används i flera guider ingår i varje relevant kategoris källantal.

## Genomförda faktakontroller

| Kategori | Kontroll |
| --- | --- |
| Poker | Klassificerade samtliga tio kortexempel med fem unika kort per exempel. Kontrollräknade femkortsurvalet, pottodds och outs. Stämde av Hold’em, Omaha, Stud, Draw och 6+ mot variantregler, samt de två casinopokerspelen mot regulatorns egna regelblad. |
| Baccarat | Räknade om hela utfallsträdet för åtta lekar. Exakta Banker-, Player- och Tie-antal stämdes av mot den publicerade modellen. Beräknade om provision, alternativa Tie-utbetalningar, två provisionsfria avräkningsregler, par, Perfect Pair och Dragon-/Panda-insatserna. |
| Roulette | Stämde av de tio standardinsatserna mot regelkällorna. Kontrollerade täckta fack, nettokvoter och husfördel med 37 respektive 38 fack, inklusive femnummerinsatsen och två avgränsade nollmodeller. Kontrollerade jämförelsen av varians. |
| Spelautomater | Stämde av mekaniker mot studio- eller operatörsregler och kontrollerade kopplingen mellan teoretisk RTP, bruttoutbetalning och husfördel. Räknade om de två hypotetiska utfallsfördelningarnas träfffrekvens och varians samt det verifierade Megaways-exemplets maximala antal vägar. |
| Svenska konsumentskyddsregler | Stämde av spellagen, spelförordningen, spelansvar, licensregistret, måttfull marknadsföring, Spelpaus och Stödlinjen. Svaret om Bonus Buy skiljer spelmekaniken från rättslig bedömning av produkt och incitament. |
| Leveransformat | Läste in samtliga fyra JSON-filer efter export. Jämförde gemensamma fält och typer mot Blackjack-underlaget. Kontrollerade båda lokalerna, unika innehålls-ID:n, tabellbredder, källkopplingar, status och likadan sektionstruktur i de två Markdown-versionerna. |

Den gemensamma JSON-strukturen har schema_version 1.0.0 och lokalerna sv-SE och en. Beräkningsmodeller finns i den tillagda egenskapen calculation_models. Numeriska dataposter i mathematical_references behåller grundfält för värde, enhet, antaganden, beräkningsgrund, verifiering och källa. De redaktionella texterna och de strukturerade tabellerna använder gemensamt lokaliserat innehåll. Filerna har kontrollerats som fristående underlag.

## Identifierade osäkerheter

- Tidiga historieskeden för alla fyra spel innehåller osäkerheter. Det gäller bland annat ett direkt släktskap för poker, äldre ursprungsberättelser om baccarat, tillskrivningen till Pascal och datering av Liberty Bell. Tidiga dokument och väl avgränsade perioder används där det är möjligt.
- Studior och bord kan avvika i exempelvis Short Deck-rankning, baccaratprovision och sidospel, roulettehjul och nollregler samt RTP-konfiguration eller jackpottvillkor. Produktuppgifter har avgränsats till dokumenterade exempel.
- Evolutions öppna sida för Double Ball anger en högsta utbetalning. En fullständig produktspecifik tabell gick inte att bekräfta där. Den andra utbetalningstabellen i guiden avser ett separat, identifierat regelverk.
- Guideuppdraget har inget verifierat svenskt, generellt myndighetsbesked om Bonus Buy för samtliga speltitlar. En svensk operatörskälla visar hur funktionen beskrivs, och svensk lag och vägledning styr avgränsningen. Tillgängligheten hos en viss operatör eller i en viss version behöver en egen kontroll.
- En del källor har granskats via indexerat regelutdrag eller fångad källreferens. De är märkta i källregistren. Källorna för internationella regler, tekniska krav i Storbritannien och internationella speltitlar är avgränsade till sina respektive sammanhang.

## Kvarstående blockerare

Inga för den avgränsade researchleveransen. Publik presentation och integration i Spelhörnans plattform ingår i ett separat arbete.
