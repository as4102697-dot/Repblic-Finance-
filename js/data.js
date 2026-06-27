// ══════════════════════════════════════════
//   FINANCE RADAR — SAMPLE DATA
//   Replace with your real RSS/API feeds
// ══════════════════════════════════════════

const SAMPLE_DATA = [
  // ── NEWS ──
  {
    id: 1,
    type: "news",
    desk: "india",
    source: "ET Markets",
    title: "RBI keeps repo rate unchanged at 6.5%; signals cautious stance amid global uncertainty",
    summary: "The Monetary Policy Committee voted 4-2 to hold rates, citing sticky core inflation and global spillover risks from US tariff policy.",
    url: "https://economictimes.indiatimes.com/markets",
    time: "10:42 AM",
    tags: ["RBI", "Monetary Policy", "Rates"],
    image: null
  },
  {
    id: 2,
    type: "news",
    desk: "india",
    source: "Mint",
    title: "Specialty chemicals sector sees revival as China+1 tailwinds return in Q1 FY27",
    summary: "Indian specialty chemicals companies are reporting improved order flows from European and US customers shifting away from Chinese suppliers.",
    url: "https://livemint.com",
    time: "9:15 AM",
    tags: ["Specialty Chemicals", "China+1", "Exports"]
  },
  {
    id: 3,
    type: "news",
    desk: "india",
    source: "Business Standard",
    title: "NBFC sector AUM crosses ₹40 lakh crore; MFI stress remains a key monitorable",
    summary: "Non-banking lenders continue to grow book size but microfinance stress and rising credit costs are compressing net interest margins across smaller players.",
    url: "https://business-standard.com",
    time: "8:55 AM",
    tags: ["NBFC", "AUM", "MFI", "Credit"]
  },
  {
    id: 4,
    type: "news",
    desk: "world",
    source: "Financial Times",
    title: "Fed holds rates; Powell signals two cuts possible in 2026 if inflation cools",
    summary: "The Federal Reserve kept its benchmark rate steady but Chair Powell struck a more dovish tone, opening the door to rate reductions in the second half.",
    url: "https://ft.com",
    time: "8:00 AM",
    tags: ["Fed", "US Rates", "Global Macro"]
  },
  {
    id: 5,
    type: "news",
    desk: "indie",
    source: "Capitalmind",
    title: "Deep dive: Is the Indian paper sector cyclical recovery sustainable or a dead cat bounce?",
    summary: "A detailed look at capacity additions, newsprint pricing, and the long-term impact of digital substitution on domestic paper mills.",
    url: "https://capitalmind.in",
    time: "7:30 AM",
    tags: ["Paper Sector", "Cyclicals", "Kuantum Papers"]
  },
  {
    id: 6,
    type: "news",
    desk: "official",
    source: "SEBI",
    title: "SEBI issues circular on enhanced disclosure norms for SME IPOs",
    summary: "New guidelines require SME issuers to provide three-year audited financials and disclose related-party transactions exceeding 10% of net worth.",
    url: "https://sebi.gov.in",
    time: "6:45 AM",
    tags: ["SEBI", "SME IPO", "Regulation"]
  },

  // ── TELEGRAM ──
  {
    id: 7,
    type: "telegram",
    desk: "indie",
    source: "Tijori Research",
    title: "Privi Speciality Chemicals — Q4 FY26 concall key takeaways: management guiding for 18-20% EBITDA margin recovery in FY27",
    summary: "Management highlighted raw material cost normalization and new capacity utilization ramp-up as key drivers. Citronellol and Menthol volumes expected to grow 25% YoY.",
    url: "https://t.me/tijoriresearch",
    time: "11:30 AM",
    tags: ["Privi Speciality", "Aroma Chemicals", "Concall"]
  },
  {
    id: 8,
    type: "telegram",
    desk: "indie",
    source: "Screener Alerts",
    title: "Manba Finance — Q4 FY26 PAT at ₹28.4 Cr (+14% QoQ); AUM growth moderates to 22% YoY",
    summary: "Two-wheeler NBFC reports stable quarter. Gross NPA inches up to 2.8% from 2.4% in Q3 — key monitorable for FY27 guidance.",
    url: "https://t.me",
    time: "10:00 AM",
    tags: ["Manba Finance", "NBFC", "Results"]
  },
  {
    id: 9,
    type: "telegram",
    desk: "india",
    source: "NSE India",
    title: "F&O ban list update — 26 June 2026: Bandhan Bank, Birlasoft in ban period",
    summary: "SEBI F&O position limit ban list updated for today's trading session.",
    url: "https://t.me/nseindia",
    time: "9:00 AM",
    tags: ["F&O", "NSE", "Derivatives"]
  },
  {
    id: 10,
    type: "telegram",
    desk: "indie",
    source: "Aroma Chem Tracker",
    title: "Oriental Aromatics — Camphor prices stabilize after 3-month correction; margin outlook improving",
    summary: "Spot camphor prices at Rs 280/kg vs trough of Rs 240/kg. Volume recovery from pharma and FMCG customers expected to drive Q1 FY27 beat.",
    url: "https://t.me",
    time: "8:15 AM",
    tags: ["Oriental Aromatics", "Camphor", "Aroma Chemicals"]
  },

  // ── REPORTS ──
  {
    id: 11,
    type: "reports",
    desk: "india",
    source: "Motilal Oswal",
    title: "India Strategy: Nifty target revised to 27,500 — earnings growth to moderate to 12% in FY27",
    summary: "Brokerage cuts FY27 Nifty EPS estimate by 4% citing margin pressure in IT, metals, and consumption sectors. Overweight on BFSI and pharma.",
    url: "https://motilaloswalsecurities.com",
    time: "9:45 AM",
    tags: ["India Strategy", "Nifty", "Earnings"]
  },
  {
    id: 12,
    type: "reports",
    desk: "india",
    source: "Kotak Institutional",
    title: "Specialty Chemicals sector update: Initiating on PI Industries with BUY, TP ₹4,200",
    summary: "Strong CSM pipeline, new agrochemical launches, and pharma CDMO optionality drive a re-rating case. Valuation at 30x FY28E EPS offers 25% upside.",
    url: "https://kotaksecurities.com",
    time: "8:30 AM",
    tags: ["PI Industries", "Specialty Chemicals", "Initiation"]
  },
  {
    id: 13,
    type: "reports",
    desk: "india",
    source: "Nuvama Research",
    title: "NBFC Monthly: Credit growth decelerating; prefer diversified lenders over mono-line MFI",
    summary: "Systemic NBFC credit growth slows to 14% YoY from 22% in FY25. Recommended names: Bajaj Finance, Cholamandalam Investment; avoid MFI-heavy books.",
    url: "https://nuvama.com",
    time: "8:00 AM",
    tags: ["NBFC", "Credit", "Bajaj Finance", "Chola"]
  },

  // ── PAPERS ──
  {
    id: 14,
    type: "papers",
    desk: "world",
    source: "SSRN",
    title: "Price Discovery in Emerging Market Equity Options: Evidence from NSE India",
    summary: "Study finds that options order flow on NSE leads underlying spot prices by 15-30 minutes, with stronger effect around earnings announcements and macro events.",
    url: "https://ssrn.com",
    time: "Yesterday",
    tags: ["Options", "Price Discovery", "NSE", "Academic"]
  },
  {
    id: 15,
    type: "papers",
    desk: "india",
    source: "RBI Working Papers",
    title: "Monetary Policy Transmission in India: Evidence from the MCLR Regime",
    summary: "RBI staff paper finds that rate cuts transmit with a 2-3 quarter lag to bank lending rates, with transmission faster for corporate loans than retail.",
    url: "https://rbi.org.in",
    time: "2 days ago",
    tags: ["RBI", "Monetary Policy", "MCLR", "Transmission"]
  },
  {
    id: 16,
    type: "papers",
    desk: "world",
    source: "NBER",
    title: "Private Equity Returns and the Illiquidity Premium: New Evidence from Asia-Pacific Markets",
    summary: "Paper documents that PE returns in Asia-Pacific exceed public market equivalent by 3.2% annually, with Indian PE funds outperforming regional peers.",
    url: "https://nber.org",
    time: "3 days ago",
    tags: ["Private Equity", "Illiquidity Premium", "Asia", "Returns"]
  },

  // ── YOUTUBE ──
  {
    id: 17,
    type: "youtube",
    desk: "indie",
    source: "Soic Finvest",
    title: "Deep Dive: Bharat Wire Ropes — Can this small cap sustain its steel wire monopoly?",
    summary: "Detailed 45-minute video covering capacity expansion, export potential, and competitive dynamics in the wire rope industry.",
    url: "https://youtube.com",
    time: "Yesterday",
    tags: ["Bharat Wire Ropes", "Small Cap", "Steel"]
  },
  {
    id: 18,
    type: "youtube",
    desk: "official",
    source: "BSE India",
    title: "Investor Education: Understanding IPO Grey Market Premium — What it means and what it doesn't",
    summary: "BSE official explainer video on GMP mechanics, its limitations as a predictive indicator, and SEBI's stance on unofficial channels.",
    url: "https://youtube.com",
    time: "2 days ago",
    tags: ["IPO", "GMP", "Investor Education"]
  },
  {
    id: 19,
    type: "youtube",
    desk: "indie",
    source: "Shankar Nath",
    title: "Globus Spirits vs. United Spirits vs. Radico Khaitan — Who wins the premiumization race?",
    summary: "Side-by-side analysis of EBITDA per case, distribution reach, and brand portfolio. Premiumization thesis stress-tested against Q4 data.",
    url: "https://youtube.com",
    time: "3 days ago",
    tags: ["Alcobev", "Globus Spirits", "Premiumization", "IMFL"]
  },

  // ── TWITTER / X ──
  {
    id: 20,
    type: "twitter",
    desk: "indie",
    source: "@Vivek_Mashrani",
    title: "Thread: Why the Street is wrong on Privi Speciality Chemicals — a variant perception",
    summary: "Sell-side consensus focuses on near-term margin compression but misses the structural kicker from new camphor and rose oxide capacity coming online in Q2 FY27.",
    url: "https://x.com",
    time: "11:00 AM",
    tags: ["Privi Speciality", "Variant Perception", "Aroma Chemicals"]
  },
  {
    id: 21,
    type: "twitter",
    desk: "india",
    source: "@Nithin_Kamath",
    title: "On retail investor participation: SIP book at ₹26,000 Cr/month signals long-term structural shift in India savings behavior",
    summary: "Zerodha co-founder notes that even with market corrections, SIP stoppage ratios remain historically low — suggesting durable retail conviction.",
    url: "https://x.com",
    time: "9:30 AM",
    tags: ["SIP", "Retail Investors", "Mutual Funds", "India"]
  },
  {
    id: 22,
    type: "twitter",
    desk: "world",
    source: "@RupalJBhansali",
    title: "Contrarian take: EMs ex-China are pricing in a lot of good news. Be selective, not euphoric.",
    summary: "Veteran EM investor warns that Indian equities at 22x forward PE leave little margin of safety. Quality and pricing power remain the only durable moats.",
    url: "https://x.com",
    time: "8:45 AM",
    tags: ["EM", "India Valuation", "Contrarian"]
  },

  // ── COMPANIES / FILINGS ──
  {
    id: 23,
    type: "companies",
    desk: "india",
    source: "BSE Filings",
    title: "Privi Speciality Chemicals Ltd — Outcome of Board Meeting: Q4 FY26 Results + Final Dividend ₹5/share",
    summary: "Board approved audited Q4 FY26 results. Revenue at ₹621 Cr (+8% YoY). EBITDA margin expands 110bps QoQ to 16.2%. Dividend declared.",
    url: "https://bseindia.com",
    time: "3:45 PM",
    tags: ["Privi Speciality", "Results", "Dividend", "BSE Filing"]
  },
  {
    id: 24,
    type: "companies",
    desk: "india",
    source: "NSE Filings",
    title: "Manba Finance Ltd — Investor Presentation for Q4 FY26 uploaded to exchange",
    summary: "Presentation includes AUM breakup by geography, vintage-wise NPA analysis, and FY27 guidance for 25% AUM growth with stable credit costs.",
    url: "https://nseindia.com",
    time: "2:15 PM",
    tags: ["Manba Finance", "Investor Presentation", "NBFC"]
  },
  {
    id: 25,
    type: "companies",
    desk: "india",
    source: "BSE Filings",
    title: "Kuantum Papers Ltd — Capacity expansion update: Phase 2 (55,000 MTPA) commissioning by Q2 FY27",
    summary: "Company files update on Yamuna Nagar expansion project. Phase 2 on track; management expects full-year benefit from FY28 onwards.",
    url: "https://bseindia.com",
    time: "11:00 AM",
    tags: ["Kuantum Papers", "Paper Sector", "Expansion", "Filing"]
  }
];
