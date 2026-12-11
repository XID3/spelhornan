// 0.7.1: data-driven affiliate prototype for licensed operators only.
// Source receipt date, not independent verification.
const dataCheckedAt = '2026-12-10';

const operatorRegistry = [
  {
    id: 'leovegas',
    name: 'LeoVegas',
    url: 'https://www.leovegas.com/sv-se/',
    offerUrl: 'https://www.leovegas.com/sv-se/', // replace with affiliate link later
    logo: 'assets/brands/leovegas.webp',
    licenseHolder: 'Roar Vegas Ltd',
    licenseNumber: '23Si808',
    launchDate: '2023-11-28',
    payments: 'Trustly & Swish',
    support: 'Live Chat & Email · 24/7',
    apps: 'Android · iOS',
    slots: 'ca 2 606',
    liveGames: 'ca 560',
    sportsbookProvider: 'Tiger',
    liveStreaming: 'Ja',
    summary: {
      sv: 'Svensklicensierat spelbolag med stort casinoutbud, live casino och sport.',
      en: 'Licensed Swedish operator with a large casino selection, live casino and sports betting.'
    },
    highlights: {
      sv: ['Odds Boosts', 'Flex Combi', 'Partial Cash Out', 'Live Streaming'],
      en: ['Odds Boosts', 'Flex Combi', 'Partial Cash Out', 'Live Streaming']
    },
    source: 'Affiliateunderlag · LeoVegas Sweden',
    checked: dataCheckedAt,
    verified: false, supplied: true
  },
  {
    id: 'betmgm',
    name: 'BetMGM',
    url: 'https://www.betmgm.se/',
    offerUrl: 'https://www.betmgm.se/', // replace with affiliate link later
    logo: 'assets/brands/betmgm.webp',
    licenseHolder: 'MGMNordic Limited',
    licenseNumber: '24Si1633',
    launchDate: '2024-10-16',
    payments: 'Trustly & Swish',
    support: 'Live Chat & Email · 24/7',
    apps: 'Android · iOS',
    slots: 'ej angivet',
    liveGames: 'ej angivet',
    sportsbookProvider: 'Tiger',
    liveStreaming: 'Ja',
    summary: {
      sv: 'Kombinerar casino, live casino och sport med MGM-profilerade spel och jackpots.',
      en: 'Combines casino, live casino and sports with MGM-branded games and jackpots.'
    },
    highlights: {
      sv: ['Super Swedes', 'Live från Las Vegas', 'MGM Jackpot', 'Live Streaming'],
      en: ['Super Swedes', 'Live from Las Vegas', 'MGM Jackpot', 'Live Streaming']
    },
    source: 'Affiliateunderlag · BetMGM Sweden',
    checked: dataCheckedAt,
    verified: false, supplied: true
  },
  {
    id: 'expekt',
    name: 'Expekt',
    url: 'https://www.expekt.se/',
    offerUrl: 'https://www.expekt.se/', // replace with affiliate link later
    logo: 'assets/brands/expekt.webp',
    licenseHolder: 'LeoEx Ltd',
    licenseNumber: '23Si807',
    launchDate: '2023-12-05',
    payments: 'Trustly & Swish',
    support: 'Live Chat & Email · 24/7',
    apps: 'Android · iOS',
    slots: 'ca 1 641',
    liveGames: 'ca 450',
    sportsbookProvider: 'Tiger',
    liveStreaming: 'Ja',
    summary: {
      sv: 'Sporttung aktör med konkurrenskraftiga odds, Expekt Specials och komplett casinosektion.',
      en: 'Sports-focused operator with competitive odds, Expekt Specials and a full casino section.'
    },
    highlights: {
      sv: ['Expekt Specials', 'Guldtimmen', 'Expekt Jackpot', 'Boostade odds'],
      en: ['Expekt Specials', 'Golden Hour', 'Expekt Jackpot', 'Boosted odds']
    },
    source: 'Affiliateunderlag · Expekt Sweden',
    checked: dataCheckedAt,
    verified: false, supplied: true
  },
  {
    id: 'gogo',
    name: 'GoGoCasino',
    url: 'https://www.gogocasino.com/sv-se/',
    offerUrl: 'https://www.gogocasino.com/sv-se/', // replace with affiliate link later
    logo: 'assets/brands/gogo.webp',
    licenseHolder: 'Gazelle Co. Limited',
    licenseNumber: '23Si809',
    launchDate: '2023-10-31',
    payments: 'Trustly & Swish',
    support: 'Live Chat & Email · 24/7',
    apps: 'Android · iOS',
    slots: 'ca 2 172',
    liveGames: 'ca 450',
    sportsbookProvider: 'Tiger',
    liveStreaming: 'Ej angivet',
    summary: {
      sv: 'Snabb onboarding, brett casinoutbud och kombination av casino, live casino och sport.',
      en: 'Fast onboarding, broad casino content and a combination of casino, live casino and sports.'
    },
    highlights: {
      sv: ['GoGoJackpot', 'Snabba uttag', 'GoGo Boost', 'Partial Cash Out'],
      en: ['GoGoJackpot', 'Fast withdrawals', 'GoGo Boost', 'Partial Cash Out']
    },
    source: 'Affiliateunderlag · GoGoCasino Sweden',
    checked: dataCheckedAt,
    verified: false, supplied: true
  }
];

const offerRegistry = [
  {
    id: 'leovegas-casino', operatorId: 'leovegas', category: 'valkomst', type: 'casino', featured: true,
    title: { sv: "Upp till 4 000 kr + 100 gratisspins på Huff N' Puff CollectR 2.", en: "Up to 4,000 SEK + 100 free spins on Huff N' Puff CollectR 2." },
    amount: { sv: 'Upp till 4 000 kr + 100 gratisspins', en: 'Up to 4,000 SEK + 100 free spins' },
    minDeposit: '100 kr', wagering: '10x', validity: { sv: '60 dagar', en: '60 days' },
    restrictions: { sv: 'Gäller nya spelare vid första insättningen.', en: 'For new players on their first deposit.' },
    source: 'Affiliateunderlag · LeoVegas casino', checked: dataCheckedAt,
    compliance: {
      sv: '18+. Gäller nya spelare vid första insättningen min. 100 kr (bonus upp till 4000 kr). 10x omsättningskrav. Få sedan bonuspengar och 100 gratisspins i Huff N\' Puff CollectR 2. Giltigt i 60 dagar. Regler & villkor gäller. Stödlinjen.se. Spela ansvarsfullt.',
      en: '18+. New players only. First deposit min. 100 SEK. 10x wagering. Bonus up to 4,000 SEK plus 100 free spins on Huff N\' Puff CollectR 2. Valid for 60 days. Terms apply. Play responsibly.'
    },
    verified: false, supplied: true
  },
  {
    id: 'leovegas-live', operatorId: 'leovegas', category: 'valkomst', type: 'live', featured: false,
    title: { sv: 'Upp till 4 000 kr i bonus + 100 kr gratismarker på XXXtreme Lightning Roulette.', en: 'Up to 4,000 SEK bonus + 100 SEK reward games on XXXtreme Lightning Roulette.' },
    amount: { sv: 'Upp till 4 000 kr + 100 kr gratismarker', en: 'Up to 4,000 SEK + 100 SEK reward games' },
    minDeposit: '100 kr', wagering: '35x', validity: { sv: '60 dagar', en: '60 days' },
    restrictions: { sv: 'Gäller nya spelare vid första insättningen.', en: 'For new players on their first deposit.' },
    source: 'Affiliateunderlag · LeoVegas live casino', checked: dataCheckedAt,
    compliance: {
      sv: '18+. Gäller nya spelare vid första insättningen. 100% bonus på din första insättning upp till 4000 kr. 35x omsättningskrav på insättningen innan bonuspengar och 100 kr gratismarker i XXXtreme Lightning Roulette krediteras. Giltigt i 60 dagar. Regler & villkor gäller. stodlinjen.se - spelpaus.se. Spela ansvarsfullt.',
      en: '18+. New players only. 100% first deposit bonus up to 4,000 SEK. 35x wagering on deposit before bonus funds and 100 SEK reward games on XXXtreme Lightning Roulette are credited. Valid for 60 days. Terms apply. Play responsibly.'
    },
    verified: false, supplied: true
  },
  {
    id: 'leovegas-sports', operatorId: 'leovegas', category: 'valkomst', type: 'sports', featured: false,
    title: { sv: 'Få upp till 600 kr i välkomstbonus.', en: 'Get up to 600 SEK in welcome bonus.' },
    amount: { sv: 'Upp till 600 kr', en: 'Up to 600 SEK' },
    minDeposit: '100 kr', wagering: '6x', validity: { sv: '60 dagar', en: '60 days' },
    restrictions: { sv: 'Minst 1,80 i odds.', en: 'Minimum odds 1.80.' },
    source: 'Affiliateunderlag · LeoVegas sportsbook', checked: dataCheckedAt,
    compliance: {
      sv: '18+. Endast nya spelare. Min. insättning 100 kr. 6x omsättningskrav. 100% bonus upp till 600 kr. Min. 1,80 odds. Giltigt i 60 dagar från att villkor uppfylls. Villkor gäller. Spela ansvarsfullt. stodlinjen.se - spelpaus.se.',
      en: '18+. New players only. Minimum deposit 100 SEK. 6x wagering. 100% bonus up to 600 SEK. Min odds 1.80. Valid for 60 days from qualification. Terms apply. Play responsibly.'
    },
    verified: false, supplied: true
  },
  {
    id: 'leovegas-mixed', operatorId: 'leovegas', category: 'valkomst', type: 'mixed', featured: false,
    title: { sv: 'Sportbonus upp till 300 kr + 50 gratisspins på Pirots 5.', en: 'Sports bonus up to 300 SEK + 50 free spins on Pirots 5.' },
    amount: { sv: 'Upp till 300 kr + 50 gratisspins', en: 'Up to 300 SEK + 50 free spins' },
    minDeposit: '100 kr', wagering: '3x', validity: { sv: '60 dagar', en: '60 days' },
    restrictions: { sv: 'Minst 1,80 i odds.', en: 'Minimum odds 1.80.' },
    source: 'Affiliateunderlag · LeoVegas mixed offer', checked: dataCheckedAt,
    compliance: {
      sv: '18+. Endast nya spelare. Min. 1,80 odds. 100 kr min. insättning. 3x omsättningskrav. 100% insättningsbonus upp till 300 kr + 50 gratisspins. Giltigt i 60 dagar från att villkor uppfylls. Regler & villkor gäller. stodlinjen.se - spelpaus.se. Spela ansvarsfullt.',
      en: '18+. New players only. Minimum odds 1.80. Min deposit 100 SEK. 3x wagering. 100% deposit bonus up to 300 SEK + 50 free spins. Valid for 60 days from qualification. Terms apply. Play responsibly.'
    },
    verified: false, supplied: true
  },

  {
    id: 'betmgm-casino', operatorId: 'betmgm', category: 'valkomst', type: 'casino', featured: true,
    title: { sv: 'Få 100% bonus upp till 4 000 kr + 200 gratisspins på Pirots 5.', en: 'Get 100% up to 4,000 SEK + 200 free spins on Pirots 5.' },
    amount: { sv: 'Upp till 4 000 kr + 200 gratisspins', en: 'Up to 4,000 SEK + 200 free spins' },
    minDeposit: '100 kr', wagering: '20x', validity: { sv: '60 dagar', en: '60 days' },
    restrictions: { sv: 'Endast nya spelare.', en: 'New players only.' },
    source: 'Affiliateunderlag · BetMGM casino', checked: dataCheckedAt,
    compliance: {
      sv: '18+. Endast nya spelare. 100% insättningsbonus upp till 4000 kr + 200 gratisspins i Pirots 5. Min insättning 100 kr. Omsättningskrav 20x i casinot. Giltigt i 60 dagar. Regler & villkor gäller. Stödlinjen.se. Spela ansvarsfullt.',
      en: '18+. New players only. 100% deposit bonus up to 4,000 SEK + 200 free spins on Pirots 5. Min deposit 100 SEK. 20x casino wagering. Valid for 60 days. Terms apply. Play responsibly.'
    },
    verified: false, supplied: true
  },
  {
    id: 'betmgm-live', operatorId: 'betmgm', category: 'valkomst', type: 'live', featured: false,
    title: { sv: '100% bonus upp till 4 000 kr + 100 kr gratismarker på XXXtreme Lightning Roulette.', en: '100% bonus up to 4,000 SEK + 100 SEK reward games on XXXtreme Lightning Roulette.' },
    amount: { sv: 'Upp till 4 000 kr + 100 kr gratismarker', en: 'Up to 4,000 SEK + 100 SEK reward games' },
    minDeposit: '100 kr', wagering: '30x', validity: { sv: '60 dagar', en: '60 days' },
    restrictions: { sv: 'Endast nya spelare.', en: 'New players only.' },
    source: 'Affiliateunderlag · BetMGM live casino', checked: dataCheckedAt,
    compliance: {
      sv: '18+. Gäller nya spelare vid första insättningen. Min insättning 100 kr. 30x omsättningskrav. Erbjudandet giltigt i 60 dagar. Regler & villkor gäller. stodlinjen.se - spelpaus.se. Spela ansvarsfullt.',
      en: '18+. New players only on first deposit. Min deposit 100 SEK. 30x wagering. Offer valid for 60 days. Terms apply. Play responsibly.'
    },
    verified: false, supplied: true
  },
  {
    id: 'betmgm-sports', operatorId: 'betmgm', category: 'valkomst', type: 'sports', featured: false,
    title: { sv: 'Få upp till 1 000 kr + MGM-Tipset för 64 kr.', en: 'Get up to 1,000 SEK cash bonus + 64 SEK on MGM-Tipset.' },
    amount: { sv: 'Upp till 1 000 kr + 64 kr MGM-Tipset', en: 'Up to 1,000 SEK + 64 SEK MGM-Tipset' },
    minDeposit: '100 kr', wagering: '10x', validity: { sv: '60 dagar', en: '60 days' },
    restrictions: { sv: 'Minst 1,80 i odds.', en: 'Minimum odds 1.80.' },
    source: 'Affiliateunderlag · BetMGM sportsbook', checked: dataCheckedAt,
    compliance: {
      sv: '18+. Endast nya spelare. Min. 1,80 odds. 100 kr min. insättning. 10x omsättningskrav. 100% insättningsbonus upp till 1 000 kr + 64 kr på MGM-Tipset. Giltigt i 60 dagar från att villkor uppfylls. Regler & villkor gäller. Stodlinjen.se - spelpaus.se. Spela ansvarsfullt.',
      en: '18+. New players only. Min odds 1.80. Min deposit 100 SEK. 10x wagering. 100% deposit bonus up to 1,000 SEK + 64 SEK on MGM-Tipset. Valid for 60 days from qualification. Terms apply. Play responsibly.'
    },
    verified: false, supplied: true
  },
  {
    id: 'betmgm-mixed', operatorId: 'betmgm', category: 'valkomst', type: 'mixed', featured: false,
    title: { sv: 'Få upp till 500 kr + 50 gratisspins på Pirots 5.', en: 'Get up to 500 SEK + 50 free spins on Pirots 5.' },
    amount: { sv: 'Upp till 500 kr + 50 gratisspins', en: 'Up to 500 SEK + 50 free spins' },
    minDeposit: '100 kr', wagering: '5x', validity: { sv: '60 dagar', en: '60 days' },
    restrictions: { sv: 'Minst 1,80 i odds.', en: 'Minimum odds 1.80.' },
    source: 'Affiliateunderlag · BetMGM mixed offer', checked: dataCheckedAt,
    compliance: {
      sv: '18+. Endast nya spelare. Min. 1,80 odds. 100 kr min. insättning. 5x omsättningskrav. 100% insättningsbonus upp till 500 kr + 50 gratisspins. Giltigt i 60 dagar från att villkor uppfylls. Regler & villkor gäller. stodlinjen.se - spelpaus.se. Spela ansvarsfullt.',
      en: '18+. New players only. Min odds 1.80. Min deposit 100 SEK. 5x wagering. 100% deposit bonus up to 500 SEK + 50 free spins. Valid for 60 days from qualification. Terms apply. Play responsibly.'
    },
    verified: false, supplied: true
  },

  {
    id: 'expekt-casino', operatorId: 'expekt', category: 'valkomst', type: 'casino', featured: true,
    title: { sv: 'Upp till 3 000 kr + 100 gratisspins på Gold Blitz Infinite.', en: 'Get up to 3,000 SEK + 100 free spins on Gold Blitz Infinite.' },
    amount: { sv: 'Upp till 3 000 kr + 100 gratisspins', en: 'Up to 3,000 SEK + 100 free spins' },
    minDeposit: '100 kr', wagering: '20x', validity: { sv: '60 dagar', en: '60 days' },
    restrictions: { sv: 'Gäller nya spelare vid första insättningen.', en: 'New players on first deposit.' },
    source: 'Affiliateunderlag · Expekt casino', checked: dataCheckedAt,
    compliance: {
      sv: '18+. Gäller nya spelare vid första insättningen. 100% matchad bonus. 20x omsättningskrav. Min. insättning 100 kr. Gratisspinsen giltiga på Gold Blitz Infinite. Giltigt i 60 dagar. Regler & villkor gäller. stodlinjen.se - spelpaus.se. Spela ansvarsfullt.',
      en: '18+. New players only on first deposit. 100% matched bonus. 20x wagering. Min deposit 100 SEK. Free spins valid on Gold Blitz Infinite. Valid for 60 days. Terms apply. Play responsibly.'
    },
    verified: false, supplied: true
  },
  {
    id: 'expekt-live', operatorId: 'expekt', category: 'valkomst', type: 'live', featured: false,
    title: { sv: 'Få upp till 3 000 kr och 100 kr i gratismarker på Ice Fishing.', en: 'Get up to 3,000 SEK and 100 SEK reward game on Ice Fishing.' },
    amount: { sv: 'Upp till 3 000 kr + 100 kr gratismarker', en: 'Up to 3,000 SEK + 100 SEK reward game' },
    minDeposit: '100 kr', wagering: '30x', validity: { sv: '60 dagar', en: '60 days' },
    restrictions: { sv: 'Gäller nya spelare vid första insättningen.', en: 'New players on first deposit.' },
    source: 'Affiliateunderlag · Expekt live casino', checked: dataCheckedAt,
    compliance: {
      sv: '18+. Gäller nya spelare vid första insättningen. 100% matchad bonus. 30x omsättningskrav. Min. insättning 100 kr. 100 gratismarker giltiga på Ice Fishing. Giltigt i 60 dagar. Regler & villkor gäller. Stodlinjen.se - spelpaus.se. Spela ansvarsfullt.',
      en: '18+. New players only on first deposit. 100% matched bonus. 30x wagering. Min deposit 100 SEK. 100 reward games valid on Ice Fishing. Valid for 60 days. Terms apply. Play responsibly.'
    },
    verified: false, supplied: true
  },
  {
    id: 'expekt-sports', operatorId: 'expekt', category: 'valkomst', type: 'sports', featured: false,
    title: { sv: 'Få upp till 1 500 kr + 64 kr på Expekt-Tipset.', en: 'Get up to 1,500 SEK + 64 SEK on Expekt-Tipset.' },
    amount: { sv: 'Upp till 1 500 kr + 64 kr Expekt-Tipset', en: 'Up to 1,500 SEK + 64 SEK Expekt-Tipset' },
    minDeposit: '100 kr', wagering: '15x', validity: { sv: '90 dagar', en: '90 days' },
    restrictions: { sv: 'Minst 1,80 i odds.', en: 'Minimum odds 1.80.' },
    source: 'Affiliateunderlag · Expekt sportsbook', checked: dataCheckedAt,
    compliance: {
      sv: '18+. Endast nya spelare. Min. insättning 100 kr. 15x omsättningskrav på insättning. 100% bonus upp till 1 500 kr + 64 kr på Expekt-Tipset. Min. 1,80 odds. Giltigt i 90 dagar från att villkor uppfylls. Regler & villkor gäller. Stodlinjen.se - spelpaus.se. Spela ansvarsfullt.',
      en: '18+. New players only. Min deposit 100 SEK. 15x wagering on deposit. 100% bonus up to 1,500 SEK + 64 SEK on Expekt-Tipset. Min odds 1.80. Valid for 90 days from qualification. Terms apply. Play responsibly.'
    },
    verified: false, supplied: true
  },
  {
    id: 'expekt-mixed', operatorId: 'expekt', category: 'valkomst', type: 'mixed', featured: false,
    title: { sv: 'Upp till 700 kr sportbonus + 50 gratisspins till nya spelare.', en: 'Get up to 700 SEK sports bonus + 50 free spins.' },
    amount: { sv: 'Upp till 700 kr + 50 gratisspins', en: 'Up to 700 SEK + 50 free spins' },
    minDeposit: '100 kr', wagering: '7x', validity: { sv: '60 dagar', en: '60 days' },
    restrictions: { sv: 'Minst 1,80 i odds.', en: 'Minimum odds 1.80.' },
    source: 'Affiliateunderlag · Expekt mixed offer', checked: dataCheckedAt,
    compliance: {
      sv: '18+. Endast nya spelare. Min. 1,80 odds. 100 kr min. insättning. 7x omsättningskrav. 100% insättningsbonus upp till 700 kr + 50 gratisspins. Giltigt i 60 dagar från att villkor uppfylls. Regler & villkor gäller. stodlinjen.se - spelpaus.se. Spela ansvarsfullt.',
      en: '18+. New players only. Min odds 1.80. Min deposit 100 SEK. 7x wagering. 100% deposit bonus up to 700 SEK + 50 free spins. Valid for 60 days from qualification. Terms apply. Play responsibly.'
    },
    verified: false, supplied: true
  },

  {
    id: 'gogo-casino', operatorId: 'gogo', category: 'valkomst', type: 'casino', featured: false,
    title: { sv: 'Upp till 3 000 kr + 150 gratisspins på Le Gift Grabber.', en: 'Bonus up to 3,000 SEK + 150 free spins on Le Gift Grabber.' },
    amount: { sv: 'Upp till 3 000 kr + 150 gratisspins', en: 'Up to 3,000 SEK + 150 free spins' },
    minDeposit: '100 kr', wagering: '15x', validity: { sv: '60 dagar', en: '60 days' },
    restrictions: { sv: 'Endast nya spelare.', en: 'New players only.' },
    source: 'Affiliateunderlag · GoGoCasino casino', checked: dataCheckedAt,
    compliance: {
      sv: '18+. Endast nya spelare. 100% insättningsbonus upp till 3000 kr + 150 gratisspins i Le Gift Grabber. Min insättning 100 kr. Omsättningskrav 15x i casinot. Giltigt i 60 dagar. Regler & villkor gäller. Stödlinjen.se - spelpaus.se. Spela ansvarsfullt.',
      en: '18+. New players only. 100% deposit bonus up to 3,000 SEK + 150 free spins on Le Gift Grabber. Min deposit 100 SEK. 15x casino wagering. Valid for 60 days. Terms apply. Play responsibly.'
    },
    verified: false, supplied: true
  },
  {
    id: 'gogo-live', operatorId: 'gogo', category: 'valkomst', type: 'live', featured: false,
    title: { sv: 'Få 100% bonus upp till 3 000 kronor.', en: 'Get a 100% bonus up to 3,000 SEK.' },
    amount: { sv: 'Upp till 3 000 kr', en: 'Up to 3,000 SEK' },
    minDeposit: '100 kr', wagering: '30x', validity: { sv: '60 dagar', en: '60 days' },
    restrictions: { sv: 'Ev. vinster är riktiga pengar.', en: 'Possible winnings are real money.' },
    source: 'Affiliateunderlag · GoGoCasino live casino', checked: dataCheckedAt,
    compliance: {
      sv: '18+. Gäller nya spelare vid första insättningen. 30x omsättningskrav. Min insättning 100 kr. Eventuella vinster är riktiga pengar. Erbjudandet är giltigt i 60 dagar. Regler & villkor gäller. stodlinjen.se - spelpaus.se. Spela ansvarsfullt.',
      en: '18+. New players only on first deposit. 30x wagering. Min deposit 100 SEK. Possible winnings are real money. Offer valid for 60 days. Terms apply. Play responsibly.'
    },
    verified: false, supplied: true
  },
  {
    id: 'gogo-sports', operatorId: 'gogo', category: 'valkomst', type: 'sports', featured: false,
    title: { sv: 'Få ett gratisspel värt 100 kr.', en: 'Get a free bet worth 100 SEK.' },
    amount: { sv: '100 kr gratisspel', en: '100 SEK free bet' },
    minDeposit: '100 kr', wagering: { sv: 'Inget', en: 'None' }, validity: { sv: '60 dagar', en: '60 days' },
    restrictions: { sv: 'Kvalificerande spel på min. 100 kr och min. odds 1,80.', en: 'Qualifying bet min. 100 SEK and min. odds 1.80.' },
    source: 'Affiliateunderlag · GoGoCasino sportsbook', checked: dataCheckedAt,
    compliance: {
      sv: '18+. Endast nya spelare. Gratisspel på 100 kr vid kvalificerande spel på min. 100 kr och min. 1,80 odds. Giltigt i 60 dagar. Regler & villkor gäller. Stödlinjen.se - spelpaus.se. Spela ansvarsfullt.',
      en: '18+. New players only. 100 SEK free bet after a qualifying bet of at least 100 SEK at minimum odds 1.80. Valid for 60 days. Terms apply. Play responsibly.'
    },
    verified: false, supplied: true
  }
];

const registerLabels65 = {
  sv: {
    search: 'Sök spelbolag eller licenshavare',
    all: 'Alla erbjudanden',
    casino: 'Casino',
    live: 'Live casino',
    sports: 'Sportsbetting',
    mixed: 'Kombinerat',
    emptyWelcome: 'Inga välkomsterbjudanden är inlagda ännu.',
    emptyOther: 'Inga övriga erbjudanden är inlagda ännu.',
    details: 'Villkor enligt underlaget',
    amount: 'Erbjudande',
    wagering: 'Omsättningskrav',
    validity: 'Giltighetstid',
    minDeposit: 'Minsta insättning',
    restrictions: 'Begränsningar',
    checked: 'Underlag daterat',
    source: 'Källa',
    fullTerms: 'Viktiga villkor',
    visit: 'Besök spelbolaget',
    bonuses: 'Se alla bonusar',
    ad: 'Reklam',
    swedishLicense: 'Svensk licens',
    openOffer: 'Gå till bonusar',
    goCasino: 'Gå till casino'
  },
  en: {
    search: 'Search operator or licence holder',
    all: 'All offers',
    casino: 'Casino',
    live: 'Live casino',
    sports: 'Sportsbook',
    mixed: 'Mixed',
    emptyWelcome: 'No welcome offers have been added yet.',
    emptyOther: 'No other offers have been added yet.',
    details: 'Terms from supplied material',
    amount: 'Offer',
    wagering: 'Wagering requirements',
    validity: 'Validity',
    minDeposit: 'Minimum deposit',
    restrictions: 'Restrictions',
    checked: 'Material dated',
    source: 'Source',
    fullTerms: 'Key terms',
    visit: 'Visit operator',
    bonuses: 'View all bonuses',
    ad: 'Advertisement',
    swedishLicense: 'Swedish licence',
    openOffer: 'Go to bonuses',
    goCasino: 'Go to casino'
  }
};

const operatorLabels65 = {
  sv: {
    visit: 'Besök spelbolaget',
    bonuses: 'Bonusar',
    license: 'Licensnummer',
    holder: 'Licenshavare',
    launched: 'Lanserad',
    slots: 'Spelautomater',
    liveGames: 'Live casino',
    payments: 'Betalningar',
    support: 'Support',
    apps: 'Appar',
    sportsbook: 'Sportsbetting',
    liveStreaming: 'Live streaming',
    ad: 'Reklam',
    swedishLicense: 'Svensk licens',
    aboutOffers: 'Välkomsterbjudanden',
    operatorInfo: 'Spelbolagsinfo'
  },
  en: {
    visit: 'Visit operator',
    bonuses: 'Bonuses',
    license: 'Licence number',
    holder: 'Licence holder',
    launched: 'Launch date',
    slots: 'Slots',
    liveGames: 'Live casino',
    payments: 'Payments',
    support: 'Support',
    apps: 'Apps',
    sportsbook: 'Sportsbook',
    liveStreaming: 'Live streaming',
    ad: 'Advertisement',
    swedishLicense: 'Swedish licence',
    aboutOffers: 'Welcome offers',
    operatorInfo: 'Operator info'
  }
};

function pickLang(v){
  return v && typeof v === 'object' && !Array.isArray(v) ? (v[lang] ?? v.sv ?? v.en ?? '') : (v ?? '');
}
function byId(id){ return operatorRegistry.find(o => o.id === id); }
function offerLink(offer){ const operator=byId(offer.operatorId); return offer.offerUrl || operator?.offerUrl || operator?.url || '#'; }
function escapeHtml(str=''){ return String(str).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch])); }
function externalAttrs(){ return 'target="_blank" rel="nofollow sponsored noopener"'; }
function offerTypeLabel(type){ const l=registerLabels65[lang]; return l[type] || type; }
function shortResponsibleText(){ return lang==='sv' ? '18+ · Spela ansvarsfullt · stödlinjen.se · spelpaus.se' : '18+ · Play responsibly · stodlinjen.se · spelpaus.se'; }

function drawHome65(){
  const host=document.querySelector('#home-offers65');
  if(!host) return;
  const labels=registerLabels65[lang];
  const featured=offerRegistry.filter(o=>o.supplied && o.featured).slice(0,3);
  host.innerHTML = featured.map(offer => {
    const operator=byId(offer.operatorId);
    return `
      <article class="offer-placeholder offer-card65">
        <div class="offer-adtag65">${lang==='sv'?'Reklam':'Advertisement'}</div>
        <div class="offer-logo offer-visual65"><img alt="${escapeHtml(operator.name)}" src="${escapeHtml(operator.logo)}"></div>
        <div class="offer-details">
          <div class="offer-badges65"><span class="offer-pill65">${escapeHtml(offerTypeLabel(offer.type))}</span></div>
          <h3>${escapeHtml(operator.name)}</h3>
          <p class="offer-status">${lang==='sv'?'Inskickat underlag – aktualitet ej verifierad':'Supplied material – current terms not verified'}</p><p class="offer-copy65">${escapeHtml(pickLang(offer.title))}</p>
          <dl>
            <div><dt>${labels.amount}</dt><dd>${escapeHtml(pickLang(offer.amount))}</dd></div>
            <div><dt>${labels.wagering}</dt><dd>${escapeHtml(pickLang(offer.wagering))}</dd></div>
            <div><dt>${labels.minDeposit}</dt><dd>${escapeHtml(pickLang(offer.minDeposit))}</dd></div>
          </dl>
          <div class="offer-actions65">
            <a class="cta65" href="${escapeHtml(offerLink(offer))}" ${externalAttrs()}>${lang==='sv'?'Hämta bonus':'Claim bonus'}</a>
            <a class="link65" href="#bonusar">${labels.openOffer}</a>
          </div>
          <p class="offer-status">${escapeHtml(shortResponsibleText())}</p>
        </div>
      </article>`;
  }).join('');
}

function renderRegisterRow65(offer){
  const labels=registerLabels65[lang];
  const operator=byId(offer.operatorId);
  return `
    <article class="register-row65">
      <div class="register-logo65"><img alt="${escapeHtml(operator.name)}" src="${escapeHtml(operator.logo)}"></div>
      <div class="register-body65">
        <div class="row-top65"><span class="ad-badge65">${lang==='sv'?'Reklam':'Advertisement'}</span><span class="row-pill65">${escapeHtml(offerTypeLabel(offer.type))}</span></div>
        <h2>${escapeHtml(operator.name)}</h2>
        <p class="offer-status">${lang==='sv'?'Inskickat underlag – aktualitet ej verifierad':'Supplied material – current terms not verified'}</p><p class="register-intro65">${escapeHtml(pickLang(offer.title))}</p>
        <dl>
          <dt>${labels.amount}</dt><dd>${escapeHtml(pickLang(offer.amount))}</dd>
          <dt>${labels.wagering}</dt><dd>${escapeHtml(pickLang(offer.wagering))}</dd>
          <dt>${labels.minDeposit}</dt><dd>${escapeHtml(pickLang(offer.minDeposit))}</dd>
          <dt>${labels.validity}</dt><dd>${escapeHtml(pickLang(offer.validity))}</dd>
        </dl>
        <div class="register-primary-action65">
          <a class="cta65 cta65-large" href="${escapeHtml(offerLink(offer))}" ${externalAttrs()}>${lang==='sv'?'Hämta bonus':'Claim bonus'}</a>
        </div>
        <details>
          <summary>${lang==='sv'?'Visa mer – villkor':'Show more – terms'}</summary>
          <dl class="register-extra65">
            <dt>${labels.restrictions}</dt><dd>${escapeHtml(pickLang(offer.restrictions))}</dd>
            <dt>${labels.fullTerms}</dt><dd>${escapeHtml(pickLang(offer.compliance))}</dd>
            <dt>${labels.checked}</dt><dd>${escapeHtml(pickLang(offer.checked))}</dd>
            <dt>${labels.source}</dt><dd>${escapeHtml(offer.source)}</dd>
          </dl>
          <div class="register-actions65">
            <a class="link65" href="#casinon/svenska">${operatorLabels65[lang].operatorInfo}</a>
          </div>
        </details>
      </div>
    </article>`;
}

function drawRegisters65(){
  document.querySelectorAll('[data-register]').forEach(host => {
    const labels=registerLabels65[lang];
    const currentQuery=host.querySelector('input')?.value || '';
    const currentType=host.querySelector('select')?.value || 'all';
    host.replaceChildren();

    const controls=document.createElement('div');
    controls.className='register-controls65';
    const input=document.createElement('input');
    input.type='search';
    input.placeholder=labels.search;
    input.setAttribute('aria-label',labels.search);
    input.value=currentQuery;
    const select=document.createElement('select');
    select.setAttribute('aria-label',labels.all);
    [['all',labels.all],['casino',labels.casino],['live',labels.live],['sports',labels.sports],['mixed',labels.mixed]].forEach(([value,label])=>select.add(new Option(label,value)));
    select.value=currentType;
    controls.append(input,select);

    const list=document.createElement('div');
    list.className='register-list65';
    list.setAttribute('aria-live','polite');
    host.append(controls,list);

    function render(){
      const rows=offerRegistry
        .filter(r => r.supplied && r.category === host.dataset.register)
        .filter(r => select.value === 'all' || r.type === select.value)
        .filter(r => {
          const operator=byId(r.operatorId);
          const haystack=`${operator?.name||''} ${operator?.licenseHolder||''} ${pickLang(r.title)} ${pickLang(r.amount)}`.toLowerCase();
          return haystack.includes(input.value.trim().toLowerCase());
        })
        .sort((a,b)=>byId(a.operatorId).name.localeCompare(byId(b.operatorId).name, lang));
      list.innerHTML = rows.length ? rows.map(renderRegisterRow65).join('') : `<p class="empty65">${host.dataset.register==='valkomst'?labels.emptyWelcome:labels.emptyOther}</p>`;
    }

    input.addEventListener('input',render);
    select.addEventListener('change',render);
    render();
  });
}

function renderOperatorCard65(operator){
  const labels=operatorLabels65[lang];
  return `
    <article class="operator-card65">
      <div class="operator-card-top65"><span class="ad-badge65">${lang==='sv'?'Reklam':'Advertisement'}</span></div>
      <div class="operator-head65">
        <div class="operator-logo65"><img alt="${escapeHtml(operator.name)}" src="${escapeHtml(operator.logo)}"></div>
        <div>
          <h3>${escapeHtml(operator.name)}</h3>
          <p>${escapeHtml(pickLang(operator.summary))}</p>
        </div>
      </div>
      <dl class="operator-stats65">
        <dt>${labels.holder}</dt><dd>${escapeHtml(operator.licenseHolder)}</dd>
        <dt>${labels.license}</dt><dd>${escapeHtml(operator.licenseNumber)}</dd>
        <dt>${labels.launched}</dt><dd>${escapeHtml(operator.launchDate)}</dd>
        <dt>${labels.slots}</dt><dd>${escapeHtml(operator.slots)}</dd>
        <dt>${labels.liveGames}</dt><dd>${escapeHtml(operator.liveGames)}</dd>
        <dt>${labels.sportsbook}</dt><dd>${escapeHtml(operator.sportsbookProvider)}</dd>
        <dt>${labels.payments}</dt><dd>${escapeHtml(operator.payments)}</dd>
        <dt>${labels.support}</dt><dd>${escapeHtml(operator.support)}</dd>
        <dt>${labels.apps}</dt><dd>${escapeHtml(operator.apps)}</dd>
        <dt>${labels.liveStreaming}</dt><dd>${escapeHtml(operator.liveStreaming)}</dd>
      </dl>
      <div class="taglist65">${pickLang(operator.highlights).map(tag=>`<span class="tag65">${escapeHtml(tag)}</span>`).join('')}</div>
      <div class="operator-actions65">
        <a class="cta65" href="${escapeHtml(operator.url)}" ${externalAttrs()}>${lang==='sv'?'Information hos spelbolaget':'Operator information'}</a>
        <a class="link65" href="#bonusar">${labels.aboutOffers}</a>
      </div>
    </article>`;
}

function drawOperatorSections65(){
  const operatorTargets=['casino-operators','betting-operators','sportsbook-operators'];
  operatorTargets.forEach(id=>{
    const host=document.getElementById(id);
    if(host) host.innerHTML = operatorRegistry.filter(o=>o.supplied).map(renderOperatorCard65).join('');
  });
}

function refreshAffiliate65(){
  drawHome65();
  drawRegisters65();
  drawOperatorSections65();
}

refreshAffiliate65();
document.querySelector('#language').addEventListener('click', refreshAffiliate65);
