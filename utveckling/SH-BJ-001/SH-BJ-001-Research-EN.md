# Blackjack – research and fact-check

**SH-BJ-001 · Spelhörnan · Checked 11 December 2026**

Source-checked blackjack research for Spelhörnan. Payouts, conditional probabilities and risks are tied to specific rules models.

### Reading this review

- The review compares conventional rules with documented examples. References to a brand, studio or regulator concern the linked version. It does not assess actual availability from Swedish operators.
- Card distributions, payout arithmetic and side-bet expected values were independently recalculated. Quoted variant RTP and changes in house edge are tied to the assumptions of the cited models.
- Ratios such as 3:2 and 25:1 refer to net winnings relative to the wager. Worked examples use abstract wager units.

## 1. What is blackjack?

A card game in which each hand is compared with the dealer’s hand under the table rules.

Blackjack is a casino card game in which the aim is to beat the dealer’s hand without going over 21. A total below 21 can win if the dealer busts or the player finishes with the higher total. Other players do not normally compete for the same payout. The rules for a natural blackjack, ties and special variants determine settlement. [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/)

### Physical tables, digital games and live play

| Format | How cards are dealt | What can vary | Source |
| --- | --- | --- | --- |
| Physical casino table | A dealer handles physical cards and settles wagers. | Deck count, shuffle procedure, payouts and special rules are table-specific. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) |
| Digital blackjack, RNG | Software produces card outcomes using a virtual deck model. | Cards may be reshuffled before each hand or drawn from a virtual shoe that continues across hands. | [BlackJack](https://netent.com/games/blackjack) · [How to Play Classic Blackjack](https://www.pokerstars.com/casino/how-to-play/blackjack/classic/) · [Blackjack X](https://www.pragmaticplay.com/en/live-casino/blackjack-x/) |
| Live blackjack | The player uses an online interface and watches a streamed table with a dealer. | Seats, decision timers, dealing mechanics and side bets vary. Some formats share the same starting cards across many players. | [Live Blackjack](https://games.evolution.com/live-casino/live-blackjack/) · [Infinite Blackjack](https://games.evolution.com/live-casino/live-blackjack/infinite-blackjack/) · [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf) |

## 2. History and development

The earliest records describe a family of twenty-one games. The modern casino version developed later.

Miguel de Cervantes mentions veintiuna in Rinconete y Cortadillo, published in Novelas ejemplares in 1613. It is an early record of a game called twenty-one. The literary reference identifies neither an inventor nor which modern casino rules were used. [Rinconete, y Cortadillo. Edición de 1613](https://www.cervantesvirtual.com/obra/rinconete-y-cortadillo--1/) · [Blackjack](https://parlettgames.uk/histocs/blackjack.html)

Card-game historian David Parlett describes French vingt-et-un as established in the eighteenth century and discusses earlier games such as thirty-one as a possible precursor. In his account, the American name blackjack was established around the start of the twentieth century. The story of a special payout for the ace of spades with a black jack has uncertain documentary support. [Blackjack](https://parlettgames.uk/histocs/blackjack.html)

In 1956 Roger Baldwin, Wilbert Cantey, Herbert Maisel and James McDermott published a mathematical analysis of casino blackjack. In 1961 Edward O. Thorp published a study of how removed cards alter the conditions for subsequent hands. The studies address two distinct questions, the value of a playing decision and the effect of a changing deck composition. [Baldwin, Cantey, Maisel & McDermott (1956), The Optimum Strategy in Blackjack](https://www.tandfonline.com/doi/abs/10.1080/01621459.1956.10501334) · [The Optimum Strategy in Blackjack (archive copy)](https://exhibits.lib.uci.edu/sites/exhibits/files/thorp/images/013.pdf) · [Thorp (1961), A Favorable Strategy for Twenty-One](https://pmc.ncbi.nlm.nih.gov/articles/PMC285252/)

Modern land-based casinos may offer both conventional games and tables with special rules. Online products include software-based games with multiple hands and streamed formats with their own mechanics. Sweden’s Casino Cosmopol in Stockholm closed in 2025 and the legal framework for state-run casinos ended on 1 January 2026. Licensed restaurant casino gambling and commercial online gambling are separate Swedish categories. [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [Blackjack Switch rules, 8 October 2020](https://massgaming.com/wp-content/uploads/Rules-Blackjack-Switch-10-08-2020.pdf) · [BlackJack](https://netent.com/games/blackjack) · [Live Blackjack](https://games.evolution.com/live-casino/live-blackjack/) · [Ändringar i spellagen från den 1 januari 2026](https://www.spelinspektionen.se/nyhetsarkiv/andringar-i-spellagen-fran-den-1-januari-2026/) · [Spelinspektionens årsredovisning 2025](https://www.spelinspektionen.se/globalassets/dokument/spelinspektionens-overgripande/spelinspektionens-arsredovisning-2025.pdf#page=8) · [Kasinospel](https://www.spelinspektionen.se/spelare/spelform/kasinospel/) · [Onlinekasino](https://www.spelinspektionen.se/spelare/spelform/onlinekasino)

## 3. Rules and payouts

This section describes conventional casino blackjack. The variant table identifies departures.

### Card values

| Cards | Value | Source |
| --- | --- | --- |
| 2 through 10 | Face value. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Jack, queen and king | 10 points each. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Ace | 1 or 11. A hand is soft while an ace can count as 11 without taking the total above 21. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |

Card-value example. Ace and six make soft 17. With a further ten, the ace counts as 1 and the hand becomes hard 17. A hand can contain several aces, but at most one can count as 11 without the total exceeding 21. [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/)

A round normally begins with a main wager and two starting cards for the player. The dealer shows one card. If the second dealer card is dealt immediately, it is usually face down. In a typical US peek variant it is checked with an ace or ten-value upcard. In a no-hole-card game the dealer takes the second card after player decisions. Card timing, checking procedures and which amounts are lost to dealer blackjack are separate rules. [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) · [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) · [Blackjack Appendix 9, eight decks, S17, no hole card](https://wizardofodds.com/games/blackjack/appendix/9/euro-8ds17r4/)

After player decisions, the dealer completes the hand under fixed rules. In conventional games the dealer draws on 16 or below and stands on hard 17 or above. Tables differ on soft 17. S17 means the dealer stands. H17 means the dealer hits. The player can bust before the dealer and normally loses that hand even if the dealer later goes over 21. [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [Chapter 69F, Rules of the Games](https://www.nj.gov/oag/ge/docs/Regulations/CHAPTER69F.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/)

### Main-wager settlement

| Outcome | Conventional settlement | Source |
| --- | --- | --- |
| Natural blackjack | Ace and a ten-value card among the two original cards. Beats an ordinary 21 and often pays 3:2 on a win. Some tables pay 6:5 or another rate. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Ordinary win | The player’s valid hand is higher or the dealer busts. An ordinary win normally pays 1:1. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Ordinary 21 | 21 made with three or more cards, or normally an ace and a ten-value card after a split. The conventional rules pay no natural-blackjack premium. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Push | A tie normally returns the wager, including when both have natural blackjack. Variant rules can also create a push at other totals. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) · [Blackjack Switch rules, 8 October 2020](https://massgaming.com/wp-content/uploads/Rules-Blackjack-Switch-10-08-2020.pdf) |
| Bust and loss | A total above 21 busts. A lower valid hand also normally loses, and dealer blackjack beats an ordinary 21. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |

Payouts here are net winnings per unit wagered. At 3:2 the net win is 1.50 and the total returned is 2.50 per unit. At 6:5 the corresponding figures are 1.20 and 2.20. An ordinary 1:1 win returns two units in total. A push has zero net return and returns one unit. [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) · [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/)

## 4. Player options

Each option changes the hand, the amount at risk or both.

### Decisions, conditions and financial risk

| Option | What happens? | Limit and financial risk | Source |
| --- | --- | --- | --- |
| Hit | The player takes a card. Further cards may be taken while the hand remains active and the rules allow it. | No new main wager. Busting immediately loses the full wager on the hand. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Stand | The hand keeps its current total and receives no more cards. | No new wager. The existing wager remains subject to the dealer’s hand and settlement. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Double down | Normally an equal additional wager is placed and the hand receives exactly one further card. Some tables allow a smaller addition. | Usually available only on the first two cards, sometimes only for selected totals. A full double places twice the original amount at risk on the hand. Doubling after a split is a separate rule. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) · [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) |
| Split | Two cards of equal rank or equal value, as defined by the game, form two hands. The second hand normally requires an equal wager. | Both hands can lose. Rules may restrict resplitting, different-rank ten-value cards, draws to split aces and doubling after a split. Split hands are settled separately. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) · [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) |
| Surrender | The player usually ends a two-card hand and loses half the wager. Early surrender takes effect before the check, or remains valid against dealer blackjack under the stated rules. Late surrender takes effect only after dealer blackjack has been ruled out. | Availability, timing and eligible upcards vary. No subsequent result on that hand recovers the surrendered half. | [Chapter 69F, Rules of the Games](https://www.nj.gov/oag/ge/docs/Regulations/CHAPTER69F.pdf) · [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Insurance | A separate wager on dealer blackjack when the upcard is an ace. It is often capped at half the main wager and normally pays 2:1 net on a win. | Otherwise the entire insurance wager is lost, whatever happens to the main hand. It covers only one possible losing outcome. In a 3:2 game, even money may be offered with a player natural against a dealer ace. It is equivalent to full insurance under conventional settlement. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |

## 5. Strategy and game mathematics

Probabilities and expected value describe what happens in a model over many hands.

### What basic strategy measures

Basic strategy compares the expected net result of each permitted action given the player’s hand, dealer upcard and table rules. Expected net return is the sum of outcome probabilities multiplied by their net payoffs. A total-dependent table commonly distinguishes hard hands, soft hands and pairs. A composition-dependent method can also distinguish hands with the same total but different cards. A rules change can alter both the ranking of actions and the expected return. [Baldwin, Cantey, Maisel & McDermott (1956), The Optimum Strategy in Blackjack](https://www.tandfonline.com/doi/abs/10.1080/01621459.1956.10501334) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) · [Blackjack House Edge Calculator](https://wizardofodds.com/games/blackjack/calculator/)

### House edge and RTP

House edge is the player’s expected net loss as a share of the wager base used by the model. Main-game analysis commonly reports it per initial wager, including the net effects of doubles and splits. Some metrics instead use total turnover as the denominator. RTP is the theoretical return including returned stakes. RTP and house edge add to 100% when both use the same wager base and game model. RTP gives neither the probability of winning nor the proportion of players who win. [Baldwin, Cantey, Maisel & McDermott (1956), The Optimum Strategy in Blackjack](https://www.tandfonline.com/doi/abs/10.1080/01621459.1956.10501334) · [Blackjack House Edge Calculator](https://wizardofodds.com/games/blackjack/calculator/) · [Live return to player performance monitoring of games of chance](https://www.gamblingcommission.gov.uk/licensees-and-businesses/guide/live-return-to-player-performance-monitoring-of-games-of-chance)

The order of play gives the dealer a structural advantage. A player can bust before the dealer completes their hand. The natural-blackjack payout, options after a split and the treatment of dealer blackjack change expected net return. Deck count and shuffling affect probabilities and how much previous card removal matters. A favourable single rule therefore tells little about a table without the other rules. [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) · [Blackjack House Edge Calculator](https://wizardofodds.com/games/blackjack/calculator/)

### How individual rules affect the house edge

| Change from baseline | Effect on house edge | Why | Source |
| --- | --- | --- | --- |
| Natural blackjack changes from 3:2 to 6:5 | +1.39 percentage points | Each winning natural pays 0.30 units less. | [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) |
| S17 changes to H17 | +0.22 percentage points | The dealer draws from soft 17, changing the distribution of final totals. | [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) |
| Doubling after a split is removed | +0.14 percentage points | A decision option for the new hand is removed. | [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) |
| Eight decks change to four | −0.06 percentage points | Changes probabilities under this particular rules model. | [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) |

The comparison uses the Wizard of Odds baseline of eight decks, S17, doubling on any first two cards and after splitting, and splitting to four hands. The source adjusts basic strategy as each rule changes and reports the effect on player return. This table reverses the sign to show the house effect. The values are approximate, apply one change at a time and should not be added to price an actual table. [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) · [Blackjack House Edge Calculator](https://wizardofodds.com/games/blackjack/calculator/)

### Worked examples for blackjack and insurance

A natural can be calculated for two random cards from a fresh shoe of D decks. There are 4D aces and 16D ten-value cards. Counting both card orders gives a probability of 2 × (4D) × (16D) / [(52D) × (52D − 1)]. Rounded values are 4.83% with one deck and 4.75% with eight. This probability does not say whether the dealer also has blackjack. [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/)

With eight decks and a known dealer ace, and no other card information, the probability of a ten-value dealer card is 128/415, about 30.84%. At a 2:1 payout, insurance breaks even at 1/3, about 33.33%. The expected net per insurance unit is 2p − (1 − p) = 3p − 1. In this example the house edge on the insurance wager alone is 7.47%. Visible player cards or a partially depleted shoe change the conditional result. [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) · [Grinstead & Snell, Introduction to Probability](https://math.dartmouth.edu/~prob/prob/OLD/prob.pdf)

### Common staking systems and their limitations

| System | Principle | Mathematical limitation | Source |
| --- | --- | --- | --- |
| Martingale | The amount rises sharply after a loss, classically by doubling. | The stake requirement grows exponentially through a losing sequence. Finite funds and table limits can stop it after a substantial loss. | [Grinstead & Snell, Introduction to Probability](https://math.dartmouth.edu/~prob/prob/OLD/prob.pdf) · [The martingale index: A measure of self-deception in betting and finance](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/E7681FC6795B454F83EA76EEA4F53D73/S1930297525000129a.pdf/the-martingale-index-a-measure-of-self-deception-in-betting-and-finance.pdf) |
| Paroli or reverse Martingale | The wager grows after a win. | Shifts risk towards winning streaks. A larger later loss can consume earlier gains. Expected return per unit does not change while the odds are unchanged. | [Grinstead & Snell, Introduction to Probability](https://math.dartmouth.edu/~prob/prob/OLD/prob.pdf) · [Analysis of Progressive Casino Game Betting Systems](https://www.atcm.mathandtech.org/EP2023/invited/22022.pdf) |
| Fibonacci and d’Alembert | The stake follows a number sequence or moves up and down in fixed steps after results. | Losing streaks can still concentrate losses. Past results do not make a larger wager more favourable in a model with unchanged conditional expected value. | [Grinstead & Snell, Introduction to Probability](https://math.dartmouth.edu/~prob/prob/OLD/prob.pdf) · [The martingale index: A measure of self-deception in betting and finance](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/E7681FC6795B454F83EA76EEA4F53D73/S1930297525000129a.pdf/the-martingale-index-a-measure-of-self-deception-in-betting-and-finance.pdf) · [Analysis of Progressive Casino Game Betting Systems](https://www.atcm.mathandtech.org/EP2023/invited/22022.pdf) |
| Flat betting | The same initial amount each hand. | Keeps the starting wager even. Variance and possible extra split and double wagers remain. | [Grinstead & Snell, Introduction to Probability](https://math.dartmouth.edu/~prob/prob/OLD/prob.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |

When each wagered unit under comparable conditions has the same negative expected net return, changing stake size in response to previous wins or losses cannot reverse the sign. Over a finite series, the expected loss is then the house edge multiplied by the expected total wager base. A progression can produce many small positive results and a few large losses. That constant-conditional-value assumption is distinct from card removal in a finite shoe that has not been reshuffled. Blackjack also has pushes, natural premiums and multiple-hand outcomes, so a simple even-money win/loss model is a simplification. [Grinstead & Snell, Introduction to Probability](https://math.dartmouth.edu/~prob/prob/OLD/prob.pdf) · [Thorp (1961), A Favorable Strategy for Twenty-One](https://pmc.ncbi.nlm.nih.gov/articles/PMC285252/) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) · [The martingale index: A measure of self-deception in betting and finance](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/E7681FC6795B454F83EA76EEA4F53D73/S1930297525000129a.pdf/the-martingale-index-a-measure-of-self-deception-in-betting-and-finance.pdf)

### Card counting at a high level

Card counting relies on the fact that cards dealt without replacement from a finite shoe change what remains. A summary of the composition can therefore change estimated probabilities and expected value in a model. The information is less useful when few cards are exposed before a shuffle, and it resets between hands when the entire virtual shoe is reshuffled. Continuous shuffling frequently returns cards and weakens the link to past hands. A live stream or an RNG label alone does not establish how the shoe is handled. Table rules, shuffle model, incomplete information and variance limit the conclusions. [Thorp (1961), A Favorable Strategy for Twenty-One](https://pmc.ncbi.nlm.nih.gov/articles/PMC285252/) · [How to Play Classic Blackjack](https://www.pokerstars.com/casino/how-to-play/blackjack/classic/) · [Blackjack X](https://www.pragmaticplay.com/en/live-casino/blackjack-x/) · [Blackjack House Edge Calculator](https://wizardofodds.com/games/blackjack/calculator/)

No strategy guarantees a profit. Even an action with higher expected value can lose on the hand. A theoretical RTP of 99% would imply an average net loss of one unit per 100 units of the stated wager base. An actual series with that wager base can end in profit or a much larger loss. Long-run averages refer to many outcomes under comparable conditions, while an individual hand or session has its own variation. [Grinstead & Snell, Introduction to Probability](https://math.dartmouth.edu/~prob/prob/OLD/prob.pdf) · [Live return to player performance monitoring of games of chance](https://www.gamblingcommission.gov.uk/licensees-and-businesses/guide/live-return-to-player-performance-monitoring-of-games-of-chance) · [Blackjack House Edge Calculator](https://wizardofodds.com/games/blackjack/calculator/)

## 6. Blackjack variants

Each row describes a documented example or a clearly defined family of rules.

### Rules, payouts and variant-specific risk

| Variant | Documented rules | Payout and risk | Source |
| --- | --- | --- | --- |
| Classic Blackjack | The PokerStars example uses eight decks, reshuffling before each hand, H17 and no initial dealer hole card. Doubling after an ordinary split is allowed. The example has no surrender. | Naturals pay 3:2. Against dealer blackjack the mandatory initial wager is lost and non-busted extra wagers are returned under the game rules. The Classic label defines no universal ruleset. | [How to Play Classic Blackjack](https://www.pokerstars.com/casino/how-to-play/blackjack/classic/) |
| European Blackjack | No-hole-card is a common model. The dealer takes the second card after player decisions. The cited ENHC model uses eight decks, S17 and splitting to four hands except for aces. | 3:2 is conventional, subject to the actual pay table. In the full-loss model, dealer blackjack can take both original and extra split or double wagers. Other no-hole-card rules can return the added wagers. | [Blackjack Appendix 9, eight decks, S17, no hole card](https://wizardofodds.com/games/blackjack/appendix/9/euro-8ds17r4/) · [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| American Blackjack | A common format uses an initial dealer hole card and checks early with an ace or ten-value upcard. Deck count and S17/H17 depend on the table. | A natural can pay 3:2 or, for example, 6:5. An early check usually resolves dealer blackjack before extra split or double wagers are made. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) · [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) |
| Atlantic City Blackjack | The documented online example uses eight decks, S17, an early blackjack check, doubling on the first two cards and after splitting, a three-hand limit and late surrender. | Naturals pay 3:2 in this example. The actual table’s surrender and split rules determine exposure and available actions. New Jersey’s regulations cover several blackjack formats. | [Chapter 69F, Rules of the Games](https://www.nj.gov/oag/ge/docs/Regulations/CHAPTER69F.pdf) · [Atlantic City Blackjack](https://www.blackjackinfo.com/blackjack_variation/blackjack-atlantic-city/) |
| Vegas Strip Blackjack | The documented demo uses four decks, S17, an early check and doubling after a split. It has no surrender. Bally Bet’s four-deck version describes surrender and specifies different treatment of dealer blackjack after doubles or splits. | Both publish 3:2 for a winning natural. Bally Bet says the entire wager, including any additions, is lost if the dealer subsequently has blackjack. This is specific to its example. | [Vegas Strip Blackjack rules](https://www.onlineblackjack.com/vegas-strip-blackjack/) · [Vegas Strip Blackjack](https://www.ballycasino.com/table-games/vegas-strip-blackjack) |
| Single Deck Blackjack | One standard 52-card deck. Documented H17 and S17 models differ in their doubling and splitting options. | Check 3:2, 6:5 or another rate separately. The smaller deck count gives no fixed house edge. A Perfect Pairs result with two identical cards is impossible in a single standard deck. | [Blackjack Appendix 9, one deck and dealer hits on soft 17](https://wizardofodds.com/games/blackjack/appendix/9/1dh17r4/) · [Blackjack Appendix 9, one deck and dealer stands on soft 17](https://wizardofodds.com/games/blackjack/appendix/9/1ds17r4/) · [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) |
| Blackjack Switch | Two equal main wagers are required. The player can swap the second card of each hand. In Massachusetts’ approved example dealer 22 normally pushes live hands, with an exception for an unswitched natural. In the separate Las Vegas example a natural created by switching is treated as an ordinary 21. | A winning blackjack pays 1:1 in the approved example. Both main wagers are at risk. A separate Las Vegas calculation with six decks, H17 and optimal decisions reports a 0.58% house edge for that model. | [Blackjack Switch rules, 8 October 2020](https://massgaming.com/wp-content/uploads/Rules-Blackjack-Switch-10-08-2020.pdf) · [Blackjack Switch](https://wizardofodds.com/games/blackjack/switch/) |
| Infinite Blackjack | Evolution describes eight decks, S17 and the same two starting cards for unlimited virtual seats. Players’ hands can then diverge. Six cards totalling 21 or less form a Six Card Charlie. The cited rules also allow a continued chance at Charlie against dealer blackjack when the player starts below 18. | Naturals pay 3:2. Ordinary wins and Charlie pay 1:1. Evolution’s factsheet gives 99.47% optimal theoretical RTP for the main wager on the first hand of the shoe. That corresponds to 0.53% on the same basis. Side bets have separate payouts and risk. | [Infinite Blackjack](https://games.evolution.com/live-casino/live-blackjack/infinite-blackjack/) · [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf) · [Infinite Blackjack](https://thescorebethelp.zendesk.com/hc/en-us/articles/13873580294285-Infinite-Blackjack) |
| Live Blackjack | An umbrella label for streamed tables. Individual physical positions, shared starting hands, digital allocation in some formats and different decision timers are possible. | The Evolution example described here pays 3:2. There is no single live RTP. A side bet, multiple hands or a special rule can change the risk actually taken. | [Live Blackjack](https://games.evolution.com/live-casino/live-blackjack/) · [Infinite Blackjack](https://games.evolution.com/live-casino/live-blackjack/infinite-blackjack/) · [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf) |

A valid comparison needs the table’s deck count, shuffle procedure, S17/H17 rule, natural payout, dealer check, treatment of extra wagers, split and double options, surrender and side bets. Identical names may describe different rule packages. The foreign rules cited here apply to their own examples and do not establish a Swedish design standard. [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [Chapter 69F, Rules of the Games](https://www.nj.gov/oag/ge/docs/Regulations/CHAPTER69F.pdf) · [Blackjack House Edge Calculator](https://wizardofodds.com/games/blackjack/calculator/) · [How to Play Classic Blackjack](https://www.pokerstars.com/casino/how-to-play/blackjack/classic/) · [Vegas Strip Blackjack rules](https://www.onlineblackjack.com/vegas-strip-blackjack/) · [Vegas Strip Blackjack](https://www.ballycasino.com/table-games/vegas-strip-blackjack) · [Live Blackjack](https://games.evolution.com/live-casino/live-blackjack/)

## 7. Side bets

Side bets are separate wagers with their own outcomes and mathematical house edge.

Perfect Pairs evaluates the player’s original two cards. A win requires the same rank. A perfect pair also matches suits, for example two tens of hearts. A coloured pair has different suits of the same red or black colour. A mixed pair has one red suit and one black suit. The main-hand result does not determine the pair settlement. [Perfect Pairs](https://wizardofodds.com/games/blackjack/side-bets/perfect-pairs/) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf)

### Perfect Pairs, eight-deck example

| Outcome | Net payout | Probability | Source |
| --- | --- | --- | --- |
| Perfect pair | 25:1 | 7/415 ≈ 1.69% | [Perfect Pairs](https://wizardofodds.com/games/blackjack/side-bets/perfect-pairs/) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf) |
| Same-colour pair | 12:1 | 8/415 ≈ 1.93% | [Perfect Pairs](https://wizardofodds.com/games/blackjack/side-bets/perfect-pairs/) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf) |
| Mixed-colour pair | 6:1 | 16/415 ≈ 3.86% | [Perfect Pairs](https://wizardofodds.com/games/blackjack/side-bets/perfect-pairs/) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf) |
| No pair | Loss | 384/415 ≈ 92.53% | [Perfect Pairs](https://wizardofodds.com/games/blackjack/side-bets/perfect-pairs/) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf) |

After the first card, 415 cards remain unknown in a fresh eight-deck shoe. Expected net is (25 × 7 + 12 × 8 + 6 × 16 − 384)/415 = −17/415. The house edge is about 4.10% and RTP about 95.90%. This is specific to 25–12–6. Evolution’s Any Pair in the cited Infinite factsheet instead lists two tiers, 25:1 for an exact match and 8:1 for any other pair. A similar name can therefore conceal a different breakdown of outcomes. [Perfect Pairs](https://wizardofodds.com/games/blackjack/side-bets/perfect-pairs/) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf) · [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf)

21+3 evaluates the player’s two starting cards together with the dealer’s upcard as a three-card poker-style hand. In this calculation, an ace can be part of A–2–3 or Q–K–A, with no wraparound from king to two. The highest applicable outcome determines payment. Suited trips means three exact copies of a card from multiple decks. The main-game total and later cards do not change this three-card settlement. [21+3 Blackjack Side Bet](https://wizardofodds.com/games/blackjack/side-bets/21plus3/) · [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf)

### 21+3, two verified pay tables

| Winning result | Evolution Infinite | Ezugi Video Blackjack | Combinations with eight decks | Source |
| --- | --- | --- | --- | --- |
| Suited trips | 100:1 | 100:1 | 2 912 | [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf) · [21+3 Blackjack Side Bet](https://wizardofodds.com/games/blackjack/side-bets/21plus3/) |
| Straight flush | 40:1 | 40:1 | 24 576 | [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf) · [21+3 Blackjack Side Bet](https://wizardofodds.com/games/blackjack/side-bets/21plus3/) |
| Other three of a kind | 30:1 | 25:1 | 61 568 | [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf) · [21+3 Blackjack Side Bet](https://wizardofodds.com/games/blackjack/side-bets/21plus3/) |
| Non-flush straight | 10:1 | 10:1 | 368 640 | [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf) · [21+3 Blackjack Side Bet](https://wizardofodds.com/games/blackjack/side-bets/21plus3/) |
| Non-straight flush | 5:1 | 5:1 | 700 928 | [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf) · [21+3 Blackjack Side Bet](https://wizardofodds.com/games/blackjack/side-bets/21plus3/) |
| All other results | Loss | Loss | 10 753 536 | [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf) · [21+3 Blackjack Side Bet](https://wizardofodds.com/games/blackjack/side-bets/21plus3/) |

An independent check counts all 11,912,160 unordered triples of physical cards in eight decks, C(416, 3). Every triple is assigned one category and every loss is scored as minus one unit. The house edge is 3.70% for 100–40–30–10–5 and 6.29% for 100–40–25–10–5. Corresponding RTPs are 96.30% and 93.71%. Identical deck counts and win categories can therefore have different costs depending on the trips payout. [21+3 Blackjack Side Bet](https://wizardofodds.com/games/blackjack/side-bets/21plus3/) · [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf)

Source discrepancy. The Wizard of Odds table gives 3.70% for eight decks at 100–40–30–10–5. Text below it attributes the same number to six decks. Our separate enumeration gives 4.62% for six and 3.70% for eight. The eight-deck value is also supported by the source’s outcome table. The six-deck value here is independently calculated under the same assumptions. [21+3 Blackjack Side Bet](https://wizardofodds.com/games/blackjack/side-bets/21plus3/)

## 8. Glossary

Swedish terms with English equivalents. Several English terms also appear in Swedish interfaces.

| English | Swedish | Definition | Source |
| --- | --- | --- | --- |
| Ace | Ess | A card counted as 1 or 11. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) |
| Natural blackjack | Naturlig blackjack | An ace and a ten-value card in the original two-card hand. May pay more than an ordinary 21. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Ordinary 21 | Vanlig 21 | A total of 21 without a natural, for example 7–7–7. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Dealer | Dealer eller givare | The person who deals the cards and plays the house hand using fixed rules. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) |
| House-banked game | Spel mot huset | The house is the counterparty to the main wager. Other players are normally not the counterparty. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [Baldwin, Cantey, Maisel & McDermott (1956), The Optimum Strategy in Blackjack](https://www.tandfonline.com/doi/abs/10.1080/01621459.1956.10501334) |
| Upcard | Uppkort eller öppet kort | The dealer’s exposed starting card. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Hole card | Dolt dealerkort | The dealer’s second card when dealt face down in the opening deal. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Peek | Blackjackkontroll | An early check of the hidden dealer card when the upcard can form a natural with it. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| No-hole-card / ENHC | Giv utan dolt startkort | The second dealer card is drawn later. ENHC refers to the European format, often modelled with all added wagers at risk. | [Blackjack Appendix 9, eight decks, S17, no hole card](https://wizardofodds.com/games/blackjack/appendix/9/euro-8ds17r4/) · [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) |
| Original Bets Only / OBO | Endast ursprunglig insats | A settlement rule under which a later dealer natural is charged against the original wager. Separate treatment can apply to split hands that already busted. | [Blackjack House Edge Calculator](https://wizardofodds.com/games/blackjack/calculator/) · [How to Play Classic Blackjack](https://www.pokerstars.com/casino/how-to-play/blackjack/classic/) · [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) |
| Hard hand | Hård hand | A hand with no ace counted as 11. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Soft hand | Mjuk hand | A hand in which an ace currently counts as 11. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Stand on soft 17 / S17 | Stanna på mjuka 17 | The dealer takes no card on soft 17. | [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) |
| Hit soft 17 / H17 | Dra på mjuka 17 | The dealer must draw on soft 17. | [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) |
| Bust | Bli tjock eller gå över 21 | A hand exceeds 21 and normally loses. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Push | Oavgjort eller återbetald insats | The wager is returned with no net win. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Hit | Ta kort | Request one more card. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) |
| Stand | Stanna | Stop taking cards on the current hand. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) |
| Double down | Dubbla | Add a wager and receive one final card under the table rules. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) |
| Double for less | Dubbla med lägre tillägg | An allowed double with an addition smaller than the original wager. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [Blackjack Switch rules, 8 October 2020](https://massgaming.com/wp-content/uploads/Rules-Blackjack-Switch-10-08-2020.pdf) |
| Split | Dela ett par | Make two hands from the starting cards, normally with an additional wager. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) |
| Resplit | Dela igen | Split a hand that was itself created by a split when it forms another eligible pair. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) |
| Double after split / DAS | Dubbling efter split | Doubling is allowed on a split hand under the stated restrictions. | [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) |
| Split aces | Delade ess | Hands created by splitting aces. Each often receives just one more card. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Surrender | Ge upp handen | End the hand and normally forfeit half the wager where available. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [Chapter 69F, Rules of the Games](https://www.nj.gov/oag/ge/docs/Regulations/CHAPTER69F.pdf) |
| Early surrender | Tidig surrender | Surrender that takes effect before or independently of dealer blackjack under the stated rule. | [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) · [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) |
| Late surrender | Sen surrender | Surrender that takes effect only after dealer blackjack has been ruled out. | [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) · [Chapter 69F, Rules of the Games](https://www.nj.gov/oag/ge/docs/Regulations/CHAPTER69F.pdf) |
| Insurance | Försäkring | Separate wager on dealer blackjack when the dealer shows an ace. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Even money | Jämna pengar | A 1:1 settlement some tables offer for a player natural against a dealer ace. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Main wager | Huvudinsats | The wager on the blackjack hand itself. Separate additional wagers may follow. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) |
| Side bet | Sidospel eller sidoinsats | A separate wagering outcome, such as Perfect Pairs or 21+3. | [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf) |
| Perfect Pairs | Perfekta par | Side bet based on the ranks and suits of the player’s two starting cards. | [Perfect Pairs](https://wizardofodds.com/games/blackjack/side-bets/perfect-pairs/) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf) |
| 21+3 | 21+3 | Side bet that scores the two starting cards and the dealer upcard as a three-card combination. | [21+3 Blackjack Side Bet](https://wizardofodds.com/games/blackjack/side-bets/21plus3/) · [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf) |
| Six Card Charlie | Sexkorts-Charlie | Special rule under which a six-card hand totalling 21 or less wins under the game rules. | [Infinite Blackjack](https://games.evolution.com/live-casino/live-blackjack/infinite-blackjack/) · [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf) |
| Dealer pushes on 22 | Oavgjort vid dealer 22 | Variant rule that can return wagers on remaining hands when the dealer reaches 22, subject to table exceptions. | [Blackjack Switch rules, 8 October 2020](https://massgaming.com/wp-content/uploads/Rules-Blackjack-Switch-10-08-2020.pdf) |
| Shoe | Kortsko | Physical holder or virtual collection from which cards are dealt. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [Blackjack X](https://www.pragmaticplay.com/en/live-casino/blackjack-x/) |
| Cut card | Stoppkort | Marks when dealing from the current shoe is due to stop for a shuffle under the stated procedure. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [Blackjack House Edge Calculator](https://wizardofodds.com/games/blackjack/calculator/) |
| Deck penetration | Utdelad andel av skon | Fraction of the shoe dealt before a reshuffle. | [Blackjack House Edge Calculator](https://wizardofodds.com/games/blackjack/calculator/) · [Thorp (1961), A Favorable Strategy for Twenty-One](https://pmc.ncbi.nlm.nih.gov/articles/PMC285252/) |
| Continuous shuffling machine / CSM | Kontinuerlig kortblandare | A shuffler that takes dealt cards back continuously under the table procedure. | [Blackjack House Edge Calculator](https://wizardofodds.com/games/blackjack/calculator/) · [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) |
| Random number generator / RNG | Slumptalsgenerator | A software function used to generate random outcomes in digital games. | [RTS 6 – Result determination for play-for-free games](https://www.gamblingcommission.gov.uk/standards/remote-gambling-and-software-technical-standards/rts-6-result-determination-for-play-for-free-games) · [Blackjack X](https://www.pragmaticplay.com/en/live-casino/blackjack-x/) |
| Rank | Valör | A card’s denomination, such as jack or ten. Different ranks can have the same point value. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) |
| Suit | Kortfärg | Hearts, diamonds, clubs or spades. Two different suits can both be red or both be black. | [Perfect Pairs](https://wizardofodds.com/games/blackjack/side-bets/perfect-pairs/) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf) |
| Card value | Poängvärde | The card’s contribution to the hand total. King and ten both have a value of 10. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) |
| Pay table | Utbetalningstabell | Lists paying outcomes and their payout rates. | [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf) |
| Bankroll | Spelkassa | Funds allocated to or available for gambling. | [Grinstead & Snell, Introduction to Probability](https://math.dartmouth.edu/~prob/prob/OLD/prob.pdf) |
| Table limits | Bordsgränser | The lowest and highest permitted wagers for a table or wager type. | [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) |
| Expected value / EV | Förväntat värde | Probability-weighted average of the possible net results. | [Grinstead & Snell, Introduction to Probability](https://math.dartmouth.edu/~prob/prob/OLD/prob.pdf) · [Baldwin, Cantey, Maisel & McDermott (1956), The Optimum Strategy in Blackjack](https://www.tandfonline.com/doi/abs/10.1080/01621459.1956.10501334) |
| House edge | Husets fördel | Expected player loss in the model as a share of the specified wager base. | [Blackjack House Edge Calculator](https://wizardofodds.com/games/blackjack/calculator/) · [Live return to player performance monitoring of games of chance](https://www.gamblingcommission.gov.uk/licensees-and-businesses/guide/live-return-to-player-performance-monitoring-of-games-of-chance) |
| Return to player / RTP | Teoretisk återbetalning | Expected share of the model’s wager base returned to the player, including returned stakes. | [Live return to player performance monitoring of games of chance](https://www.gamblingcommission.gov.uk/licensees-and-businesses/guide/live-return-to-player-performance-monitoring-of-games-of-chance) · [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf) |
| Variance | Varians | Statistical measure of dispersion in net outcomes around their expected value. | [Grinstead & Snell, Introduction to Probability](https://math.dartmouth.edu/~prob/prob/OLD/prob.pdf) · [Live return to player performance monitoring of games of chance](https://www.gamblingcommission.gov.uk/licensees-and-businesses/guide/live-return-to-player-performance-monitoring-of-games-of-chance) |
| Basic strategy | Grundstrategi | A mathematical decision model for the information and rules it assumes. | [Baldwin, Cantey, Maisel & McDermott (1956), The Optimum Strategy in Blackjack](https://www.tandfonline.com/doi/abs/10.1080/01621459.1956.10501334) · [Blackjack House Edge Calculator](https://wizardofodds.com/games/blackjack/calculator/) |
| Card counting | Korträkning | Estimating how previously dealt cards changed the composition of a shoe in play. | [Thorp (1961), A Favorable Strategy for Twenty-One](https://pmc.ncbi.nlm.nih.gov/articles/PMC285252/) |

## 9. Frequently asked questions and misconceptions

Short answers that can be used as standalone content on the guide page.

### Do I have to reach exactly 21 to win?

No. Under conventional rules a hand below 21 can beat a lower dealer total or win when the dealer busts. [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/)

### Is every 21 a blackjack?

No. A natural normally requires an ace and a ten-value card in the original two-card hand. An ace and ten-value card after splitting normally make ordinary 21. [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/)

### What happens if both player and dealer bust?

The player’s hand is normally settled as a loss as soon as it exceeds 21. A later dealer bust does not reopen the settled hand. [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/)

### Must the dealer always stand on 17?

In conventional blackjack the dealer stands on hard 17. On soft 17 the table’s S17 or H17 rule determines whether the dealer stands or draws. [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/)

### Does insurance protect against every loss?

Insurance applies only to dealer blackjack. If the dealer has no natural, the insurance wager loses. The main wager can still win, lose or push. [Blackjack rules, 9 April 2026](https://massgaming.com/wp-content/uploads/RULES-Blackjack-4-9-26.pdf) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/)

### Does 99% RTP mean almost every hand wins?

No. RTP is the amount returned relative to the model’s wager base over many outcomes. Win frequency counts how often a result wins, regardless of amount. [Live return to player performance monitoring of games of chance](https://www.gamblingcommission.gov.uk/licensees-and-businesses/guide/live-return-to-player-performance-monitoring-of-games-of-chance) · [Blackjack House Edge Calculator](https://wizardofodds.com/games/blackjack/calculator/)

### Does a losing streak make a win more likely?

A losing streak does not make a win due. In a finite shoe, observed cards can change probabilities because specific cards have been removed. The win and loss labels give no such guarantee. [Grinstead & Snell, Introduction to Probability](https://math.dartmouth.edu/~prob/prob/OLD/prob.pdf) · [Thorp (1961), A Favorable Strategy for Twenty-One](https://pmc.ncbi.nlm.nih.gov/articles/PMC285252/)

### Can another player ruin my result by taking a card?

In a shared shoe, decisions can change which card goes to which hand. That can help or hurt on a particular deal. It does not show a reliable disadvantage to a specific player, and shared-hand live formats can allocate cards differently. [Thorp (1961), A Favorable Strategy for Twenty-One](https://pmc.ncbi.nlm.nih.gov/articles/PMC285252/) · [How to Play Blackjack](https://wizardofodds.com/games/blackjack/basics/) · [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf)

### Is a single deck always better for the player?

House edge depends on the entire ruleset. A different natural payout, H17 or tighter doubling rules can outweigh the effect of deck count. [Blackjack Rule Variations](https://wizardofodds.com/games/blackjack/rule-variations/) · [Blackjack House Edge Calculator](https://wizardofodds.com/games/blackjack/calculator/)

### Can a successful demo session predict real-money results?

No. A short series is insufficient even when the demo uses the same rules and odds. Demo credits have no cash value, and standalone demos may use different settings. [Grinstead & Snell, Introduction to Probability](https://math.dartmouth.edu/~prob/prob/OLD/prob.pdf) · [Live return to player performance monitoring of games of chance](https://www.gamblingcommission.gov.uk/licensees-and-businesses/guide/live-return-to-player-performance-monitoring-of-games-of-chance) · [RTS 6 – Result determination for play-for-free games](https://www.gamblingcommission.gov.uk/standards/remote-gambling-and-software-technical-standards/rts-6-result-determination-for-play-for-free-games)

### Does a named side bet always have the same odds and payouts?

Check the number of decks and every pay-table row. In the 21+3 examples reviewed, other three of a kind pays 30:1 in Evolution Infinite and 25:1 in Ezugi Video Blackjack. [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf) · [Video Blackjack factsheet](https://clientarea.evolution.com/ezugi/wp-content/nfs-uploads/uploads/cdn/091d889ac5c99b5fbe620b1ec10f7ff9/video_blackjack_factsheet_2022_12.pdf) · [21+3 Blackjack Side Bet](https://wizardofodds.com/games/blackjack/side-bets/21plus3/)

### Can a progression make a negative-expectation game profitable?

Changing stake size in response to prior outcomes changes neither payouts nor probabilities when conditional value per unit remains the same. A losing sequence can nevertheless put much more at risk. [Grinstead & Snell, Introduction to Probability](https://math.dartmouth.edu/~prob/prob/OLD/prob.pdf)

### Does live blackjack always have a different house edge from digital blackjack?

The streaming format does not determine the house edge. Look at settlement, rules, the card model and the wager base used for any RTP figure. [How to Play Classic Blackjack](https://www.pokerstars.com/casino/how-to-play/blackjack/classic/) · [Infinite Blackjack factsheet](https://clientzone.betconstruct.com/media/download/q51ycq/infinite_blackjack_factsheet_2021_03_eng.pdf) · [Blackjack House Edge Calculator](https://wizardofodds.com/games/blackjack/calculator/)

### Where can I get help in Sweden?

Stödlinjen provides free, anonymous support by phone at 020-81 91 00 and via chat. Spelpaus covers registered gambling with Swedish-licensed operators. [Stödlinjen för spelare och anhöriga](https://stodlinjen.se/) · [Om Stödlinjen](https://stodlinjen.se/om-oss) · [Så här fungerar det](https://www.spelpaus.se/sa-har-fungerar-det/)

## 10. Risks and safer gambling

Real-money blackjack can be addictive. It is possible to lose the full amount at risk.

A small theoretical percentage can still be accompanied by large losses in a single session. Doubling and splitting can increase the amount exposed per round. Side bets may offer rare large prizes but have a separate, often higher, house edge. Playing more hands creates more chances for gains and losses and increases financial exposure at an unchanged amount per hand. Chasing losses is a warning sign. [Onlinekasino](https://www.spelinspektionen.se/spelare/spelform/onlinekasino) · [Stödlinjen för spelare och anhöriga](https://stodlinjen.se/) · [Grinstead & Snell, Introduction to Probability](https://math.dartmouth.edu/~prob/prob/OLD/prob.pdf) · [Perfect Pairs](https://wizardofodds.com/games/blackjack/side-bets/perfect-pairs/) · [21+3 Blackjack Side Bet](https://wizardofodds.com/games/blackjack/side-bets/21plus3/)

A pure demo uses virtual chips without deposits or cash withdrawals. Real-money play affects the balance and wins may be subject to settlement and withdrawal conditions. Check whether a demo uses the same deck count, shuffling, payout and special rules as the product being described. The British regulator’s RTS 6 requires equivalent probabilities for corresponding free and money games within its own scope. An individual demo still needs to be assessed on its own merits, and RTS 6 applies in the British market. [RTS 6 – Result determination for play-for-free games](https://www.gamblingcommission.gov.uk/standards/remote-gambling-and-software-technical-standards/rts-6-result-determination-for-play-for-free-games) · [Onlinekasino](https://www.spelinspektionen.se/spelare/spelform/onlinekasino) · [How to Play Classic Blackjack](https://www.pokerstars.com/casino/how-to-play/blackjack/classic/) · [Blackjack X](https://www.pragmaticplay.com/en/live-casino/blackjack-x/)

Swedish licensing and age. Commercial online gambling for money is covered by Sweden’s licensing system. Check the website address and licensee in the Swedish Gambling Authority’s register. Licensed gambling has a minimum age of 18. Swedish licensees must register and verify identity where a player account is required, and keep relevant rules and chances of winning easy to access. [Spellag (2018:1138)](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/spellag-20181138_sfs-2018-1138/) · [Onlinekasino](https://www.spelinspektionen.se/spelare/spelform/onlinekasino) · [Licensregister](https://www.spelinspektionen.se/licens-o-tillstand/licensregister/)

Limits and duty of care. Online gambling requires daily, weekly and monthly deposit limits. A decrease applies immediately and an increase may take effect no sooner than 72 hours later. The operator must monitor gambling behaviour and act to counter excessive gambling. Self-assessment and self-exclusion must be available. Online casinos must also offer immediate 24-hour exclusion with the licensee. [Spellag (2018:1138)](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/spellag-20181138_sfs-2018-1138/) · [Onlinekasino](https://www.spelinspektionen.se/spelare/spelform/onlinekasino) · [Höjning av insättningsgräns](https://www.spelinspektionen.se/lagar-regler/rattsliga-stallningstaganden/hojning-av-insattningsgrans/) · [Avstängning](https://www.spelinspektionen.se/spelare/avstangning/)

Spelpaus covers gambling that requires registration with a Swedish licensee. Available periods are 10 days, 1, 3 or 6 months, or indefinitely. An indefinite exclusion can be ended no sooner than after 12 months. Stödlinjen offers free and anonymous support for people who gamble and those close to them, via chat or on 020-81 91 00. [Så här fungerar det](https://www.spelpaus.se/sa-har-fungerar-det/) · [Avstängning](https://www.spelinspektionen.se/spelare/avstangning/) · [Stödlinjen för spelare och anhöriga](https://stodlinjen.se/) · [Om Stödlinjen](https://stodlinjen.se/om-oss)

For a dispute about settlement, contact the operator and document the table rules, timing and game history. Sweden’s National Board for Consumer Disputes can hear individual disputes if its conditions are met. The Swedish Gambling Authority oversees licence compliance. Commercial gambling communications are subject to moderation, clear age information and details of a support organisation under the Gambling Act and Swedish Consumer Agency guidance. [Har du problem med en spelaktör?](https://www.spelinspektionen.se/spelare/vart-ska-jag-anmala/) · [Spellag (2018:1138)](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/spellag-20181138_sfs-2018-1138/) · [Spel om pengar – regler för företag](https://www.konsumentverket.se/marknadsratt-foretag/spel-om-pengar-regler-for-foretag/)

## Source register

All sources were checked on 11 December 2026.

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
