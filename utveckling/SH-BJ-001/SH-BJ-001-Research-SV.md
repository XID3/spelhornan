# Blackjack – research och faktagranskning

**SH-BJ-001 · Spelhörnan · Kontrollerad 11 december 2026**

Källgranskat faktaunderlag om blackjack för Spelhörnan. Utbetalningar, villkorade sannolikheter och risker är knutna till tydliga regelmodeller.

### Så läses underlaget

- Underlaget jämför standardregler med dokumenterade exempel. När ett varumärke, en studio eller en myndighet nämns avser uppgiften den länkade versionen. Ingen uppgift om faktisk tillgänglighet hos svenska operatörer ingår.
- Kortfördelningar, nettoutbetalningar och sidospelens förväntade värden har räknats om. Variant-RTP och förändringar i husets fördel som citeras från en modell återges med modellens antaganden.
- Kvoter som 3:2 och 25:1 avser nettovinst i förhållande till insats. Räkneexemplen använder abstrakta insatsenheter.

## 1. Vad är blackjack?

Ett kortspel där varje hand jämförs med dealerns hand enligt bordets regler.

Blackjack är ett kasinospel där målet är att slå dealerns hand utan att gå över 21. En lägre totalsumma än 21 kan vinna om dealern går över 21, eller om spelaren har högre totalsumma än dealern. Övriga spelare konkurrerar normalt inte om samma vinst. Reglerna för naturlig blackjack, lika resultat och särskilda varianter avgör hur handen avräknas. [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/)

### Fysiskt bord, digitalt spel och live

| Format | Så delas korten ut | Detta kan variera | Källa |
| --- | --- | --- | --- |
| Fysiskt kasinobord | En dealer hanterar fysiska kort och avräknar insatserna. | Kortantal, blandning, utbetalning och specialregler bestäms för bordet. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) |
| Digital blackjack, RNG | Programvara genererar kortutfallen från en virtuell kortmodell. | Kort kan blandas inför varje hand eller delas från en virtuell kortsko som fortsätter över flera händer. | [BlackJack](https://netent.com/games/blackjack) · [How to Play Classic Blackjack](https://www.pokerstars.com/casino/how-to-play/blackjack/classic/) · [Blackjack X](https://www.pragmaticplay.com/en/live-casino/blackjack-x/) |
| Live blackjack | Spelaren använder ett nätgränssnitt och följer ett direktsänt bord med en dealer. | Platser, tidsgränser, kortflöde och sidospel varierar. Vissa format delar samma startkort mellan många spelare. | [Live Blackjack](https://games.evolution.com/live-casino/live-blackjack/) · [Infinite Blackjack](https://games.evolution.com/live-casino/live-blackjack/infinite-blackjack/) · [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf) |

## 2. Historia och utveckling

De äldsta beläggen beskriver en familj av tjugoettspel. Den moderna kasinovarianten utvecklades senare.

Miguel de Cervantes nämner veintiuna i Rinconete y Cortadillo, publicerad i Novelas ejemplares år 1613. Det är ett tidigt belägg för ett spel kallat tjugoett. Litteraturen anger varken vem som uppfann spelet eller vilka av dagens kasinoregler som gällde. [Rinconete, y Cortadillo. Edición de 1613](https://www.cervantesvirtual.com/obra/rinconete-y-cortadillo--1/) · [Blackjack](https://parlettgames.uk/histocs/blackjack.html)

Spelhistorikern David Parlett beskriver franska vingt-et-un som etablerat under 1700-talet och behandlar äldre spel som trettioett som en möjlig föregångare. Den amerikanska benämningen blackjack var etablerad kring början av 1900-talet enligt Parlett. Berättelsen om en särskild premie för spader ess tillsammans med en svart knekt har osäkert källstöd. [Blackjack](https://parlettgames.uk/histocs/blackjack.html)

År 1956 publicerade Roger Baldwin, Wilbert Cantey, Herbert Maisel och James McDermott en matematisk analys av kasinovarianten. Edward O. Thorp publicerade 1961 en studie av hur dragna kort förändrar villkoren för senare händer. Studierna visar två skilda frågor, värdet av ett handbeslut och effekten av att kortlekens sammansättning förändras. [Baldwin, Cantey, Maisel & McDermott (1956), The Optimum Strategy in Blackjack](https://www.tandfonline.com/doi/abs/10.1080/01621459.1956.10501334) · [The Optimum Strategy in Blackjack (archive copy)](https://exhibits.lib.uci.edu/sites/exhibits/files/thorp/images/013.pdf) · [Thorp (1961), A Favorable Strategy for Twenty-One](https://pmc.ncbi.nlm.nih.gov/articles/PMC285252/)

Moderna fysiska kasinon kan erbjuda både standardspel och bord med särskilda regler. På nätet finns programvarubaserade versioner med flera spelhänder och direktsända format med egna spelmekaniker. I Sverige stängde Casino Cosmopol i Stockholm 2025 och möjligheten till statligt kasinospel avvecklades från 1 januari 2026. Licensierat restaurangkasino och kommersiellt onlinespel är andra svenska spelformer. [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [Blackjack Switch rules, 8 October 2020](https://massgaming.com/wp-content/uploads/Rules-Blackjack-Switch-10-08-2020.pdf) · [BlackJack](https://netent.com/games/blackjack) · [Live Blackjack](https://games.evolution.com/live-casino/live-blackjack/) · [Ändringar i spellagen från den 1 januari 2026](https://www.spelinspektionen.se/nyhetsarkiv/andringar-i-spellagen-fran-den-1-januari-2026/) · [Spelinspektionens årsredovisning 2025](https://www.spelinspektionen.se/globalassets/dokument/spelinspektionens-overgripande/spelinspektionens-arsredovisning-2025.pdf#page=8) · [Kasinospel](https://www.spelinspektionen.se/spelare/spelform/kasinospel/) · [Onlinekasino](https://www.spelinspektionen.se/spelare/spelform/onlinekasino)

## 3. Spelregler och utbetalningar

Detta avsnitt beskriver vanlig kasinoblackjack. Varianttabellen visar undantag.

### Kortvärden

| Kort | Värde | Källa |
| --- | --- | --- |
| 2 till 10 | Kortets valör. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Knekt, dam och kung | 10 poäng vardera. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Ess | 1 eller 11. En hand är mjuk så länge ett ess kan räknas som 11 utan att totalsumman går över 21. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |

Exempel med kortvärden. Ess och sex är mjuka 17. Med ytterligare en tia räknas esset som 1 och samma hand blir hårda 17. Flera ess kan ingå i en hand, men högst ett kan räknas som 11 utan att handen går över 21. [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/)

En runda börjar normalt med en huvudinsats och två startkort till spelaren. Dealern visar ett kort. Om dealern får sitt andra kort direkt ligger det vanligen dolt. I en typisk amerikansk peek-variant kontrolleras det vid ess eller tiovärt uppkort. Vid no-hole-card får dealern sitt andra kort först efter spelarens beslut. Kortets tidpunkt, kontrollen och vilka insatser som förloras vid dealerblackjack är tre separata regler. [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) · [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) · [Blackjack Appendix 9, eight decks, S17, no hole card](https://wizardofodds.com/games/blackjack/appendix/9/euro-8ds17r4/)

Efter spelarbesluten fullföljer dealern sin hand enligt fasta regler. I standardspel drar dealern på 16 eller lägre och stannar på hårda 17 eller högre. Vid mjuka 17 skiljer sig borden. S17 betyder att dealern stannar. H17 betyder att dealern drar. Spelaren kan bli tjock före dealern och förlorar då normalt den handen även om dealern senare går över 21. [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [Chapter 69F, Rules of the Games](https://www.nj.gov/oag/ge/docs/Regulations/CHAPTER69F.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/)

### Avräkning av huvudinsatsen

| Utfall | Vanlig regel | Källa |
| --- | --- | --- |
| Naturlig blackjack | Ess och ett tiovärt kort bland de två ursprungliga korten. Slår vanlig 21 och betalar ofta 3:2 vid vinst. Vissa bord har 6:5 eller annan tariff. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Vanlig vinst | Spelarens giltiga hand är högre än dealerns eller dealern blir tjock. Vanlig vinst betalar normalt 1:1. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Vanlig 21 | 21 på tre eller fler kort, eller normalt ess och tiovärt kort efter split. Vinner ingen blackjackpremie i standardregler. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Push | Oavgjort ger vanligtvis insatsen tillbaka, även när båda har naturlig blackjack. Variantregler kan också skapa push vid andra totalsummor. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) · [Blackjack Switch rules, 8 October 2020](https://massgaming.com/wp-content/uploads/Rules-Blackjack-Switch-10-08-2020.pdf) |
| Bust och förlust | Över 21 innebär bust. En lägre giltig hand än dealerns förlorar också normalt, och dealerblackjack slår vanlig 21. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |

Utbetalningarna här anges som nettovinst per insatsenhet. Vid 3:2 är nettovinsten 1,50 och totalen tillbaka 2,50 per enhet. Vid 6:5 är motsvarande värden 1,20 och 2,20. Vid vanlig vinst 1:1 återkommer två enheter totalt. Push innebär noll i netto och en enhet tillbaka. [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) · [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/)

## 4. Spelarens alternativ

Varje alternativ påverkar handen, det belopp som står på spel eller båda.

### Beslut, villkor och ekonomisk risk

| Alternativ | Vad händer? | Begränsning och ekonomisk risk | Källa |
| --- | --- | --- | --- |
| Ta kort · Hit | Spelaren tar ett kort. Om reglerna tillåter och handen fortfarande är aktiv kan spelaren ta fler. | Ingen ny huvudinsats. Bust förlorar hela handens insats direkt. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Stanna · Stand | Handen behåller sin aktuella totalsumma och får inga fler kort. | Ingen ny insats. Den befintliga insatsen är fortsatt beroende av dealerns hand och avräkningen. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Dubbla · Double down | Normalt läggs en lika stor tilläggsinsats och handen får exakt ett ytterligare kort. Vissa bord tillåter ett mindre tillägg. | Vanligen bara på de första två korten, ibland endast vissa totalsummor. Med fullt tillägg är hela handens dubbla belopp i risk. Dubbling efter split styrs särskilt. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) · [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) |
| Dela · Split | Två kort av samma valör eller poängvärde enligt spelregeln blir två händer. En lika stor insats krävs normalt för den andra handen. | Båda händerna kan förlora. Regler kan begränsa återsplit, likvärdiga tiokort av olika valör, ett ytterligare kort för delade ess och dubbling efter split. Delade händer avräknas var för sig. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) · [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) |
| Ge upp handen · Surrender | Spelaren avslutar normalt en tvåkortshand och förlorar halva insatsen. Early surrender sker före kontroll eller utan att valet upphävs av dealerblackjack enligt regelbladet. Late surrender gäller först när dealerblackjack har uteslutits. | Tillgång, ordning och berörda uppkort varierar. Ingen del av den förlorade halvan återfås genom handens senare utfall. | [Chapter 69F, Rules of the Games](https://www.nj.gov/oag/ge/docs/Regulations/CHAPTER69F.pdf) · [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Försäkring · Insurance | En separat insats på att dealern har blackjack när uppkortet är ess. Den får ofta vara högst halva huvudinsatsen och betalar normalt 2:1 netto vid vinst. | Hela försäkringsinsatsen förloras annars, oavsett hur huvudspelet slutar. Den skyddar bara mot ett av de möjliga förlustutfallen. I 3:2-spel kan even money erbjudas vid spelarblackjack och dealeress. Det motsvarar full försäkring under vanlig avräkning. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |

## 5. Strategier och spelmatematik

Sannolikheter och förväntat värde beskriver vad som händer i en modell över många händer.

### Vad Basic Strategy mäter

Basic Strategy, eller grundstrategi, jämför förväntat netto för varje tillåtet val givet spelarens hand, dealerns uppkort och bordets regler. Ett förväntat netto är summan av varje utfalls sannolikhet multiplicerad med dess nettoutbetalning. En tabell som bygger på handens totalsumma skiljer vanligen mellan hårda händer, mjuka händer och par. Ett sammansättningsberoende sätt kan dessutom skilja mellan händer med samma summa men olika kort. När bordets regler ändras kan både valens rangordning och den beräknade återbetalningen ändras. [Baldwin, Cantey, Maisel & McDermott (1956), The Optimum Strategy in Blackjack](https://www.tandfonline.com/doi/abs/10.1080/01621459.1956.10501334) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) · [Blackjack House Edge Calculator](https://wizardofodds.com/games/blackjack/calculator/)

### Husets fördel och RTP

Husets fördel är spelarens förväntade nettoförlust uttryckt som andel av den insatsbas modellen använder. Vid vanlig huvudspelsmatematik anges den ofta per ursprunglig insats, med resultatet av dubbling och split inräknat. Vissa mätetal använder i stället all omsättning som nämnare. RTP är teoretisk återbetalning inklusive återfådda insatser. RTP och husets fördel summerar till 100 % om båda använder samma insatsbas och samma spelmodell. RTP anger varken vinstsannolikheten eller andelen vinnande spelare. [Baldwin, Cantey, Maisel & McDermott (1956), The Optimum Strategy in Blackjack](https://www.tandfonline.com/doi/abs/10.1080/01621459.1956.10501334) · [Blackjack House Edge Calculator](https://wizardofodds.com/games/blackjack/calculator/) · [Live return to player performance monitoring of games of chance](https://www.gamblingcommission.gov.uk/licensees-and-businesses/guide/live-return-to-player-performance-monitoring-of-games-of-chance)

Spelets ordning ger dealern en grundläggande fördel. Spelaren kan förlora genom att gå över 21 innan dealern spelar ut sin hand. Utbetalningen för naturlig blackjack, valmöjligheterna efter split och reglerna för dealerblackjack förändrar nettot. Kortantal och blandning påverkar sannolikheterna och hur mycket av den tidigare given som är relevant. En gynnsam enskild regel säger därför lite om ett bord utan de övriga reglerna. [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) · [Blackjack House Edge Calculator](https://wizardofodds.com/games/blackjack/calculator/)

### Hur enskilda regler påverkar husets fördel

| Ändring från referensen | Effekt på husets fördel | Varför | Källa |
| --- | --- | --- | --- |
| 3:2 blir 6:5 för naturlig blackjack | +1,39 procentenheter | Varje vinnande naturlig blackjack betalar 0,30 enheter mindre. | [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) |
| S17 blir H17 | +0,22 procentenheter | Dealern drar från mjuka 17 och fördelningen av slutresultat ändras. | [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) |
| Dubbling efter split tas bort | +0,14 procentenheter | En valmöjlighet för den nya handen försvinner. | [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) |
| Åtta kortlekar blir fyra | −0,06 procentenheter | Ändrar sannolikheterna under just denna regelmodell. | [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) |

Jämförelsen ovan använder Wizard of Odds referens med åtta kortlekar, S17, dubbling på valfria första två kort och efter split, samt upp till fyra händer efter split. Källan justerar grundstrategin när en regel ändras och redovisar effekten på spelarens återbetalning. Tabellen här visar motsatt tecken, effekten på huset. Värdena är ungefärliga, gäller en regel i taget och ska inte summeras till ett erbjudet bords exakta husfördel. [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) · [Blackjack House Edge Calculator](https://wizardofodds.com/games/blackjack/calculator/)

### Räkneexempel med blackjack och försäkring

En naturlig blackjack kan beräknas för två slumpmässiga kort från en ny sko med D kortlekar. Det finns 4D ess och 16D tiovärda kort. Båda kortordningarna ger sannolikheten 2 × (4D) × (16D) / [(52D) × (52D − 1)]. Det ger 4,83 % med en kortlek och 4,75 % med åtta, avrundat. Sannolikheten säger inget om huruvida dealern också har blackjack. [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/)

Med åtta kortlekar och ett synligt dealeress, när inga andra kort är kända, är sannolikheten att nästa okända dealerkort är tiovärt 128/415, cirka 30,84 %. Vid 2:1 är försäkringens nollpunkt 1/3, cirka 33,33 %. Nettoförväntan per försäkrad enhet är 2p − (1 − p) = 3p − 1. I det exemplet blir husets fördel för enbart försäkringsinsatsen 7,47 %. Synliga spelarkort eller delvis uttömd sko ändrar det villkorade resultatet. [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) · [Grinstead & Snell, Introduction to Probability](https://math.dartmouth.edu/~prob/prob/OLD/prob.pdf)

### Vanliga insatssystem och deras begränsningar

| System | Princip | Matematisk begränsning | Källa |
| --- | --- | --- | --- |
| Martingale | Beloppet ökar kraftigt efter förlust, klassiskt genom dubbling. | Insatsbehovet växer exponentiellt under en förlustföljd. Begränsat saldo och bordstak kan avbryta följden när förlusten är stor. | [Grinstead & Snell, Introduction to Probability](https://math.dartmouth.edu/~prob/prob/OLD/prob.pdf) · [The martingale index: A measure of self-deception in betting and finance](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/E7681FC6795B454F83EA76EEA4F53D73/S1930297525000129a.pdf/the-martingale-index-a-measure-of-self-deception-in-betting-and-finance.pdf) |
| Paroli eller omvänd martingale | Insatsen ökar efter vinst. | Förskjuter risk mot vinstrader. En hög senare insats kan förbruka tidigare vinster. Förväntad avkastning per satsad enhet ändras inte vid oförändrade odds. | [Grinstead & Snell, Introduction to Probability](https://math.dartmouth.edu/~prob/prob/OLD/prob.pdf) · [Analysis of Progressive Casino Game Betting Systems](https://www.atcm.mathandtech.org/EP2023/invited/22022.pdf) |
| Fibonacci och d’Alembert | Insatsen följer en talföljd eller höjs och sänks i fasta steg efter utfall. | Förlustföljder kan fortfarande koncentrera förlusterna. Utfallen gör inte ett högre belopp mer gynnsamt i en modell med oförändrat villkorat förväntat värde. | [Grinstead & Snell, Introduction to Probability](https://math.dartmouth.edu/~prob/prob/OLD/prob.pdf) · [The martingale index: A measure of self-deception in betting and finance](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/E7681FC6795B454F83EA76EEA4F53D73/S1930297525000129a.pdf/the-martingale-index-a-measure-of-self-deception-in-betting-and-finance.pdf) · [Analysis of Progressive Casino Game Betting Systems](https://www.atcm.mathandtech.org/EP2023/invited/22022.pdf) |
| Flat betting | Samma ursprungliga belopp varje hand. | Gör huvudinsatsen jämn. Varians och möjliga tillägg vid split och dubbling kvarstår. | [Grinstead & Snell, Introduction to Probability](https://math.dartmouth.edu/~prob/prob/OLD/prob.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |

När varje satsad enhet under jämförbara villkor har samma negativa förväntade netto finns inget sätt att vända tecknet genom att bara växla insatsstorlek efter tidigare vinster eller förluster. För en ändlig serie är den förväntade förlusten då husets fördel multiplicerad med den förväntade totala insatsbasen. Ett insatssystem kan ge många små plusutfall och några stora minusutfall. Det antagandet om konstant villkorat värde ska hållas isär från kortborttagning i en ändlig, oblandad sko. Blackjack har dessutom push, blackjackpremier och flerhandsspel, vilket gör rena modeller för lika stora vinster och förluster till förenklingar. [Grinstead & Snell, Introduction to Probability](https://math.dartmouth.edu/~prob/prob/OLD/prob.pdf) · [Thorp (1961), A Favorable Strategy for Twenty-One](https://pmc.ncbi.nlm.nih.gov/articles/PMC285252/) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) · [The martingale index: A measure of self-deception in betting and finance](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/E7681FC6795B454F83EA76EEA4F53D73/S1930297525000129a.pdf/the-martingale-index-a-measure-of-self-deception-in-betting-and-finance.pdf)

### Korträkning på övergripande nivå

Korträkning bygger på att kort som har delats från en ändlig sko utan återläggning förändrar vilka kort som är kvar. En sammanfattning av sammansättningen kan därför förändra uppskattade sannolikheter och förväntat värde i en modell. Informationsvärdet krymper när få kort exponeras före blandning och återställs mellan händer om hela den virtuella skon då blandas om. Vid kontinuerlig blandning återförs kort ofta och sambandet med tidigare händer försvagas. En direktsändning eller etiketten RNG räcker inte för att avgöra hur skon hanteras. Bordets regler, blandningsmodell, ofullständig information och varians begränsar slutsatserna. [Thorp (1961), A Favorable Strategy for Twenty-One](https://pmc.ncbi.nlm.nih.gov/articles/PMC285252/) · [How to Play Classic Blackjack](https://www.pokerstars.com/casino/how-to-play/blackjack/classic/) · [Blackjack X](https://www.pragmaticplay.com/en/live-casino/blackjack-x/) · [Blackjack House Edge Calculator](https://wizardofodds.com/games/blackjack/calculator/)

Ingen strategi garanterar vinst. Även ett beslut med högre förväntat värde kan ge förlust i den aktuella handen. Vid teoretisk RTP på 99 % skulle nettoförlusten i genomsnitt vara en enhet per 100 enheter av den angivna insatsbasen. En verklig serie med samma insatsbas kan ge vinst eller en betydligt större förlust. Långtidsgenomsnitt handlar om många utfall över jämförbara villkor, medan en enskild spelomgång eller session har egen variation. [Grinstead & Snell, Introduction to Probability](https://math.dartmouth.edu/~prob/prob/OLD/prob.pdf) · [Live return to player performance monitoring of games of chance](https://www.gamblingcommission.gov.uk/licensees-and-businesses/guide/live-return-to-player-performance-monitoring-of-games-of-chance) · [Blackjack House Edge Calculator](https://wizardofodds.com/games/blackjack/calculator/)

## 6. Blackjackvarianter

Varje rad beskriver ett dokumenterat exempel eller en tydligt avgränsad regelfamilj.

### Regler, utbetalning och specifik risk

| Variant | Dokumenterade regler | Utbetalning och risk | Källa |
| --- | --- | --- | --- |
| Classic Blackjack | PokerStars exempel använder åtta kortlekar, omblandning inför varje hand, H17 och inget dolt dealerkort i startgiven. Dubbling efter vanlig split tillåts. Surrender saknas i det exemplet. | Naturlig blackjack 3:2. Vid dealerblackjack förloras obligatorisk första insats och obustade tillägg återgår enligt spelets regler. Namnet Classic anger ingen gemensam standard. | [How to Play Classic Blackjack](https://www.pokerstars.com/casino/how-to-play/blackjack/classic/) |
| European Blackjack | No-hole-card är en vanlig regelmodell. Dealern får andra kortet efter spelarens beslut. I den citerade ENHC-modellen används åtta kortlekar, S17 och split upp till fyra händer utom ess. | 3:2 är vanlig konvention, med kontroll av faktisk tariff. I modellen med full förlust kan dealerblackjack ta både grund- och tilläggsinsatser vid split/dubbling. Andra no-hole-card-regler kan återbetala tilläggen. | [Blackjack Appendix 9, eight decks, S17, no hole card](https://wizardofodds.com/games/blackjack/appendix/9/euro-8ds17r4/) · [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| American Blackjack | Vanligt upplägg med ett dolt dealerkort från start och tidig kontroll på ess eller tiovärt uppkort. Kortantal och S17/H17 beror på bord. | Naturlig blackjack kan betala 3:2 eller exempelvis 6:5. En tidig kontroll avslutar vanligen omgången vid dealerblackjack innan extra split- och dubbelinsatser läggs. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) · [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) |
| Atlantic City Blackjack | Det dokumenterade onlineexemplet använder åtta kortlekar, S17, kontroll av blackjack, dubbling på de två första korten och efter split, högst tre händer samt late surrender. | Naturlig blackjack 3:2 i exemplet. Det faktiska bordets åtkomst till surrender och split avgör insatsrisk och möjliga beslut. New Jerseys regler innehåller flera blackjackformat. | [Chapter 69F, Rules of the Games](https://www.nj.gov/oag/ge/docs/Regulations/CHAPTER69F.pdf) · [Atlantic City Blackjack](https://www.blackjackinfo.com/blackjack_variation/blackjack-atlantic-city/) |
| Vegas Strip Blackjack | Det dokumenterade demobordet använder fyra kortlekar, S17, tidig kontroll och dubbling efter split. Det saknar surrender. Bally Bets version med fyra kortlekar beskriver surrender och anger annan hantering av dealerblackjack efter dubbla eller delade händer. | Båda publicerar 3:2 för en vinnande naturlig blackjack. Bally Bet anger att hela insatsen inklusive eventuella tillägg förloras om dealern därefter får blackjack. Regeln är specifik för det exemplet. | [Vegas Strip Blackjack rules](https://www.onlineblackjack.com/vegas-strip-blackjack/) · [Vegas Strip Blackjack](https://www.ballycasino.com/table-games/vegas-strip-blackjack) |
| Single Deck Blackjack | En standardkortlek med 52 kort. Det finns dokumenterade H17- och S17-modeller med olika möjligheter till dubbling och split. | Kontrollera 3:2, 6:5 eller annan tariff separat. Ett mindre kortantal ger ingen bestämd husfördel. Perfect Pairs med två identiska kort kan inte inträffa i en enda standardkortlek. | [Blackjack Appendix 9, one deck and dealer hits on soft 17](https://wizardofodds.com/games/blackjack/appendix/9/1dh17r4/) · [Blackjack Appendix 9, one deck and dealer stands on soft 17](https://wizardofodds.com/games/blackjack/appendix/9/1ds17r4/) · [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) |
| Blackjack Switch | Två lika stora huvudinsatser krävs. Spelaren kan byta andra kortet mellan de två händerna. I Massachusetts godkända exempel ger dealer 22 normalt push mot kvarvarande händer, med undantag för spelarens naturliga blackjack utan byte. I det separata Las Vegas-exemplet räknas en blackjack som skapats genom bytet som vanlig 21. | Vinnande blackjack betalar 1:1 i det godkända exemplet. Båda huvudinsatserna är i risk. Ett separat Las Vegas-räkneexempel med sex lekar, H17 och optimala val anger 0,58 % husfördel. Värdet gäller den modellen. | [Blackjack Switch rules, 8 October 2020](https://massgaming.com/wp-content/uploads/Rules-Blackjack-Switch-10-08-2020.pdf) · [Blackjack Switch](https://wizardofodds.com/games/blackjack/switch/) |
| Infinite Blackjack | Evolution beskriver åtta kortlekar, S17 och samma två startkort för ett obegränsat antal virtuella platser. Därefter kan spelarnas händer skilja sig. Sex kort med högst 21 är Six Card Charlie. Det citerade regelbladet ger även fortsatt chans till Charlie vid dealerblackjack när spelarens startvärde är under 18. | Naturlig blackjack 3:2, vanlig vinst och Charlie 1:1. Evolutions faktablad anger 99,47 % optimal teoretisk RTP för huvudinsatsen på skons första hand. Det motsvarar 0,53 % på samma bas. Sidospelen har egna utbetalningar och risk. | [Infinite Blackjack](https://games.evolution.com/live-casino/live-blackjack/infinite-blackjack/) · [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf) · [Infinite Blackjack](https://thescorebethelp.zendesk.com/hc/en-us/articles/13873580294285-Infinite-Blackjack) |
| Live Blackjack | Samlingsnamn för direktsända bord. Individuella fysiska platser, delad starthand, digital tilldelning i vissa varianter och olika beslutstider förekommer. | Exempelvis 3:2 i den beskrivna Evolution-versionen. Någon gemensam live-RTP finns inte. Ett sidospel, flera händer eller en särskild regel kan ändra vilken risk som faktiskt tas. | [Live Blackjack](https://games.evolution.com/live-casino/live-blackjack/) · [Infinite Blackjack](https://games.evolution.com/live-casino/live-blackjack/infinite-blackjack/) · [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf) |

För en korrekt jämförelse behövs bordets värden för kortantal, blandning, S17/H17, naturlig blackjack, dealercheck, hantering av extra insatser, split, dubbling, surrender och sidospel. Samma namn kan beskriva olika regelpaket. De återgivna utländska reglerna gäller sina egna exempel och beskriver ingen svensk standard för spelets utformning. [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [Chapter 69F, Rules of the Games](https://www.nj.gov/oag/ge/docs/Regulations/CHAPTER69F.pdf) · [Blackjack House Edge Calculator](https://wizardofodds.com/games/blackjack/calculator/) · [How to Play Classic Blackjack](https://www.pokerstars.com/casino/how-to-play/blackjack/classic/) · [Vegas Strip Blackjack rules](https://www.onlineblackjack.com/vegas-strip-blackjack/) · [Vegas Strip Blackjack](https://www.ballycasino.com/table-games/vegas-strip-blackjack) · [Live Blackjack](https://games.evolution.com/live-casino/live-blackjack/)

## 7. Sidospel

Sidospel är separata insatser med egna utfallsregler och egen matematisk fördel för huset.

Perfect Pairs bedömer spelarens två ursprungliga kort. De måste ha samma valör för att ge vinst. Ett perfekt par matchar även kortfärg, exempelvis två hjärtertior. Ett enfärgat par har två olika kortfärger i samma röda eller svarta färggrupp. Ett blandat par har en röd och en svart kortfärg. Vinst eller förlust i huvudspelet påverkar inte avräkningen av paret. [Perfect Pairs](https://wizardofodds.com/games/blackjack/side-bets/perfect-pairs/) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf)

### Perfect Pairs, exempel med åtta kortlekar

| Utfall | Nettoutbetalning | Sannolikhet | Källa |
| --- | --- | --- | --- |
| Perfekt par | 25:1 | 7/415 ≈ 1,69 % | [Perfect Pairs](https://wizardofodds.com/games/blackjack/side-bets/perfect-pairs/) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf) |
| Par i samma färggrupp | 12:1 | 8/415 ≈ 1,93 % | [Perfect Pairs](https://wizardofodds.com/games/blackjack/side-bets/perfect-pairs/) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf) |
| Par med blandad färg | 6:1 | 16/415 ≈ 3,86 % | [Perfect Pairs](https://wizardofodds.com/games/blackjack/side-bets/perfect-pairs/) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf) |
| Inget par | Förlust | 384/415 ≈ 92,53 % | [Perfect Pairs](https://wizardofodds.com/games/blackjack/side-bets/perfect-pairs/) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf) |

Efter första kortet finns 415 okända kort i en ny sko med åtta lekar. Nettot blir (25 × 7 + 12 × 8 + 6 × 16 − 384)/415 = −17/415. Husets fördel är cirka 4,10 % och RTP cirka 95,90 %. Det är beräknat för just 25–12–6. Evolutions Any Pair i det citerade Infinite-bladet har i stället två rader, 25:1 för exakt match och 8:1 för övriga par. Ett snarlikt namn kan därför dölja en annan uppdelning av utfallen. [Perfect Pairs](https://wizardofodds.com/games/blackjack/side-bets/perfect-pairs/) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf) · [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf)

21+3 bedömer spelarens två startkort tillsammans med dealerns synliga kort som en trekortshand av pokerkaraktär. Vid den här avräkningen kan ess ingå i A–2–3 eller D–K–A, utan att sekvensen går runt från kung till två. Det högsta tillämpliga utfallet avgör. En färgad triss betyder tre identiska kort från flera kortlekar. Huvudspelets handtotal och senare kort ändrar inte trekortshandens avräkning. [21+3 Blackjack Side Bet](https://wizardofodds.com/games/blackjack/side-bets/21plus3/) · [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf)

### 21+3, två verifierade utbetalningstabeller

| Vinnande utfall | Evolution Infinite | Ezugi Video Blackjack | Kombinationer med åtta kortlekar | Källa |
| --- | --- | --- | --- | --- |
| Färgad triss | 100:1 | 100:1 | 2 912 | [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf) · [21+3 Blackjack Side Bet](https://wizardofodds.com/games/blackjack/side-bets/21plus3/) |
| Färgstege | 40:1 | 40:1 | 24 576 | [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf) · [21+3 Blackjack Side Bet](https://wizardofodds.com/games/blackjack/side-bets/21plus3/) |
| Övrig triss | 30:1 | 25:1 | 61 568 | [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf) · [21+3 Blackjack Side Bet](https://wizardofodds.com/games/blackjack/side-bets/21plus3/) |
| Stege utan färg | 10:1 | 10:1 | 368 640 | [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf) · [21+3 Blackjack Side Bet](https://wizardofodds.com/games/blackjack/side-bets/21plus3/) |
| Färg utan stege | 5:1 | 5:1 | 700 928 | [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf) · [21+3 Blackjack Side Bet](https://wizardofodds.com/games/blackjack/side-bets/21plus3/) |
| Övriga utfall | Förlust | Förlust | 10 753 536 | [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf) · [21+3 Blackjack Side Bet](https://wizardofodds.com/games/blackjack/side-bets/21plus3/) |

Oberoende kontroll räknar alla 11 912 160 oordnade tregrupper av fysiska kort i åtta kortlekar, C(416, 3). Varje grupp tilldelas en enda kategori och alla bortfall räknas som minus en insatsenhet. Husets fördel blir 3,70 % för 100–40–30–10–5 och 6,29 % för 100–40–25–10–5. Motsvarande RTP är 96,30 % respektive 93,71 %. Samma kortantal och vinstkombinationer kan alltså ge olika kostnad beroende på hur triss betalas. [21+3 Blackjack Side Bet](https://wizardofodds.com/games/blackjack/side-bets/21plus3/) · [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf)

Källanmärkning. Wizard of Odds redovisar 3,70 % i kombinationstabellen för åtta kortlekar för 100–40–30–10–5. Brödtexten under tabellen anger samma siffra för sex kortlekar. Vår separata enumerering ger 4,62 % för sex och 3,70 % för åtta. Värdet för åtta kortlekar stöds också av källans utfallstabell. Värdet för sex kortlekar här är en egen beräkning under samma antaganden. [21+3 Blackjack Side Bet](https://wizardofodds.com/games/blackjack/side-bets/21plus3/)

## 8. Ordlista

Svenska termer med engelska motsvarigheter. Flera engelska termer används även i svenska spelgränssnitt.

| Svenska | Engelska | Betydelse | Källa |
| --- | --- | --- | --- |
| Ess | Ace | Kort som räknas som 1 eller 11. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) |
| Naturlig blackjack | Natural blackjack | Ess och tiovärt kort i de två ursprungliga korten. Kan ha högre utbetalning än vanlig 21. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Vanlig 21 | Ordinary 21 | Totalsumma 21 utan naturlig blackjack, exempelvis 7–7–7. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Dealer eller givare | Dealer | Den som delar korten och spelar husets hand efter fastställda regler. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) |
| Spel mot huset | House-banked game | Huset står som motpart till huvudinsatsen. En annan spelare vid bordet är normalt ingen motpart. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [Baldwin, Cantey, Maisel & McDermott (1956), The Optimum Strategy in Blackjack](https://www.tandfonline.com/doi/abs/10.1080/01621459.1956.10501334) |
| Uppkort eller öppet kort | Upcard | Dealerns synliga startkort. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Dolt dealerkort | Hole card | Dealerns andra kort, om det delas med baksidan upp i startgiven. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Blackjackkontroll | Peek | Tidig kontroll av det dolda dealerkortet när uppkortet kan bilda en blackjack med det. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Giv utan dolt startkort | No-hole-card / ENHC | Dealerns andra kort delas senare. ENHC används om europeiskt upplägg, ofta med full tilläggsförlust i matematiska modeller. | [Blackjack Appendix 9, eight decks, S17, no hole card](https://wizardofodds.com/games/blackjack/appendix/9/euro-8ds17r4/) · [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) |
| Endast ursprunglig insats | Original Bets Only / OBO | Uttryck för regler där senare dealerblackjack i huvudsak tas ut mot ursprungsinsatsen. Särregler kan gälla redan förlorade splitthänder. | [Blackjack House Edge Calculator](https://wizardofodds.com/games/blackjack/calculator/) · [How to Play Classic Blackjack](https://www.pokerstars.com/casino/how-to-play/blackjack/classic/) · [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) |
| Hård hand | Hard hand | Hand som saknar ett ess räknat som 11. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Mjuk hand | Soft hand | Hand där ett ess för tillfället räknas som 11. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Stanna på mjuka 17 | Stand on soft 17 / S17 | Dealern tar inget kort på mjuka 17. | [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) |
| Dra på mjuka 17 | Hit soft 17 / H17 | Dealern måste ta kort på mjuka 17. | [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) |
| Bli tjock eller gå över 21 | Bust | Handen passerar 21 och förlorar normalt. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Oavgjort eller återbetald insats | Push | Spelets avräkning returnerar insatsen utan nettovinst. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Ta kort | Hit | Begära ytterligare ett kort. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) |
| Stanna | Stand | Avsluta besluten för handen med nuvarande kort. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) |
| Dubbla | Double down | Lägga en tilläggsinsats och få ett sista kort enligt bordets regler. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) |
| Dubbla med lägre tillägg | Double for less | Tillåten dubbling med ett tillägg mindre än ursprungsinsatsen. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [Blackjack Switch rules, 8 October 2020](https://massgaming.com/wp-content/uploads/Rules-Blackjack-Switch-10-08-2020.pdf) |
| Dela ett par | Split | Göra två händer av startkorten med ytterligare insats enligt vanliga regler. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) |
| Dela igen | Resplit | Dela en hand som redan uppstått genom split när den bildar ett nytt tillåtet par. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) |
| Dubbling efter split | Double after split / DAS | Dubbling är tillåten på en delad hand enligt regelbladets villkor. | [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) |
| Delade ess | Split aces | Händer efter att två ess delats. Ofta får varje hand bara ett kort till. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Ge upp handen | Surrender | Avsluta handen och normalt förlora halva insatsen där det tillåts. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [Chapter 69F, Rules of the Games](https://www.nj.gov/oag/ge/docs/Regulations/CHAPTER69F.pdf) |
| Tidig surrender | Early surrender | Surrender som gäller innan eller oberoende av dealerblackjack enligt regelbladet. | [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) · [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) |
| Sen surrender | Late surrender | Surrender som gäller först sedan dealerblackjack uteslutits. | [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) · [Chapter 69F, Rules of the Games](https://www.nj.gov/oag/ge/docs/Regulations/CHAPTER69F.pdf) |
| Försäkring | Insurance | Separat insats på dealerblackjack när dealern visar ess. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Jämna pengar | Even money | Utbetalning 1:1 som vissa bord erbjuder vid spelarblackjack mot dealeress. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Huvudinsats | Main wager | Insatsen på själva blackjackhanden. Kan följas av separat extra insats. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) |
| Sidospel eller sidoinsats | Side bet | Ett separat insatsutfall, exempelvis Perfect Pairs eller 21+3. | [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf) |
| Perfekta par | Perfect Pairs | Sidospel som bedömer valören och färgen på spelarens två startkort. | [Perfect Pairs](https://wizardofodds.com/games/blackjack/side-bets/perfect-pairs/) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf) |
| 21+3 | 21+3 | Sidospel som bedömer de två startkorten och dealerns uppkort som en trekortskombination. | [21+3 Blackjack Side Bet](https://wizardofodds.com/games/blackjack/side-bets/21plus3/) · [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf) |
| Sexkorts-Charlie | Six Card Charlie | Specialregel där en hand med sex kort och högst 21 vinner enligt spelets villkor. | [Infinite Blackjack](https://games.evolution.com/live-casino/live-blackjack/infinite-blackjack/) · [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf) |
| Oavgjort vid dealer 22 | Dealer pushes on 22 | Variantregel där kvarvarande händer kan få insatsen tillbaka vid dealer 22, med bordsbundna undantag. | [Blackjack Switch rules, 8 October 2020](https://massgaming.com/wp-content/uploads/Rules-Blackjack-Switch-10-08-2020.pdf) |
| Kortsko | Shoe | Behållare eller virtuell samling som korten delas ur. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [Blackjack X](https://www.pragmaticplay.com/en/live-casino/blackjack-x/) |
| Stoppkort | Cut card | Markerar gränsen för när spel från den aktuella skon avslutas inför omblandning enligt proceduren. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [Blackjack House Edge Calculator](https://wizardofodds.com/games/blackjack/calculator/) |
| Utdelad andel av skon | Deck penetration | Andel av kortskon som delas innan den blandas om. | [Blackjack House Edge Calculator](https://wizardofodds.com/games/blackjack/calculator/) · [Thorp (1961), A Favorable Strategy for Twenty-One](https://pmc.ncbi.nlm.nih.gov/articles/PMC285252/) |
| Kontinuerlig kortblandare | Continuous shuffling machine / CSM | Blandare som tar tillbaka utdelade kort löpande enligt bordets procedur. | [Blackjack House Edge Calculator](https://wizardofodds.com/games/blackjack/calculator/) · [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) |
| Slumptalsgenerator | Random number generator / RNG | Programfunktion som används för att generera slumpmässiga resultat i digitala spel. | [RTS 6 – Result determination for play-for-free games](https://www.gamblingcommission.gov.uk/standards/remote-gambling-and-software-technical-standards/rts-6-result-determination-for-play-for-free-games) · [Blackjack X](https://www.pragmaticplay.com/en/live-casino/blackjack-x/) |
| Valör | Rank | Kortets beteckning, exempelvis knekt eller tia. De kan ha samma poängvärde trots olika valör. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Kortfärg | Suit | Hjärter, ruter, klöver eller spader. Två olika kortfärger kan båda vara röda eller svarta. | [Perfect Pairs](https://wizardofodds.com/games/blackjack/side-bets/perfect-pairs/) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf) |
| Poängvärde | Card value | Kortets bidrag till handens totalsumma. Kung och tia har båda poängvärdet 10. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) |
| Utbetalningstabell | Pay table | Visar vilka utfall som betalas och med vilken tariff. | [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf) |
| Spelkassa | Bankroll | Det belopp som avsatts eller används för spel. | [Grinstead & Snell, Introduction to Probability](https://math.dartmouth.edu/~prob/prob/OLD/prob.pdf) |
| Bordsgränser | Table limits | Lägsta och högsta tillåtna insats för ett bord eller insatsslag. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) |
| Förväntat värde | Expected value / EV | Sannolikhetsvägt genomsnitt av möjliga nettoutfall. | [Grinstead & Snell, Introduction to Probability](https://math.dartmouth.edu/~prob/prob/OLD/prob.pdf) · [Baldwin, Cantey, Maisel & McDermott (1956), The Optimum Strategy in Blackjack](https://www.tandfonline.com/doi/abs/10.1080/01621459.1956.10501334) |
| Husets fördel | House edge | Modellens förväntade spelarförlust som andel av den definierade insatsbasen. | [Blackjack House Edge Calculator](https://wizardofodds.com/games/blackjack/calculator/) · [Live return to player performance monitoring of games of chance](https://www.gamblingcommission.gov.uk/licensees-and-businesses/guide/live-return-to-player-performance-monitoring-of-games-of-chance) |
| Teoretisk återbetalning | Return to player / RTP | Förväntad andel av modellens insatsbas som återbetalas till spelaren, inklusive återförd insats. | [Live return to player performance monitoring of games of chance](https://www.gamblingcommission.gov.uk/licensees-and-businesses/guide/live-return-to-player-performance-monitoring-of-games-of-chance) · [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf) |
| Varians | Variance | Statistiskt mått på hur mycket nettoutfallen sprids kring sitt förväntade värde. | [Grinstead & Snell, Introduction to Probability](https://math.dartmouth.edu/~prob/prob/OLD/prob.pdf) · [Live return to player performance monitoring of games of chance](https://www.gamblingcommission.gov.uk/licensees-and-businesses/guide/live-return-to-player-performance-monitoring-of-games-of-chance) |
| Grundstrategi | Basic strategy | Matematisk beslutsmodell för den information och de regler som modellen använder. | [Baldwin, Cantey, Maisel & McDermott (1956), The Optimum Strategy in Blackjack](https://www.tandfonline.com/doi/abs/10.1080/01621459.1956.10501334) · [Blackjack House Edge Calculator](https://wizardofodds.com/games/blackjack/calculator/) |
| Korträkning | Card counting | Uppskattning av hur tidigare dragna kort har ändrat sammansättningen i en pågående sko. | [Thorp (1961), A Favorable Strategy for Twenty-One](https://pmc.ncbi.nlm.nih.gov/articles/PMC285252/) |

## 9. Vanliga frågor och missuppfattningar

Korta svar som kan användas som fristående innehåll på guidesidan.

### Måste jag få exakt 21 för att vinna?

Nej. I standardreglerna kan en hand under 21 slå dealerns lägre total eller vinna om dealern går över 21. [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/)

### Är alla händer med 21 blackjack?

Nej. Normalt krävs ess och tiovärt kort i den ursprungliga tvåkortshanden. En delning följd av ess plus tiovärt kort ger normalt vanlig 21. [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/)

### Vad händer om både spelaren och dealern blir tjocka?

Spelarens hand avgörs normalt som förlust så snart den går över 21. Dealerns senare resultat öppnar inte den avgjorda handen igen. [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/)

### Måste dealern alltid stanna på 17?

Vid vanlig blackjack stannar dealern på hårda 17. På mjuka 17 avgör bordets S17- eller H17-regel om dealern stannar eller drar. [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/)

### Är insurance ett skydd mot varje förlust?

Försäkringen gäller bara dealerblackjack. Om dealern saknar blackjack går försäkringsinsatsen förlorad. Huvudinsatsen kan samtidigt vinna, förlora eller bli push. [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/)

### Betyder 99 % RTP att nästan alla händer vinns?

Nej. RTP är återbetalat belopp i förhållande till modellens insatsbas över många utfall. Vinstfrekvens räknar hur ofta ett utfall är vinst, oavsett belopp. [Live return to player performance monitoring of games of chance](https://www.gamblingcommission.gov.uk/licensees-and-businesses/guide/live-return-to-player-performance-monitoring-of-games-of-chance) · [Blackjack House Edge Calculator](https://wizardofodds.com/games/blackjack/calculator/)

### Gör en förlustsvit att vinst blir mer sannolik?

En förlustsvit i sig gör ingen vinst skyldig. I en ändlig sko kan observerade kort ändra sannolikheterna genom att vissa kort har försvunnit. Vinst- och förlustetiketter ger ingen sådan garanti. [Grinstead & Snell, Introduction to Probability](https://math.dartmouth.edu/~prob/prob/OLD/prob.pdf) · [Thorp (1961), A Favorable Strategy for Twenty-One](https://pmc.ncbi.nlm.nih.gov/articles/PMC285252/)

### Kan en annan spelare förstöra mitt resultat genom att ta ett kort?

I en delad sko kan beslut ändra vilket kort som går till vilken hand. För en given kan det slå åt båda håll. Det visar ingen tillförlitlig försämring för en viss spelare, och reglerna för korttilldelning kan skilja sig i delade liveformat. [Thorp (1961), A Favorable Strategy for Twenty-One](https://pmc.ncbi.nlm.nih.gov/articles/PMC285252/) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) · [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf)

### Är en enda kortlek alltid bättre för spelaren?

Husets fördel beror på hela regelpaketet. En ändrad blackjackutbetalning, H17 eller snävare dubblingsregler kan väga tyngre än antalet lekar. [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) · [Blackjack House Edge Calculator](https://wizardofodds.com/games/blackjack/calculator/)

### Kan en lyckad demosession förutsäga spel med pengar?

Nej. En kort serie är otillräcklig även när demot använder samma regler och odds. Demopoäng har inget kontantvärde och självständiga demoversioner kan ha andra spelinställningar. [Grinstead & Snell, Introduction to Probability](https://math.dartmouth.edu/~prob/prob/OLD/prob.pdf) · [Live return to player performance monitoring of games of chance](https://www.gamblingcommission.gov.uk/licensees-and-businesses/guide/live-return-to-player-performance-monitoring-of-games-of-chance) · [RTS 6 – Result determination for play-for-free games](https://www.gamblingcommission.gov.uk/standards/remote-gambling-and-software-technical-standards/rts-6-result-determination-for-play-for-free-games)

### Har samma sidospel alltid samma odds och utbetalning?

Kontrollera både antalet kortlekar och varje rad i utbetalningstabellen. I de granskade 21+3-exemplen betalas övrig triss 30:1 hos Evolution Infinite och 25:1 hos Ezugi Video Blackjack. [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf) · [21+3 Blackjack Side Bet](https://wizardofodds.com/games/blackjack/side-bets/21plus3/)

### Kan ett insatssystem göra ett negativt spel lönsamt?

Att ändra belopp efter tidigare utfall ändrar inte utbetalningarna eller sannolikheten när det villkorade värdet per enhet är oförändrat. En förlustföljd kan ändå medföra att mycket mer står på spel. [Grinstead & Snell, Introduction to Probability](https://math.dartmouth.edu/~prob/prob/OLD/prob.pdf)

### Har live blackjack alltid annan husfördel än digital blackjack?

Sändningsformatet bestämmer ingen husfördel. Titta på avräkning, regler, kortmodell och vilken insats ett eventuellt RTP-tal räknas på. [How to Play Classic Blackjack](https://www.pokerstars.com/casino/how-to-play/blackjack/classic/) · [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf) · [Blackjack House Edge Calculator](https://wizardofodds.com/games/blackjack/calculator/)

### Var kan jag få hjälp i Sverige?

Stödlinjen ger kostnadsfritt och anonymt stöd per telefon 020-81 91 00 och via chatt. Spelpaus gäller registrerat spel hos bolag med svensk spellicens. [Stödlinjen för spelare och anhöriga](https://stodlinjen.se/) · [Om Stödlinjen](https://stodlinjen.se/om-oss) · [Så här fungerar det](https://www.spelpaus.se/sa-har-fungerar-det/)

## 10. Risker och spelansvar

Blackjack om pengar kan vara beroendeframkallande. Det går att förlora hela det belopp som står på spel.

Ett litet teoretiskt procenttal kan ändå innebära stora förluster under en enskild session. Dubbling och split kan öka hur mycket som står på spel per omgång. Sidospel kan ge sällsynta höga vinster men har egen, ofta högre, husfördel. Fler spelade händer innebär fler tillfällen att vinna eller förlora, och större ekonomisk exponering vid oförändrat belopp per hand. Att jaga tillbaka förluster är ett risktecken. [Onlinekasino](https://www.spelinspektionen.se/spelare/spelform/onlinekasino) · [Stödlinjen för spelare och anhöriga](https://stodlinjen.se/) · [Grinstead & Snell, Introduction to Probability](https://math.dartmouth.edu/~prob/prob/OLD/prob.pdf) · [Perfect Pairs](https://wizardofodds.com/games/blackjack/side-bets/perfect-pairs/) · [21+3 Blackjack Side Bet](https://wizardofodds.com/games/blackjack/side-bets/21plus3/)

En ren demo använder virtuella marker utan insättning eller kontantuttag. Vid spel om riktiga pengar påverkas saldot och vinster kan omfattas av avräknings- och uttagsvillkor. Kontrollera om demot har samma kortantal, blandning, utbetalning och specialregler som den produkt som beskrivs. Den brittiska tillsynsmyndighetens standard RTS 6 kräver likvärdig sannolikhet för motsvarande gratis- och pengaversioner i sitt tillämpningsområde. Den enskilda demoversionens egenskaper behöver bedömas separat, och RTS 6 gäller på den brittiska marknaden. [RTS 6 – Result determination for play-for-free games](https://www.gamblingcommission.gov.uk/standards/remote-gambling-and-software-technical-standards/rts-6-result-determination-for-play-for-free-games) · [Onlinekasino](https://www.spelinspektionen.se/spelare/spelform/onlinekasino) · [How to Play Classic Blackjack](https://www.pokerstars.com/casino/how-to-play/blackjack/classic/) · [Blackjack X](https://www.pragmaticplay.com/en/live-casino/blackjack-x/)

Svensk licens och ålder. Kommersiellt onlinespel om pengar omfattas av det svenska licenssystemet. Kontrollera webbplatsens adress och licenshavare i Spelinspektionens register. Licenspliktigt spel har 18-årsgräns. Svenska licenshavare ska ha registrering och identitetskontroll där spelkonto krävs samt hålla relevanta regler och vinstmöjligheter lättillgängliga. [Spellag (2018:1138)](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/spellag-20181138_sfs-2018-1138/) · [Onlinekasino](https://www.spelinspektionen.se/spelare/spelform/onlinekasino) · [Licensregister](https://www.spelinspektionen.se/licens-o-tillstand/licensregister/)

Spelgränser och omsorgsplikt. Vid onlinespel ska insättningsgränser anges för dag, vecka och månad. En sänkning gäller omedelbart och en höjning får börja gälla tidigast efter 72 timmar. Operatören ska följa spelbeteendet och motverka överdrivet spelande. Självtest och självavstängning ska finnas. Onlinekasino ska även erbjuda omedelbar avstängning i 24 timmar hos licenshavaren. [Spellag (2018:1138)](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/spellag-20181138_sfs-2018-1138/) · [Onlinekasino](https://www.spelinspektionen.se/spelare/spelform/onlinekasino) · [Höjning av insättningsgräns](https://www.spelinspektionen.se/lagar-regler/rattsliga-stallningstaganden/hojning-av-insattningsgrans/) · [Avstängning](https://www.spelinspektionen.se/spelare/avstangning/)

Spelpaus gäller spel som kräver registrering hos innehavare av svensk licens. Tillgängliga tider är 10 dagar, 1, 3 eller 6 månader eller tills vidare. En avstängning tills vidare kan avslutas tidigast efter 12 månader. Stödlinjen ger kostnadsfritt och anonymt stöd till spelare och anhöriga via chatt eller telefon 020-81 91 00. [Så här fungerar det](https://www.spelpaus.se/sa-har-fungerar-det/) · [Avstängning](https://www.spelinspektionen.se/spelare/avstangning/) · [Stödlinjen för spelare och anhöriga](https://stodlinjen.se/) · [Om Stödlinjen](https://stodlinjen.se/om-oss)

Vid en tvist om exempelvis avräkning, kontakta operatören och dokumentera det aktuella bordets regelblad, tidpunkt och spelhistorik. En individuell tvist kan under vissa förutsättningar prövas av ARN. Spelinspektionen granskar licenshavarnas regelefterlevnad. För kommersiella spelmeddelanden gäller krav om bland annat måttfullhet, tydlig åldersinformation och kontaktuppgift till stödorganisation enligt spellagen och Konsumentverkets information. [Har du problem med en spelaktör?](https://www.spelinspektionen.se/spelare/vart-ska-jag-anmala/) · [Spellag (2018:1138)](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/spellag-20181138_sfs-2018-1138/) · [Spel om pengar – regler för företag](https://www.konsumentverket.se/marknadsratt-foretag/spel-om-pengar-regler-for-foretag/)

## Källförteckning

Kontrolldatum för samtliga källor är 11 december 2026.

- Biblioteca Virtual Miguel de Cervantes. [Rinconete, y Cortadillo. Edición de 1613](https://www.cervantesvirtual.com/obra/rinconete-y-cortadillo--1/)
- David Parlett. [Blackjack](https://parlettgames.uk/histocs/blackjack.html)
- Journal of the American Statistical Association. [Baldwin, Cantey, Maisel & McDermott (1956), The Optimum Strategy in Blackjack](https://www.tandfonline.com/doi/abs/10.1080/01621459.1956.10501334)
- University of California, Irvine Libraries. [The Optimum Strategy in Blackjack (archive copy)](https://exhibits.lib.uci.edu/sites/exhibits/files/thorp/images/013.pdf)
- Proceedings of the National Academy of Sciences. [Thorp (1961), A Favorable Strategy for Twenty-One](https://pmc.ncbi.nlm.nih.gov/articles/PMC285252/)
- Massachusetts Gaming Commission. [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf)
- New Jersey Division of Gaming Enforcement. [Chapter 69F, Rules of the Games](https://www.nj.gov/oag/ge/docs/Regulations/CHAPTER69F.pdf)
- Massachusetts Gaming Commission. [Blackjack Switch rules, 8 October 2020](https://massgaming.com/wp-content/uploads/Rules-Blackjack-Switch-10-08-2020.pdf)
- Wizard of Odds. [Blackjack Switch](https://wizardofodds.com/games/blackjack/switch/)
- Wizard of Odds. [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/)
- Wizard of Odds. [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/)
- Wizard of Odds. [Blackjack House Edge Calculator](https://wizardofodds.com/games/blackjack/calculator/)
- Wizard of Odds. [Blackjack Appendix 9, eight decks, S17, no hole card](https://wizardofodds.com/games/blackjack/appendix/9/euro-8ds17r4/)
- PokerStars Casino. [How to Play Classic Blackjack](https://www.pokerstars.com/casino/how-to-play/blackjack/classic/)
- BlackjackInfo. [Atlantic City Blackjack](https://www.blackjackinfo.com/blackjack_variation/blackjack-atlantic-city/)
- OnlineBlackjack. [Vegas Strip Blackjack rules](https://www.onlineblackjack.com/vegas-strip-blackjack/)
- Bally Bet Casino. [Vegas Strip Blackjack](https://www.ballycasino.com/table-games/vegas-strip-blackjack)
- Evolution. [Live Blackjack](https://games.evolution.com/live-casino/live-blackjack/)
- Evolution. [Infinite Blackjack](https://games.evolution.com/live-casino/live-blackjack/infinite-blackjack/)
- Evolution, copy hosted by BetConstruct. [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf)
- theScore Bet. [Infinite Blackjack](https://thescorebethelp.zendesk.com/hc/en-us/articles/13873580294285-Infinite-Blackjack)
- Pragmatic Play. [Blackjack X](https://www.pragmaticplay.com/en/live-casino/blackjack-x/)
- NetEnt. [BlackJack](https://netent.com/games/blackjack)
- Ezugi / Evolution. [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf)
- Wizard of Odds. [Perfect Pairs](https://wizardofodds.com/games/blackjack/side-bets/perfect-pairs/)
- Wizard of Odds. [21+3 Blackjack Side Bet](https://wizardofodds.com/games/blackjack/side-bets/21plus3/)
- Dartmouth College. [Grinstead & Snell, Introduction to Probability](https://math.dartmouth.edu/~prob/prob/OLD/prob.pdf)
- Dimitrov & Shafer, Judgment and Decision Making. [The martingale index: A measure of self-deception in betting and finance](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/E7681FC6795B454F83EA76EEA4F53D73/S1930297525000129a.pdf/the-martingale-index-a-measure-of-self-deception-in-betting-and-finance.pdf)
- Asian Technology Conference in Mathematics. [Analysis of Progressive Casino Game Betting Systems](https://www.atcm.mathandtech.org/EP2023/invited/22022.pdf)
- UK Gambling Commission. [Live return to player performance monitoring of games of chance](https://www.gamblingcommission.gov.uk/licensees-and-businesses/guide/live-return-to-player-performance-monitoring-of-games-of-chance)
- UK Gambling Commission. [RTS 6 – Result determination for play-for-free games](https://www.gamblingcommission.gov.uk/standards/remote-gambling-and-software-technical-standards/rts-6-result-determination-for-play-for-free-games)
- Sveriges riksdag. [Spellag (2018:1138)](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/spellag-20181138_sfs-2018-1138/)
- Spelinspektionen. [Onlinekasino](https://www.spelinspektionen.se/spelare/spelform/onlinekasino)
- Spelinspektionen. [Höjning av insättningsgräns](https://www.spelinspektionen.se/lagar-regler/rattsliga-stallningstaganden/hojning-av-insattningsgrans/)
- Spelinspektionen. [Licensregister](https://www.spelinspektionen.se/licens-o-tillstand/licensregister/)
- Spelpaus / Spelinspektionen. [Så här fungerar det](https://www.spelpaus.se/sa-har-fungerar-det/)
- Spelinspektionen. [Avstängning](https://www.spelinspektionen.se/spelare/avstangning/)
- Stödlinjen. [Stödlinjen för spelare och anhöriga](https://stodlinjen.se/)
- Stödlinjen. [Om Stödlinjen](https://stodlinjen.se/om-oss)
- Spelinspektionen. [Har du problem med en spelaktör?](https://www.spelinspektionen.se/spelare/vart-ska-jag-anmala/)
- Konsumentverket. [Spel om pengar – regler för företag](https://www.konsumentverket.se/marknadsratt-foretag/spel-om-pengar-regler-for-foretag/)
- Spelinspektionen. [Ändringar i spellagen från den 1 januari 2026](https://www.spelinspektionen.se/nyhetsarkiv/andringar-i-spellagen-fran-den-1-januari-2026/)
- Spelinspektionen. [Spelinspektionens årsredovisning 2025](https://www.spelinspektionen.se/globalassets/dokument/spelinspektionens-overgripande/spelinspektionens-arsredovisning-2025.pdf#page=8)
- Spelinspektionen. [Kasinospel](https://www.spelinspektionen.se/spelare/spelform/kasinospel/)
- Wizard of Odds. [Blackjack Appendix 9, one deck and dealer hits on soft 17](https://wizardofodds.com/games/blackjack/appendix/9/1dh17r4/)
- Wizard of Odds. [Blackjack Appendix 9, one deck and dealer stands on soft 17](https://wizardofodds.com/games/blackjack/appendix/9/1ds17r4/)
