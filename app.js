(function () {
  'use strict';

  // ---------------------------------------------------------------------------
  // Data
  // rate = how many units of this currency equal 1 Eudor (Ɇ).
  // For real-world currencies added later, rates are derived from an
  // approximate per-US-dollar rate (fromUsd), using the design's 1 Ɇ = $3.42.
  // ---------------------------------------------------------------------------
  var EUD_PER_USD = 3.42;
  function fromUsd(perUsd) { return perUsd * EUD_PER_USD; }

  // Gradients for badges that don't specify their own.
  var PALETTE = [
    ['#2563EB', '#3B82F6'], ['#059669', '#10B981'], ['#7C3AED', '#A855F7'],
    ['#D97706', '#F59E0B'], ['#0891B2', '#22D3EE'], ['#E11D48', '#FB7185'],
    ['#4F46E5', '#818CF8'], ['#0D9488', '#5EEAD4'], ['#C2410C', '#FB923C'],
    ['#1D4ED8', '#60A5FA'], ['#B91C1C', '#F87171'], ['#9333EA', '#C084FC']
  ];

  // code, name, region (country), symbol (prefix for amounts), badge (icon glyph,
  // defaults to symbol), keywords (extra search terms, e.g. other countries).
  var CURRENCIES = [
    { code: 'EUD', name: 'Eudor',              region: 'Continental',    symbol: 'Ɇ', rate: 1,      gradient: ['#3EB489', '#A7F3D0'], ink: '#064E3B' },
    { code: 'MLK', name: 'Malik',              region: 'Estaran Union',  symbol: 'ℳ', rate: 1.25,   gradient: ['#92400E', '#CA8A04'], keywords: ['estaran'] },
    // Wan = Westasia Network; base currency of the Norvayn Union. Icy silver-blue.
    { code: 'WAN', name: 'Wan',                region: 'Norvayn Union',  symbol: 'Ŵ', rate: 4,      gradient: ['#7A93AB', '#DCE8F3'], ink: '#0F1E2C', keywords: ['norvayn', 'westasia', 'west asia', 'westasia network'] },
    { code: 'USD', name: 'US Dollar',          region: 'United States',  symbol: '$',      rate: 3.42,   gradient: ['#059669', '#10B981'], keywords: ['america', 'usa', 'ecuador', 'el salvador', 'panama', 'puerto rico'] },
    { code: 'EUR', name: 'Euro',               region: 'European Union', symbol: '€', rate: 3.14,   gradient: ['#2563EB', '#3B82F6'], keywords: ['europe', 'germany', 'france', 'italy', 'spain', 'netherlands', 'belgium', 'austria', 'ireland', 'portugal', 'greece', 'finland', 'slovakia', 'slovenia', 'estonia', 'latvia', 'lithuania', 'luxembourg', 'malta', 'cyprus', 'croatia', 'bulgaria', 'monaco', 'montenegro', 'kosovo', 'andorra', 'san marino', 'vatican'] },
    { code: 'GBP', name: 'British Pound',      region: 'United Kingdom', symbol: '£', rate: 2.68,   gradient: ['#DC2626', '#EF4444'], keywords: ['britain', 'england', 'scotland', 'wales', 'northern ireland', 'uk', 'sterling'] },
    { code: 'JPY', name: 'Japanese Yen',       region: 'Japan',          symbol: '¥', rate: 512.80, gradient: ['#D97706', '#F59E0B'] },
    { code: 'AUD', name: 'Australian Dollar',  region: 'Australia',      symbol: 'A$', badge: '$', rate: 5.28, gradient: ['#0891B2', '#22D3EE'] },
    { code: 'CAD', name: 'Canadian Dollar',    region: 'Canada',         symbol: 'C$', badge: '$', rate: 4.71, gradient: ['#E11D48', '#FB7185'] },
    { code: 'CHF', name: 'Swiss Franc',        region: 'Switzerland',    symbol: 'Fr',     rate: 2.96,   gradient: ['#4F46E5', '#818CF8'], keywords: ['liechtenstein'] },
    { code: 'CNY', name: 'Chinese Yuan',       region: 'China',          symbol: '¥', rate: 24.85,  gradient: ['#B91C1C', '#F87171'], keywords: ['renminbi', 'rmb'] },
    { code: 'KRW', name: 'South Korean Won',   region: 'South Korea',    symbol: '₩', rate: 4680,   gradient: ['#0D9488', '#5EEAD4'], keywords: ['korea'] },
    { code: 'INR', name: 'Indian Rupee',       region: 'India',          symbol: '₹', rate: 288.50, gradient: ['#C2410C', '#FB923C'] },
    { code: 'NZD', name: 'New Zealand Dollar', region: 'New Zealand',    symbol: 'NZ$', badge: '$', rate: 5.72, gradient: ['#1D4ED8', '#60A5FA'] },

    // Americas
    { code: 'MXN', name: 'Mexican Peso',       region: 'Mexico',         symbol: 'MX$', badge: '$', rate: fromUsd(18.5) },
    { code: 'BRL', name: 'Brazilian Real',     region: 'Brazil',         symbol: 'R$',     rate: fromUsd(5.4) },
    { code: 'ARS', name: 'Argentine Peso',     region: 'Argentina',      symbol: 'AR$', badge: '$', rate: fromUsd(1000) },
    { code: 'CLP', name: 'Chilean Peso',       region: 'Chile',          symbol: 'CLP$', badge: '$', rate: fromUsd(940) },
    { code: 'COP', name: 'Colombian Peso',     region: 'Colombia',       symbol: 'COL$', badge: '$', rate: fromUsd(4000) },
    { code: 'PEN', name: 'Peruvian Sol',       region: 'Peru',           symbol: 'S/',     rate: fromUsd(3.75) },
    { code: 'JMD', name: 'Jamaican Dollar',    region: 'Jamaica',        symbol: 'J$',     rate: fromUsd(157) },

    // Europe (non-euro)
    { code: 'SEK', name: 'Swedish Krona',      region: 'Sweden',         symbol: 'kr',     rate: fromUsd(10.5) },
    { code: 'NOK', name: 'Norwegian Krone',    region: 'Norway',         symbol: 'kr',     rate: fromUsd(10.8) },
    { code: 'DKK', name: 'Danish Krone',       region: 'Denmark',        symbol: 'kr',     rate: fromUsd(6.85), keywords: ['greenland', 'faroe islands'] },
    { code: 'ISK', name: 'Icelandic Króna', region: 'Iceland',      symbol: 'kr',     rate: fromUsd(138), keywords: ['krona'] },
    { code: 'PLN', name: 'Polish Złoty',  region: 'Poland',         symbol: 'zł', rate: fromUsd(4.0), keywords: ['zloty'] },
    { code: 'CZK', name: 'Czech Koruna',       region: 'Czech Republic', symbol: 'Kč', rate: fromUsd(23), keywords: ['czechia'] },
    { code: 'HUF', name: 'Hungarian Forint',   region: 'Hungary',        symbol: 'Ft',     rate: fromUsd(365) },
    { code: 'RON', name: 'Romanian Leu',       region: 'Romania',        symbol: 'lei', badge: 'L', rate: fromUsd(4.6) },
    { code: 'UAH', name: 'Ukrainian Hryvnia',  region: 'Ukraine',        symbol: '₴', rate: fromUsd(41) },
    { code: 'RUB', name: 'Russian Ruble',      region: 'Russia',         symbol: '₽', rate: fromUsd(92) },
    { code: 'TRY', name: 'Turkish Lira',       region: 'Turkey',         symbol: '₺', rate: fromUsd(34), keywords: ['turkiye', 'türkiye'] },

    // Middle East & Africa
    { code: 'AED', name: 'UAE Dirham',         region: 'United Arab Emirates', symbol: 'AED', badge: 'DH', rate: fromUsd(3.6725), keywords: ['uae', 'dubai', 'emirates'] },
    { code: 'SAR', name: 'Saudi Riyal',        region: 'Saudi Arabia',   symbol: 'SR',     rate: fromUsd(3.75) },
    { code: 'QAR', name: 'Qatari Riyal',       region: 'Qatar',          symbol: 'QR',     rate: fromUsd(3.64) },
    { code: 'KWD', name: 'Kuwaiti Dinar',      region: 'Kuwait',         symbol: 'KD',     rate: fromUsd(0.307) },
    { code: 'ILS', name: 'Israeli New Shekel', region: 'Israel',         symbol: '₪', rate: fromUsd(3.7), keywords: ['shekel'] },
    { code: 'EGP', name: 'Egyptian Pound',     region: 'Egypt',          symbol: 'E£', rate: fromUsd(48.5) },
    { code: 'MAD', name: 'Moroccan Dirham',    region: 'Morocco',        symbol: 'MAD', badge: 'DH', rate: fromUsd(9.9) },
    { code: 'NGN', name: 'Nigerian Naira',     region: 'Nigeria',        symbol: '₦', rate: fromUsd(1550) },
    { code: 'GHS', name: 'Ghanaian Cedi',      region: 'Ghana',          symbol: '₵', rate: fromUsd(15) },
    { code: 'KES', name: 'Kenyan Shilling',    region: 'Kenya',          symbol: 'KSh', badge: 'Sh', rate: fromUsd(129) },
    { code: 'ZAR', name: 'South African Rand', region: 'South Africa',   symbol: 'R',      rate: fromUsd(18.2), keywords: ['lesotho', 'namibia', 'eswatini'] },

    // Asia
    { code: 'SGD', name: 'Singapore Dollar',   region: 'Singapore',      symbol: 'S$',     rate: fromUsd(1.34) },
    { code: 'HKD', name: 'Hong Kong Dollar',   region: 'Hong Kong',      symbol: 'HK$', badge: '$', rate: fromUsd(7.8) },
    { code: 'TWD', name: 'New Taiwan Dollar',  region: 'Taiwan',         symbol: 'NT$', badge: '$', rate: fromUsd(32) },
    { code: 'THB', name: 'Thai Baht',          region: 'Thailand',       symbol: '฿', rate: fromUsd(35) },
    { code: 'MYR', name: 'Malaysian Ringgit',  region: 'Malaysia',       symbol: 'RM',     rate: fromUsd(4.5) },
    { code: 'IDR', name: 'Indonesian Rupiah',  region: 'Indonesia',      symbol: 'Rp',     rate: fromUsd(16000) },
    { code: 'PHP', name: 'Philippine Peso',    region: 'Philippines',    symbol: '₱', rate: fromUsd(57) },
    { code: 'VND', name: 'Vietnamese Dong',    region: 'Vietnam',        symbol: '₫', rate: fromUsd(25000) },
    { code: 'PKR', name: 'Pakistani Rupee',    region: 'Pakistan',       symbol: 'Rs', badge: '₨', rate: fromUsd(280) },
    { code: 'BDT', name: 'Bangladeshi Taka',   region: 'Bangladesh',     symbol: '৳', rate: fromUsd(120) },
    { code: 'LKR', name: 'Sri Lankan Rupee',   region: 'Sri Lanka',      symbol: 'Rs',     rate: fromUsd(300) },
    { code: 'NPR', name: 'Nepalese Rupee',     region: 'Nepal',          symbol: 'Rs',     rate: fromUsd(135) },
    { code: 'KHR', name: 'Cambodian Riel',     region: 'Cambodia',       symbol: '៛', rate: fromUsd(4050) },
    { code: 'LAK', name: 'Lao Kip',            region: 'Laos',           symbol: '₭', rate: fromUsd(21800) },
    { code: 'MMK', name: 'Myanmar Kyat',       region: 'Myanmar',        symbol: 'K',      rate: fromUsd(2100), keywords: ['burma'] },
    { code: 'MNT', name: 'Mongolian Tögrög', region: 'Mongolia', symbol: '₮', rate: fromUsd(3400), keywords: ['tugrik'] },
    { code: 'KZT', name: 'Kazakhstani Tenge',  region: 'Kazakhstan',     symbol: '₸', rate: fromUsd(480) },
    { code: 'UZS', name: 'Uzbekistani Som',    region: 'Uzbekistan',     symbol: 'soʻm', badge: 'S', rate: fromUsd(12600) },
    { code: 'MOP', name: 'Macanese Pataca',    region: 'Macau',          symbol: 'MOP$', badge: '$', rate: fromUsd(8) },
    { code: 'BND', name: 'Brunei Dollar',      region: 'Brunei',         symbol: 'B$',     rate: fromUsd(1.34) },

    // Pacific
    { code: 'FJD', name: 'Fijian Dollar',      region: 'Fiji',           symbol: 'FJ$', badge: '$', rate: fromUsd(2.25) },
    { code: 'PGK', name: 'Papua New Guinean Kina', region: 'Papua New Guinea', symbol: 'K', rate: fromUsd(4) },

    // More Americas & Caribbean
    { code: 'UYU', name: 'Uruguayan Peso',     region: 'Uruguay',        symbol: '$U', badge: '$', rate: fromUsd(40) },
    { code: 'BOB', name: 'Bolivian Boliviano', region: 'Bolivia',        symbol: 'Bs',     rate: fromUsd(6.9) },
    { code: 'PYG', name: 'Paraguayan Guaraní', region: 'Paraguay',  symbol: '₲', rate: fromUsd(7500), keywords: ['guarani'] },
    { code: 'DOP', name: 'Dominican Peso',     region: 'Dominican Republic', symbol: 'RD$', badge: '$', rate: fromUsd(60) },
    { code: 'CRC', name: 'Costa Rican Colón', region: 'Costa Rica', symbol: '₡', rate: fromUsd(510), keywords: ['colon'] },
    { code: 'GTQ', name: 'Guatemalan Quetzal', region: 'Guatemala',      symbol: 'Q',      rate: fromUsd(7.75) },
    { code: 'HNL', name: 'Honduran Lempira',   region: 'Honduras',       symbol: 'L',      rate: fromUsd(25) },
    { code: 'HTG', name: 'Haitian Gourde',     region: 'Haiti',          symbol: 'G',      rate: fromUsd(132) },
    { code: 'TTD', name: 'Trinidad & Tobago Dollar', region: 'Trinidad and Tobago', symbol: 'TT$', badge: '$', rate: fromUsd(6.8) },
    { code: 'BSD', name: 'Bahamian Dollar',    region: 'Bahamas',        symbol: 'B$',     rate: fromUsd(1) },
    { code: 'BBD', name: 'Barbadian Dollar',   region: 'Barbados',       symbol: 'Bds$', badge: '$', rate: fromUsd(2) },
    { code: 'XCD', name: 'East Caribbean Dollar', region: 'Eastern Caribbean', symbol: 'EC$', badge: '$', rate: fromUsd(2.7), keywords: ['antigua', 'barbuda', 'dominica', 'grenada', 'saint lucia', 'st lucia', 'saint kitts', 'st kitts', 'nevis', 'saint vincent', 'st vincent', 'grenadines', 'anguilla', 'montserrat'] },

    // More Europe & Caucasus
    { code: 'RSD', name: 'Serbian Dinar',      region: 'Serbia',         symbol: 'din',  badge: 'D', rate: fromUsd(108) },
    { code: 'BAM', name: 'Bosnia-Herzegovina Mark', region: 'Bosnia and Herzegovina', symbol: 'KM', rate: fromUsd(1.8) },
    { code: 'MKD', name: 'Macedonian Denar',   region: 'North Macedonia', symbol: 'den', badge: 'D', rate: fromUsd(56) },
    { code: 'ALL', name: 'Albanian Lek',       region: 'Albania',        symbol: 'L',      rate: fromUsd(92) },
    { code: 'MDL', name: 'Moldovan Leu',       region: 'Moldova',        symbol: 'L',      rate: fromUsd(17.8) },
    { code: 'BYN', name: 'Belarusian Ruble',   region: 'Belarus',        symbol: 'Br',     rate: fromUsd(3.3) },
    { code: 'GEL', name: 'Georgian Lari',      region: 'Georgia',        symbol: '₾', rate: fromUsd(2.7) },
    { code: 'AMD', name: 'Armenian Dram',      region: 'Armenia',        symbol: '֏', rate: fromUsd(390) },
    { code: 'AZN', name: 'Azerbaijani Manat',  region: 'Azerbaijan',     symbol: '₼', rate: fromUsd(1.7) },

    // More Middle East
    { code: 'JOD', name: 'Jordanian Dinar',    region: 'Jordan',         symbol: 'JD',     rate: fromUsd(0.709) },
    { code: 'BHD', name: 'Bahraini Dinar',     region: 'Bahrain',        symbol: 'BD',     rate: fromUsd(0.376) },
    { code: 'OMR', name: 'Omani Rial',         region: 'Oman',           symbol: 'OMR', badge: 'R', rate: fromUsd(0.385) },
    { code: 'IQD', name: 'Iraqi Dinar',        region: 'Iraq',           symbol: 'IQD', badge: 'D', rate: fromUsd(1310) },
    { code: 'LBP', name: 'Lebanese Pound',     region: 'Lebanon',        symbol: 'LL',     rate: fromUsd(89500) },

    // More Africa
    { code: 'XOF', name: 'West African CFA Franc', region: 'West Africa', symbol: 'CFA', badge: 'Fr', rate: fromUsd(600), keywords: ['senegal', 'ivory coast', "côte d'ivoire", "cote d'ivoire", 'mali', 'burkina faso', 'niger', 'benin', 'togo', 'guinea-bissau'] },
    { code: 'XAF', name: 'Central African CFA Franc', region: 'Central Africa', symbol: 'FCFA', badge: 'Fr', rate: fromUsd(600), keywords: ['cameroon', 'gabon', 'chad', 'congo', 'republic of the congo', 'equatorial guinea', 'central african republic'] },
    { code: 'ETB', name: 'Ethiopian Birr',     region: 'Ethiopia',       symbol: 'Br',     rate: fromUsd(140) },
    { code: 'TZS', name: 'Tanzanian Shilling', region: 'Tanzania',       symbol: 'TSh', badge: 'Sh', rate: fromUsd(2600) },
    { code: 'UGX', name: 'Ugandan Shilling',   region: 'Uganda',         symbol: 'USh', badge: 'Sh', rate: fromUsd(3700) },
    { code: 'RWF', name: 'Rwandan Franc',      region: 'Rwanda',         symbol: 'FRw', badge: 'Fr', rate: fromUsd(1400) },
    { code: 'ZMW', name: 'Zambian Kwacha',     region: 'Zambia',         symbol: 'ZK',     rate: fromUsd(26) },
    { code: 'BWP', name: 'Botswana Pula',      region: 'Botswana',       symbol: 'P',      rate: fromUsd(13.7) },
    { code: 'MUR', name: 'Mauritian Rupee',    region: 'Mauritius',      symbol: 'Rs',     rate: fromUsd(46) },
    { code: 'TND', name: 'Tunisian Dinar',     region: 'Tunisia',        symbol: 'DT',     rate: fromUsd(3.1) },
    { code: 'DZD', name: 'Algerian Dinar',     region: 'Algeria',        symbol: 'DA',     rate: fromUsd(134) }
  ];

  var BY_CODE = {};
  CURRENCIES.forEach(function (c, i) {
    if (!c.gradient) c.gradient = PALETTE[i % PALETTE.length];
    if (!c.badge) c.badge = c.symbol;
    c.search = [c.name, c.code, c.region].concat(c.keywords || []).join(' | ').toLowerCase();
    BY_CODE[c.code] = c;
  });

  // Region tabs for the "All currencies" list. Any currency not listed in a
  // region still appears under "All".
  var TABS = [
    { id: 'favourites', label: 'Favourites', codes: null },
    { id: 'popular', label: 'Popular',  codes: ['EUD', 'MLK', 'WAN', 'USD', 'EUR', 'GBP', 'JPY', 'AUD', 'CAD', 'CHF', 'CNY', 'KRW', 'INR', 'NZD'] },
    { id: 'americas', label: 'Americas', codes: ['USD', 'CAD', 'MXN', 'BRL', 'ARS', 'CLP', 'COP', 'PEN', 'JMD', 'UYU', 'BOB', 'PYG', 'DOP', 'CRC', 'GTQ', 'HNL', 'HTG', 'TTD', 'BSD', 'BBD', 'XCD'] },
    { id: 'europe',   label: 'Europe',   codes: ['EUR', 'GBP', 'CHF', 'SEK', 'NOK', 'DKK', 'ISK', 'PLN', 'CZK', 'HUF', 'RON', 'UAH', 'RUB', 'TRY', 'RSD', 'BAM', 'MKD', 'ALL', 'MDL', 'BYN', 'GEL', 'AMD', 'AZN'] },
    { id: 'mea',      label: 'Middle East & Africa', codes: ['AED', 'SAR', 'QAR', 'KWD', 'ILS', 'JOD', 'BHD', 'OMR', 'IQD', 'LBP', 'EGP', 'MAD', 'TND', 'DZD', 'NGN', 'GHS', 'XOF', 'XAF', 'KES', 'TZS', 'UGX', 'RWF', 'ETB', 'ZMW', 'BWP', 'ZAR', 'MUR'] },
    { id: 'asia',     label: 'Asia & Pacific', codes: ['JPY', 'CNY', 'KRW', 'INR', 'AUD', 'NZD', 'SGD', 'HKD', 'TWD', 'THB', 'MYR', 'IDR', 'PHP', 'VND', 'PKR', 'BDT', 'LKR', 'NPR', 'KHR', 'LAK', 'MMK', 'MNT', 'KZT', 'UZS', 'MOP', 'BND', 'FJD', 'PGK'] },
    { id: 'continental', label: 'Continental', codes: ['EUD', 'MLK', 'WAN'] },
    { id: 'all',      label: 'All',      codes: null }
  ];

  var MAX_DIGITS = 15;
  var state = { from: 'EUD', to: 'USD', amount: 0, filter: '', tab: 'popular', favs: [] };

  // Remember From/To, the open tab and favourites between visits (this browser
  // only). The amount always starts at 0.
  var PREFS_KEY = 'global-converter-prefs-v1';

  function loadPrefs() {
    try {
      var p = JSON.parse(localStorage.getItem(PREFS_KEY));
      if (!p) return;
      if (BY_CODE[p.from]) state.from = p.from;
      if (BY_CODE[p.to]) state.to = p.to;
      if (TABS.some(function (t) { return t.id === p.tab; })) state.tab = p.tab;
      if (Array.isArray(p.favs)) state.favs = p.favs.filter(function (c) { return BY_CODE[c]; });
    } catch (e) { /* storage unavailable or corrupt: use defaults */ }
  }

  function savePrefs() {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify({ from: state.from, to: state.to, tab: state.tab, favs: state.favs }));
    } catch (e) { /* storage unavailable */ }
  }

  function isFav(code) { return state.favs.indexOf(code) !== -1; }

  loadPrefs();

  // ---------------------------------------------------------------------------
  // Helpers
  // ---------------------------------------------------------------------------
  function gradient(g) { return 'linear-gradient(135deg, ' + g[0] + ', ' + g[1] + ')'; }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function makeBadge(c, extraClass) {
    var b = el('div', 'currency__badge' + (extraClass ? ' ' + extraClass : ''));
    paintBadge(b, c);
    b.setAttribute('aria-hidden', 'true');
    return b;
  }

  function paintBadge(node, c) {
    node.textContent = c.badge;
    node.style.background = gradient(c.gradient);
    node.style.color = c.ink || ''; // dark text for light badges (e.g. mint Eudor)
    // Shrink multi-character glyphs so they fit the circle.
    node.classList.toggle('is-wide', c.badge.length >= 2);
  }

  function convert(amount, fromCode, toCode) {
    return amount * BY_CODE[toCode].rate / BY_CODE[fromCode].rate;
  }

  // Full precision for the main converter.
  function fmtFull(v) {
    if (v > 0 && v < 0.01) return v.toLocaleString('en', { maximumSignificantDigits: 3 });
    return v.toLocaleString('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  // Compact for cards: large values abbreviate to M / B.
  function fmtCompact(v) {
    if (v >= 1e9) return (v / 1e9).toFixed(2) + 'B';
    if (v >= 1e7) return (v / 1e6).toFixed(1) + 'M';
    if (v >= 1e6) return (v / 1e6).toFixed(2) + 'M';
    if (v >= 1e5) return v.toLocaleString('en', { maximumFractionDigits: 0 });
    return fmtFull(v);
  }

  function fmtRate(r) {
    if (r >= 1000) return r.toLocaleString('en', { maximumFractionDigits: 2 });
    return r.toLocaleString('en', { maximumSignificantDigits: 5 });
  }

  function matches(c, q) {
    return !q || c.search.indexOf(q) !== -1;
  }

  // Best matches first: exact code, then name/country starting with the query.
  function search(q) {
    q = q.trim().toLowerCase();
    var list = CURRENCIES.filter(function (c) { return matches(c, q); });
    if (!q) return list;
    function score(c) {
      if (c.code.toLowerCase() === q) return 0;
      if (c.name.toLowerCase().indexOf(q) === 0 || c.region.toLowerCase().indexOf(q) === 0) return 1;
      return 2;
    }
    return list
      .map(function (c, i) { return { c: c, s: score(c), i: i }; })
      .sort(function (a, b) { return a.s - b.s || a.i - b.i; })
      .map(function (x) { return x.c; });
  }

  // ---------------------------------------------------------------------------
  // Searchable currency picker (combobox)
  // ---------------------------------------------------------------------------
  function createPicker(root, getCode, setCode) {
    var input = root.querySelector('.picker__input');
    var badge = root.querySelector('.picker__badge');
    var toggle = root.querySelector('.picker__toggle');
    var list = root.querySelector('.picker__list');
    var idPrefix = list.id + '-opt-';
    var options = [];
    var active = 0;
    var isOpen = false;

    function label(c) { return c.name + ' (' + c.code + ')'; }

    function sync() {
      var c = BY_CODE[getCode()];
      input.value = label(c);
      paintBadge(badge, c);
    }

    function renderList(query) {
      options = search(query);
      list.innerHTML = '';
      if (!options.length) {
        list.appendChild(el('li', 'picker__empty', 'No country or currency found'));
        input.removeAttribute('aria-activedescendant');
        return;
      }
      options.forEach(function (c, i) {
        var li = el('li', 'picker__option');
        li.id = idPrefix + c.code;
        li.setAttribute('role', 'option');
        li.setAttribute('aria-selected', i === active ? 'true' : 'false');
        li.appendChild(makeBadge(c));
        var text = el('div');
        text.appendChild(el('div', 'currency__name', c.name));
        text.appendChild(el('div', 'currency__meta', c.region));
        li.appendChild(text);
        li.appendChild(el('span', 'picker__option-code', c.code));
        li.addEventListener('mousedown', function (e) { e.preventDefault(); });
        li.addEventListener('click', function () { choose(c); });
        li.addEventListener('mousemove', function () { if (active !== i) setActive(i); });
        list.appendChild(li);
      });
      setActive(active);
    }

    function setActive(i) {
      if (!options.length) return;
      active = Math.max(0, Math.min(i, options.length - 1));
      var nodes = list.querySelectorAll('.picker__option');
      for (var n = 0; n < nodes.length; n++) {
        nodes[n].setAttribute('aria-selected', n === active ? 'true' : 'false');
      }
      var cur = nodes[active];
      input.setAttribute('aria-activedescendant', cur.id);
      cur.scrollIntoView({ block: 'nearest' });
    }

    function open(query) {
      var all = !query;
      active = 0;
      if (all) {
        // Start the full list at the currently selected currency.
        var idx = CURRENCIES.indexOf(BY_CODE[getCode()]);
        active = idx < 0 ? 0 : idx;
      }
      isOpen = true;
      list.hidden = false;
      input.setAttribute('aria-expanded', 'true');
      renderList(query || '');
    }

    function close() {
      isOpen = false;
      list.hidden = true;
      input.setAttribute('aria-expanded', 'false');
      input.removeAttribute('aria-activedescendant');
    }

    function choose(c) {
      setCode(c.code);
      close();
      sync();
      input.blur();
    }

    input.addEventListener('focus', function () {
      input.select();
      open('');
    });
    input.addEventListener('click', function () { if (!isOpen) open(''); });
    input.addEventListener('input', function () {
      active = 0;
      if (!isOpen) { isOpen = true; list.hidden = false; input.setAttribute('aria-expanded', 'true'); }
      renderList(input.value);
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        isOpen ? setActive(active + 1) : open('');
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (isOpen) setActive(active - 1);
      } else if (e.key === 'Enter') {
        if (isOpen && options.length) { e.preventDefault(); choose(options[active]); }
      } else if (e.key === 'Escape') {
        close();
        sync();
        input.select();
      }
    });
    input.addEventListener('blur', function () {
      close();
      sync();
    });

    toggle.addEventListener('mousedown', function (e) { e.preventDefault(); });
    toggle.addEventListener('click', function () {
      if (isOpen) { close(); sync(); input.blur(); }
      else if (document.activeElement === input) { open(''); }
      else { input.focus(); }
    });

    sync();
    return { sync: sync };
  }

  // ---------------------------------------------------------------------------
  // Page wiring
  // ---------------------------------------------------------------------------
  var amountInput = document.getElementById('amount');
  var resultNode = document.getElementById('result');
  var fromSymbol = document.getElementById('from-symbol');
  var toSymbol = document.getElementById('to-symbol');
  var rateLine = document.getElementById('rate-line');
  var resultsList = document.getElementById('results');
  var resultsTitle = document.getElementById('results-title');
  var resultsEmpty = document.getElementById('results-empty');
  var filterInput = document.getElementById('filter');

  var fromPicker = createPicker(
    document.getElementById('from-picker'),
    function () { return state.from; },
    function (code) { state.from = code; update(); }
  );
  var toPicker = createPicker(
    document.getElementById('to-picker'),
    function () { return state.to; },
    function (code) { state.to = code; update(); }
  );

  document.getElementById('swap').addEventListener('click', function () {
    var t = state.from;
    state.from = state.to;
    state.to = t;
    fromPicker.sync();
    toPicker.sync();
    update();
  });

  // Amount: digits and one decimal point, with thousands separators.
  function cleanAmount(str) {
    var s = str.replace(/[^0-9.]/g, '');
    var dot = s.indexOf('.');
    if (dot !== -1) s = s.slice(0, dot + 1) + s.slice(dot + 1).replace(/\./g, '');
    var parts = s.split('.');
    var intPart = parts[0].replace(/^0+(?=\d)/, '').slice(0, MAX_DIGITS);
    var withCommas = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.length > 1 ? withCommas + '.' + parts[1] : withCommas;
  }

  amountInput.addEventListener('input', function () {
    var caret = amountInput.selectionStart;
    var digitsBefore = amountInput.value.slice(0, caret).replace(/[^0-9.]/g, '').length;
    var formatted = cleanAmount(amountInput.value);
    amountInput.value = formatted;
    var pos = 0, seen = 0;
    while (pos < formatted.length && seen < digitsBefore) {
      if (/[0-9.]/.test(formatted[pos])) seen++;
      pos++;
    }
    amountInput.setSelectionRange(pos, pos);
    state.amount = parseFloat(formatted.replace(/,/g, '')) || 0;
    update();
  });

  filterInput.addEventListener('input', function () {
    state.filter = filterInput.value.trim().toLowerCase();
    renderCards();
  });

  function setTo(code) {
    state.to = code;
    toPicker.sync();
    update();
    document.querySelector('.converter').scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  // Tabs
  var tabsNode = document.getElementById('tabs');
  var tabButtons = {};
  var tabCounts = {};

  function tabCurrencies(tab) {
    var codes = tab.id === 'favourites' ? state.favs : tab.codes;
    if (!codes) return CURRENCIES;
    return codes.map(function (code) { return BY_CODE[code]; }).filter(Boolean);
  }

  TABS.forEach(function (tab) {
    var btn = el('button', 'tab', tab.label);
    btn.type = 'button';
    tabCounts[tab.id] = btn.appendChild(el('span', 'tab__count', String(tabCurrencies(tab).length)));
    btn.addEventListener('click', function () {
      state.tab = tab.id;
      // Picking a tab clears the search so the tab's list shows in full.
      state.filter = '';
      filterInput.value = '';
      renderCards();
    });
    tabsNode.appendChild(btn);
    tabButtons[tab.id] = btn;
  });

  function renderCards() {
    var from = BY_CODE[state.from];
    resultsTitle.textContent = 'Convert ' + from.name + ' to…';
    resultsList.innerHTML = '';
    var shown = 0;

    // A search looks through every currency, whichever tab is selected.
    var searching = !!state.filter;
    tabsNode.classList.toggle('is-searching', searching);
    TABS.forEach(function (tab) {
      tabButtons[tab.id].setAttribute('aria-pressed', !searching && tab.id === state.tab ? 'true' : 'false');
    });
    var activeTab = TABS.filter(function (t) { return t.id === state.tab; })[0] || TABS[0];
    var pool = searching ? CURRENCIES : tabCurrencies(activeTab);
    tabCounts.favourites.textContent = String(state.favs.length);

    // Favourites first, otherwise keep the list's own order.
    pool = pool
      .map(function (c, i) { return { c: c, i: i, f: isFav(c.code) ? 0 : 1 }; })
      .sort(function (a, b) { return a.f - b.f || a.i - b.i; })
      .map(function (x) { return x.c; });

    pool.forEach(function (c) {
      if (c.code === from.code || !matches(c, state.filter)) return;
      shown++;

      var li = el('li', 'result-item' + (c.code === state.to ? ' result-item--active' : ''));
      var card = el('button', 'result');
      card.type = 'button';
      card.setAttribute('aria-label', 'Convert ' + from.name + ' to ' + c.name);
      card.addEventListener('click', function () { setTo(c.code); });

      var id = el('div', 'currency');
      id.appendChild(makeBadge(c));
      var text = el('div');
      text.appendChild(el('div', 'currency__name', c.name));
      text.appendChild(el('div', 'currency__meta', c.code + ' · ' + c.region));
      id.appendChild(text);

      var valueWrap = el('div', 'result__value-wrap');
      valueWrap.appendChild(el('div', 'result__value', c.symbol + ' ' + fmtCompact(convert(state.amount, from.code, c.code))));
      valueWrap.appendChild(el('div', 'result__rate',
        '1 ' + from.code + ' = ' + fmtRate(convert(1, from.code, c.code)) + ' ' + c.code));

      card.appendChild(id);
      card.appendChild(valueWrap);
      li.appendChild(card);
      li.appendChild(makeStar(c));
      resultsList.appendChild(li);
    });

    // The From currency is never listed (it would just be 1 = 1). If a search
    // matches it, say so rather than looking like it doesn't exist.
    var fromMatches = searching && matches(from, state.filter);
    var note = document.getElementById('results-note');
    note.hidden = !fromMatches;
    note.textContent = from.name + ' (' + from.code + ') is your “From” currency, so it isn’t listed here. ' +
      'Use the swap button or pick a different “From” currency to convert into ' + from.name + '.';

    resultsEmpty.textContent = !searching && state.tab === 'favourites'
      ? 'No favourites yet. Tap the star next to any currency to add it here.'
      : 'No currencies match that search.';
    resultsEmpty.hidden = shown > 0 || fromMatches;
    savePrefs();
  }

  var STAR_PATH = 'M10 2.5L12.3 7.2L17.5 7.9L13.7 11.5L14.6 16.6L10 14.2L5.4 16.6L6.3 11.5L2.5 7.9L7.7 7.2Z';

  function makeStar(c) {
    var on = isFav(c.code);
    var btn = el('button', 'star');
    btn.type = 'button';
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.setAttribute('aria-label', (on ? 'Remove ' : 'Add ') + c.name + (on ? ' from' : ' to') + ' favourites');
    btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="' + STAR_PATH +
      '" fill="' + (on ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>';
    btn.addEventListener('click', function () {
      if (isFav(c.code)) state.favs = state.favs.filter(function (x) { return x !== c.code; });
      else state.favs = state.favs.concat(c.code);
      renderCards();
    });
    return btn;
  }

  // Copy the converted amount
  var copyBtn = document.getElementById('copy');
  var copyLabel = copyBtn.querySelector('.copy-btn__label');
  var copyTimer = null;

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      ok ? resolve() : reject(new Error('copy failed'));
    });
  }

  copyBtn.addEventListener('click', function () {
    copyText(resultNode.textContent).then(function () {
      copyBtn.classList.add('is-copied');
      copyLabel.textContent = 'Copied';
    }, function () {
      copyLabel.textContent = 'Couldn’t copy';
    }).then(function () {
      clearTimeout(copyTimer);
      copyTimer = setTimeout(function () {
        copyBtn.classList.remove('is-copied');
        copyLabel.textContent = 'Copy';
      }, 1500);
    });
  });

  function update() {
    var from = BY_CODE[state.from];
    var to = BY_CODE[state.to];
    fromSymbol.textContent = from.symbol;
    toSymbol.textContent = to.symbol;
    resultNode.textContent = fmtFull(convert(state.amount, from.code, to.code));
    rateLine.textContent =
      '1 ' + from.code + ' = ' + fmtRate(convert(1, from.code, to.code)) + ' ' + to.code +
      '   ·   1 ' + to.code + ' = ' + fmtRate(convert(1, to.code, from.code)) + ' ' + from.code;
    renderCards();
  }

  // ---------------------------------------------------------------------------
  // Live exchange rates
  // Real currencies get today's rate per US dollar from a free API; Eudor stays
  // pegged at 1 Ɇ = $3.42 and Malik at 1 Ɇ = 1.25 ℳ. The last good download is
  // cached in the browser so the page still works offline. If nothing can be
  // loaded, the built-in rates above are used.
  // ---------------------------------------------------------------------------
  var FIXED = { EUD: true, MLK: true, WAN: true };
  var CACHE_KEY = 'global-converter-rates-v1';
  var statusNode = document.getElementById('rate-status');

  var RATE_SOURCES = [
    {
      url: 'https://open.er-api.com/v6/latest/USD',
      parse: function (d) {
        if (d.result !== 'success' || !d.rates) throw new Error('bad response');
        return { rates: d.rates, updated: d.time_last_update_unix * 1000 };
      }
    },
    {
      url: 'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json',
      parse: function (d) {
        if (!d.usd) throw new Error('bad response');
        var rates = {};
        Object.keys(d.usd).forEach(function (k) { rates[k.toUpperCase()] = d.usd[k]; });
        return { rates: rates, updated: Date.parse(d.date + 'T00:00:00Z') };
      }
    }
  ];

  function applyRates(perUsd) {
    CURRENCIES.forEach(function (c) {
      var r = perUsd[c.code];
      if (!FIXED[c.code] && typeof r === 'number' && r > 0) c.rate = r * EUD_PER_USD;
    });
  }

  function setStatus(kind, text) {
    statusNode.className = 'converter__status' + (kind ? ' is-' + kind : '');
    statusNode.textContent = text;
  }

  function readCache() {
    try { return JSON.parse(localStorage.getItem(CACHE_KEY)); } catch (e) { return null; }
  }
  function writeCache(data) {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(data)); } catch (e) { /* storage unavailable */ }
  }

  function fetchJson(url) {
    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 10000);
    return fetch(url, ctrl ? { signal: ctrl.signal } : {})
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .finally(function () { clearTimeout(timer); });
  }

  // Try each source in order until one works.
  function loadLive(i) {
    if (i >= RATE_SOURCES.length) return Promise.reject(new Error('all sources failed'));
    var src = RATE_SOURCES[i];
    return fetchJson(src.url).then(src.parse).catch(function () { return loadLive(i + 1); });
  }

  var cached = readCache();
  if (cached && cached.rates) {
    applyRates(cached.rates);
    setStatus('', 'Updating rates…');
  }
  update();

  loadLive(0).then(function (data) {
    applyRates(data.rates);
    writeCache(data);
    setStatus('live', 'Live rates');
    update();
  }).catch(function () {
    setStatus('offline', 'Offline rates');
  });
})();
