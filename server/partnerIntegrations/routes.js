const COUNTRY_CATALOG = [
  { name: 'Cameroon', iso3: 'CMR' },
  { name: 'Ghana', iso3: 'GHA' },
  { name: 'Jamaica', iso3: 'JAM' },
  { name: 'Kenya', iso3: 'KEN' },
  { name: 'Mali', iso3: 'MLI' },
  { name: 'Niger', iso3: 'NER' },
  { name: 'Nigeria', iso3: 'NGA' },
  { name: 'Senegal', iso3: 'SEN' },
  { name: 'Ivory Coast', iso3: 'CIV' },
  { name: 'Benin', iso3: 'BEN' },
  { name: 'Burkina Faso', iso3: 'BFA' },
  { name: 'Togo', iso3: 'TGO' },
  { name: 'Uganda', iso3: 'UGA' },
  { name: 'Zambia', iso3: 'ZMB' },
  { name: 'United Kingdom', iso3: 'GBR' },
  { name: 'United Arab Emirates', iso3: 'ARE' },
];

const BASE_PARTNERS = [
  { slug: 'cash-express', name: 'Cash Express', category: 'Payer', defaultStatus: 'active', staging: '', live: '', tools: ['txn_query', 'rates'], extra: ['Payer Countries', 'Import Payout Locations (CSV)'], countryMode: 'multi', crossRate: { pair: 'GBP → USD', factor: '0.99', fallback: '1.20' } },
  { slug: 'credit-safe', name: 'Credit Safe', category: 'Payment Collection Integration', defaultStatus: 'active', staging: 'https://connect.creditsafe.com/', live: 'https://connect.creditsafe.com/', tools: [], extra: ['Validate CreditSafe Credentials'] },
  { slug: 'currency-cloud', name: 'Currency Cloud', category: 'Forex Partner', defaultStatus: 'active', staging: 'https://devapi.currencycloud.com/', live: 'https://api.currencycloud.com/', tools: ['txn_query', 'balance', 'rates'], extra: ['Show Currencies (196)'], countryMode: 'multi', rateMode: 'live', supportsSettlementAccounts: true, balancesDemo: [
    { branch: 'Currency Cloud UK (GBP)', currency: 'GBP', available: '84,120.50', accountLimit: '250,000.00', txnLimit: '50,000.00' },
    { branch: 'Currency Cloud US (USD)', currency: 'USD', available: '112,450.00', accountLimit: '300,000.00', txnLimit: '75,000.00' },
    { branch: 'Currency Cloud EU (EUR)', currency: 'EUR', available: '63,890.25', accountLimit: '200,000.00', txnLimit: '50,000.00' },
  ] },
  { slug: 'equity-bank', name: 'Equity Bank', category: 'Payer', defaultStatus: 'active', staging: '', live: '', tools: ['txn_query', 'rates'], extra: [], hasPrefix: true, crossRate: { pair: 'GBP → USD', factor: '0.99', fallback: '1.20' } },
  { slug: 'fidelity', name: 'Fidelity', category: 'Payer', defaultStatus: 'inactive', staging: '', live: '', tools: ['txn_query'], extra: [] },
  { slug: 'first-bank', name: 'FirstBank', category: 'Payer', defaultStatus: 'active', staging: 'https://abmt.firstbanknigeria.com/MTO-Onboarding-API/Remit.svc', live: 'https://abmt.firstbanknigeria.com/MTO-Onboarding-API/Remit.svc', tools: ['txn_query', 'providers'], extra: [], countryMode: 'single', countryLabel: 'Nigeria (NG)', providerTypes: ['Banks'] },
  { slug: 'flex-money', name: 'Flex Money', category: 'Payer', defaultStatus: 'active', staging: 'https://production.flex-money.tech', live: 'https://production.flex-money.tech', tools: ['txn_query', 'providers', 'rates'], extra: [], countryMode: 'multi', providerTypes: ['Banks'], supportsOverrideRates: true },
  { slug: 'flutterwave', name: 'Flutterwave', category: 'Payer', defaultStatus: 'active', staging: 'https://api.flutterwave.com', live: 'https://api.flutterwave.com', tools: ['txn_query', 'providers'], extra: [], countryMode: 'single', countryLabel: 'Nigeria (NG)', providerTypes: ['Banks'] },
  { slug: 'honeycoin', name: 'Honeycoin', category: 'Payer', defaultStatus: 'active', staging: '', live: '', tools: ['txn_query', 'providers'], extra: [], countryMode: 'multi', providerTypes: ['Banks', 'Mobile Money'] },
  { slug: 'instacash', name: 'InstaCash', category: 'Payer', defaultStatus: 'active', staging: 'https://ic-api-mgmnt.azure-api.net', live: 'https://ic-api-mgmnt.azure-api.net', tools: ['txn_query', 'providers', 'balance', 'reports'], extra: ['Get Modalities (Country + Currency)'], supportsCancel: true, cancelRequiresReason: true, countryMode: 'multi', providerTypes: ['Banks'], balanceDemo: { branch: 'Funtech Global', currency: 'USD', available: '42,850.00', accountLimit: '100,000.00', txnLimit: '10,000.00' } },
  { slug: 'isw-uganda', name: 'ISW-Uganda', category: 'Payment Collection Integration', defaultStatus: 'inactive', health: 'error', healthMsg: 'Legacy FURP page returned HTTP 500 Runtime Error — verify if superseded by QuickTeller Uganda.', staging: 'https://services.interswitchug.com/api/v1/quickteller/', live: 'https://services.interswitchug.com/api/v1/quickteller/', tools: ['txn_query'], extra: [] },
  { slug: 'junipay', name: 'Junipay', category: 'Payer', defaultStatus: 'active', staging: '', live: '', tools: ['txn_query', 'rates'], extra: [], supportsOverrideRates: true },
  { slug: 'koronapay', name: 'KoronaPay', category: 'Forex Partner', defaultStatus: 'inactive', staging: '', live: '', tools: ['txn_query'], extra: ['Test Connection'], customQuery: 'oid' },
  { slug: 'money-trans', name: 'Money Trans', category: 'Payer', defaultStatus: 'active', staging: '', live: '', tools: ['txn_query', 'balance', 'rates'], extra: ['Payer Countries & Sync', 'Payers Directory (20)', 'Automation & Promo Settings', 'CS Emails'], supportsCancel: true, rateMode: 'live', crossRate: { pair: 'GBP → USD', factor: '0.99', fallback: '1.20' }, balanceDemo: { branch: 'MoneyTrans USD', currency: 'USD', available: '19,600.00', accountLimit: '50,000.00', txnLimit: '5,000.00' } },
  { slug: 'monnamon', name: 'Monnamon', category: 'Payer', defaultStatus: 'inactive', staging: '', live: '', tools: ['txn_query'], extra: [] },
  { slug: 'nsano-payer', name: 'NsanoPayer', category: 'Payer', defaultStatus: 'active', staging: '', live: '', tools: ['txn_query'], extra: ['Backend Capability Check (Balance / Rates / List)'] },
  { slug: 'omnex', name: 'Omnex', category: 'Payer', defaultStatus: 'active', staging: '', live: '', tools: ['txn_query'], extra: ['Payer Countries & Sync', 'Payers Directory', 'Test Connection'] },
  { slug: 'onepipe', name: 'OnePipe', category: 'Payment Collection Integration', defaultStatus: 'active', staging: 'https://api.onepipe.io', live: 'https://api.onepipe.io', tools: ['balance'], extra: [], balanceDemo: { branch: 'OnePipe Settlement', currency: 'NGN', available: '18,420,500.00', accountLimit: '50,000,000.00', txnLimit: '5,000,000.00' } },
  { slug: 'paga', name: 'Paga', category: 'Payer', defaultStatus: 'active', health: 'warn', healthMsg: 'Backend check required: TUN + Extension (991) concatenation & "Paga access store is not configured" on staging.', staging: 'https://beta.mypaga.com/paga-webservices/business-rest/secured/', live: 'https://www.mypaga.com/paga-webservices/business-rest/secured/', tools: ['txn_query', 'providers', 'balance', 'reports'], extra: [], hasPrefix: true, countryMode: 'single', countryLabel: 'Nigeria (NG)', providerTypes: ['Banks'], reportEmail: true, balanceDemo: { branch: 'Paga Main Settlement', currency: 'NGN', available: '9,310,000.00', accountLimit: '25,000,000.00', txnLimit: '2,000,000.00' } },
  { slug: 'paga-fransted', name: 'Paga Fransted', category: 'Payer', defaultStatus: 'active', staging: 'https://beta.mypaga.com/paga-webservices/business-rest/secured/', live: 'https://www.mypaga.com/paga-webservices/business-rest/secured/', tools: ['txn_query', 'providers', 'balance', 'reports'], extra: ['Get Mobile Operator Packs', 'Get Merchant Services'], hasPrefix: true, countryMode: 'single', countryLabel: 'Nigeria (NG)', providerTypes: ['Banks', 'Mobile Money', 'Merchants'], reportEmail: true, balanceDemo: { branch: 'Paga Fransted Account', currency: 'NGN', available: '253,145.12', accountLimit: '15,000,000.00', txnLimit: '1,000,000.00' } },
  { slug: 'payaza', name: 'Payaza', category: 'Payer', defaultStatus: 'active', staging: 'https://api.payaza.africa/', live: 'https://api.payaza.africa/', tools: ['txn_query', 'providers'], extra: ['Account Name Enquiry'], countryMode: 'multi', providerTypes: ['Banks'] },
  { slug: 'plaid-direct', name: 'Plaid Direct', category: 'Payment Collection Integration', defaultStatus: 'active', staging: 'https://sandbox.plaid.com', live: 'https://production.plaid.com', tools: ['balance'], extra: ['Plaid Link / Connection Tools'], balanceDemo: { branch: 'Plaid Direct UK', currency: 'GBP', available: '61,500.00', accountLimit: '200,000.00', txnLimit: '25,000.00' } },
  { slug: 'quick-teller', name: 'QuickTeller', category: 'Payment Collection Integration', defaultStatus: 'active', health: 'warn', healthMsg: 'Staging returned HTTP 503 Server Unavailable on load; Sync Billers & Items currently non-functional.', staging: 'https://testservices.interswitchng.com/quicktellerservice_ssl/quickteller.svc', live: 'https://orion.interswitchng.com/quicktellerservice/quickteller.svc', tools: ['txn_query', 'providers'], extra: ['Pay Direct Card Settings', 'Sync Billers & Items (Known Issue)', 'Uganda QT Transaction Query'], hasPrefix: true, countryMode: 'multi', providerTypes: ['Banks', 'Mobile Money'] },
  { slug: 'remit-core', name: 'RemitCore', category: 'Payer', defaultStatus: 'active', staging: '', live: '', tools: ['txn_query', 'rates'], extra: ['Load All Transaction Configs (merged from RemitCore Config)'], supportsOverrideRates: true },
  { slug: 'sikacash', name: 'SikaCash', category: 'Payer', defaultStatus: 'active', staging: 'https://www.nafatransfert.com/ws/sale/Sale.asmx', live: 'https://www.nafatransfert.com/ws/sale/Sale.asmx', tools: ['txn_query', 'rates'], extra: ['Payer Countries'], crossRates: [
    { pair: 'GBP to EUR', factor: '0.98', fallback: '1.14' },
    { pair: 'USD to EUR', factor: '0.98', fallback: '0.82' },
  ], supportsOverrideRates: true },
  { slug: 'small-world', name: 'Small World', category: 'Payer', defaultStatus: 'active', staging: '', live: '', tools: ['txn_query', 'balance', 'rates'], extra: ['Payer Countries & Refresh Banks', 'Import Payout Reps (CSV)', 'Automation & Promo Settings', 'CS Emails'], supportsCancel: true, supportsOverrideRates: true, balancesDemo: [
    { branch: 'Small World GBP', currency: 'GBP', available: '34,900.00', accountLimit: '120,000.00', txnLimit: '15,000.00' },
    { branch: 'Small World EUR', currency: 'EUR', available: '21,340.00', accountLimit: '100,000.00', txnLimit: '12,000.00' },
    { branch: 'Small World USD', currency: 'USD', available: '48,120.00', accountLimit: '150,000.00', txnLimit: '20,000.00' },
  ] },
  { slug: 'stellar', name: 'Stellar', category: 'Forex Partner', defaultStatus: 'inactive', staging: '', live: '', tools: [], extra: ['Base & Issuing Public Keys (Read-Only)'] },
  { slug: 'swerve-pay', name: 'SwervePay', category: 'Payment Collection Integration', defaultStatus: 'inactive', staging: '', live: '', tools: ['txn_query'], extra: [] },
  { slug: 'threeline', name: 'Threeline', category: 'Payment Collection Integration', defaultStatus: 'active', staging: 'https://magtipon.buildbankng.com/api/v1/', live: 'https://magtipon.buildbankng.com/api/v1/', tools: ['txn_query'], extra: [], hasPrefix: true },
  { slug: 'voo-canada', name: 'VooCanada', category: 'Payer', defaultStatus: 'inactive', health: 'error', healthMsg: 'Staging error: "Invalid Api Key or ClientId" — all country/service dropdowns empty.', staging: '', live: '', tools: ['txn_query', 'providers'], extra: [], countryMode: 'multi', providerTypes: ['Banks', 'Wallets', 'Services'] },
  { slug: 'wema-bank', name: 'WemaBank', category: 'Payer', defaultStatus: 'active', staging: '', live: '', tools: ['txn_query', 'providers'], extra: [], countryMode: 'single', countryLabel: 'Nigeria (NG)', providerTypes: ['Banks'] },
  { slug: 'zeepay', name: 'Zeepay', category: 'Payer', defaultStatus: 'active', staging: '', live: '', tools: ['txn_query'], extra: [] },
  { slug: 'zenith-bank', name: 'ZenithBank', category: 'Payer', defaultStatus: 'inactive', staging: '', live: '', tools: ['txn_query'], extra: [] },
];

const SEED_PAYER_COUNTRIES = [
  ['cash-express', 'Cameroon', 'CMR'],
  ['omnex', 'Abkhazia', 'ABK'],
  ['omnex', 'Zambia', 'ZMB'],
  ['small-world', 'Jamaica', 'JAM'],
  ['money-trans', 'Ghana', 'GHA'],
  ['money-trans', 'Mali', 'MLI'],
  ['money-trans', 'Niger', 'NER'],
  ['money-trans', 'Nigeria', 'NGA'],
  ['money-trans', 'Senegal', 'SEN'],
  ['sikacash', 'Benin', 'BEN'],
  ['sikacash', 'Burkina Faso', 'BFA'],
  ['sikacash', 'Cameroon', 'CMR'],
  ['sikacash', 'Ivory Coast', 'CIV'],
  ['sikacash', 'Mali', 'MLI'],
  ['sikacash', 'Senegal', 'SEN'],
  ['sikacash', 'Togo', 'TGO'],
];

const SEED_OVERRIDE_RATES = [
  ['flex-money', 'GBP > KES', '164.50', 1],
  ['flex-money', 'USD > KES', '129.20', 1],
  ['junipay', 'USD > GHS', '15.40', 1],
  ['remit-core', 'GBP > KES', '100.00', 1],
  ['remit-core', 'USD > KES', '12.00', 1],
];

const SHARED_UTILITIES = [
  { slug: 'name-enquiry', name: 'Name Enquiry', desc: 'Cross-partner beneficiary bank account name verification by Country, Provider, and Account Number.', legacyPath: '/Integration/Name-Enquiry' },
  { slug: 'payer-bank-transfer-settings', name: 'Payer Bank Transfer Settings', desc: 'Configure bank transfer routing settings across 55 supported payers.', legacyPath: '/Integration/PayerBankTransferSettings' },
];

const SAMPLE_PROVIDERS = {
  Banks: [
    { code: '011', name: 'First Bank of Nigeria', country: 'NG / NGN' },
    { code: '058', name: 'Guaranty Trust Bank (GTBank)', country: 'NG / NGN' },
    { code: '044', name: 'Access Bank', country: 'NG / NGN' },
    { code: '033', name: 'United Bank for Africa (UBA)', country: 'NG / NGN' },
    { code: '057', name: 'Zenith Bank', country: 'NG / NGN' },
  ],
  'Mobile Money': [
    { code: 'MPESA_KE', name: 'M-Pesa Kenya', country: 'KE / KES' },
    { code: 'AIRTEL_KE', name: 'Airtel Money Kenya', country: 'KE / KES' },
    { code: 'MTN_GH', name: 'MTN Mobile Money Ghana', country: 'GH / GHS' },
  ],
  Merchants: [
    { code: 'F3009D9E-FD0B-4AF9-8151-3BEF3FD903ED', name: 'Aba Electric', country: 'NG / NGN' },
    { code: '0E37259D-20B2-4F88-B8CE-76A1D4EFC9A0', name: 'ACCESBET', country: 'NG / NGN' },
    { code: '04f384d5-0b8e-4d21-bff4-a441ca44c6f1', name: 'African Cable Television', country: 'NG / NGN' },
    { code: '41512450-E0D6-4C95-BE9D-E9562D337977', name: 'Ade Chemical Store', country: 'NG / NGN' },
    { code: '7A80BEAB-78D0-4E6D-85A1-708818D648F0', name: 'Ae Technologies Ltd', country: 'NG / NGN' },
    { code: '13B5041B-7143-46B1-9A88-F355AD7EA1EC', name: 'Abuja Electricity Distribution Company', country: 'NG / NGN' },
    { code: '080bd4e1-afef-40fc-ba62-bb60bfe27937', name: 'Afmobi Nigeria Ltd', country: 'NG / NGN' },
    { code: '41ae5b4e-7238-420e-ac9a-c00a80e36daf', name: 'Afritickets', country: 'NG / NGN' },
    { code: 'BA6BD607-270A-4B4D-932A-7AA3B7F37744', name: 'Arik Air Limited', country: 'NG / NGN' },
    { code: '9A1DC054-9771-445E-8247-E9146B30D55F', name: 'Astropay Inc', country: 'NG / NGN' },
    { code: '93CB6363-B065-483C-B235-EA255436B5E0', name: 'Benin Electricity Distribution Company', country: 'NG / NGN' },
    { code: 'B716D9A3-0FF6-4A2A-A0FA-DFFCEE89C197', name: 'BET9JA', country: 'NG / NGN' },
    { code: '477D77D3-3874-4E71-8259-5A26A2E4A48D', name: 'BetKing', country: 'NG / NGN' },
    { code: 'C6E0CBB3-A9B0-4915-B7F0-0EEBDBE299DA', name: 'Betway Sports Betting', country: 'NG / NGN' },
    { code: 'C4144415-EB37-48B1-8ED4-B07943F2BC54', name: 'Boku', country: 'NG / NGN' },
    { code: '01ADEF7C-36A2-4EF3-B2FD-1A9FBF350BE9', name: 'Branch', country: 'NG / NGN' },
    { code: 'DCBF3408-9B44-43D4-9675-2023172CA7E3', name: 'Btransfer Limited', country: 'NG / NGN' },
  ],
  Billers: [
    { code: 'QT_UG_01', name: 'Stanbic Bank Uganda', country: 'UG / UGX' },
    { code: 'QT_UG_02', name: 'Centenary Bank Uganda', country: 'UG / UGX' },
  ],
  Wallets: [
    { code: 'VOO_WAL_01', name: 'Interac e-Transfer Wallet', country: 'CA / CAD' },
  ],
  Services: [
    { code: 'VOO_SVC_01', name: 'Direct Bank Deposit', country: 'CA / CAD' },
  ],
};

function registerPartnerIntegrationsRoutes(app, dbq) {
  let initialized = false;

  async function ensureTables() {
    if (initialized) return;
    await dbq.run(`CREATE TABLE IF NOT EXISTS partner_integrations_state (
      slug TEXT PRIMARY KEY,
      status TEXT NOT NULL,
      reason TEXT DEFAULT '',
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    )`);
    await dbq.run(`CREATE TABLE IF NOT EXISTS partner_payer_countries (
      slug TEXT NOT NULL,
      country_name TEXT NOT NULL,
      iso3 TEXT NOT NULL,
      PRIMARY KEY (slug, iso3)
    )`);
    await dbq.run(`CREATE TABLE IF NOT EXISTS partner_override_rates (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL,
      rate_pair TEXT NOT NULL,
      rate_value TEXT NOT NULL,
      is_active INTEGER DEFAULT 1
    )`);

    const existingCountries = await dbq.get('SELECT COUNT(*) as cnt FROM partner_payer_countries');
    if (!existingCountries || existingCountries.cnt === 0) {
      for (const [slug, name, iso3] of SEED_PAYER_COUNTRIES) {
        await dbq.run('INSERT OR IGNORE INTO partner_payer_countries (slug, country_name, iso3) VALUES (?, ?, ?)', [slug, name, iso3]);
      }
    }

    const existingRates = await dbq.get('SELECT COUNT(*) as cnt FROM partner_override_rates');
    if (!existingRates || existingRates.cnt === 0) {
      for (const [slug, pair, val, active] of SEED_OVERRIDE_RATES) {
        await dbq.run('INSERT INTO partner_override_rates (slug, rate_pair, rate_value, is_active) VALUES (?, ?, ?, ?)', [slug, pair, val, active]);
      }
    }
    initialized = true;
  }

  // GET all partners + shared utilities + country catalog
  app.get('/api/partner-integrations', async (req, res) => {
    try {
      await ensureTables();
      const statusRows = await dbq.all('SELECT * FROM partner_integrations_state');
      const statusMap = new Map(statusRows.map((r) => [r.slug, r]));
      const countryRows = await dbq.all('SELECT * FROM partner_payer_countries ORDER BY country_name ASC');
      const rateRows = await dbq.all('SELECT * FROM partner_override_rates ORDER BY id ASC');

      const partners = BASE_PARTNERS.map((p) => {
        const st = statusMap.get(p.slug);
        return {
          ...p,
          status: st ? st.status : p.defaultStatus,
          statusReason: st ? st.reason : '',
          statusUpdatedAt: st ? st.updated_at : null,
          payerCountries: countryRows.filter((c) => c.slug === p.slug).map((c) => ({ name: c.country_name, iso3: c.iso3 })),
          overrideRates: rateRows.filter((r) => r.slug === p.slug).map((r) => ({ id: r.id, pair: r.rate_pair, rate: r.rate_value, active: !!r.is_active })),
        };
      });

      res.json({
        partners,
        sharedUtilities: SHARED_UTILITIES,
        countryCatalog: COUNTRY_CATALOG,
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // PATCH Active / Inactive status
  app.patch('/api/partner-integrations/:slug/status', async (req, res) => {
    try {
      await ensureTables();
      const { slug } = req.params;
      const { status, reason = '' } = req.body || {};
      if (!['active', 'inactive'].includes(status)) {
        return res.status(400).json({ error: 'status must be active or inactive' });
      }
      const now = new Date().toISOString();
      await dbq.run(
        `INSERT INTO partner_integrations_state (slug, status, reason, updated_at)
         VALUES (?, ?, ?, ?)
         ON CONFLICT(slug) DO UPDATE SET status=excluded.status, reason=excluded.reason, updated_at=excluded.updated_at`,
        [slug, status, reason, now]
      );
      res.json({ success: true, slug, status, reason, updatedAt: now });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // POST add payer country
  app.post('/api/partner-integrations/:slug/payer-countries', async (req, res) => {
    try {
      await ensureTables();
      const { slug } = req.params;
      const { iso3 } = req.body || {};
      const country = COUNTRY_CATALOG.find((c) => c.iso3 === iso3);
      if (!country) return res.status(400).json({ error: 'Invalid ISO3 country code' });
      await dbq.run(
        'INSERT OR IGNORE INTO partner_payer_countries (slug, country_name, iso3) VALUES (?, ?, ?)',
        [slug, country.name, country.iso3]
      );
      const rows = await dbq.all('SELECT country_name as name, iso3 FROM partner_payer_countries WHERE slug = ? ORDER BY country_name ASC', [slug]);
      res.json({ success: true, payerCountries: rows });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // DELETE remove payer country
  app.delete('/api/partner-integrations/:slug/payer-countries/:iso3', async (req, res) => {
    try {
      await ensureTables();
      const { slug, iso3 } = req.params;
      await dbq.run('DELETE FROM partner_payer_countries WHERE slug = ? AND iso3 = ?', [slug, iso3]);
      const rows = await dbq.all('SELECT country_name as name, iso3 FROM partner_payer_countries WHERE slug = ? ORDER BY country_name ASC', [slug]);
      res.json({ success: true, payerCountries: rows });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // POST add override rate
  app.post('/api/partner-integrations/:slug/override-rates', async (req, res) => {
    try {
      await ensureTables();
      const { slug } = req.params;
      const { pair, rate } = req.body || {};
      if (!pair || !rate) return res.status(400).json({ error: 'pair and rate are required' });
      await dbq.run('INSERT INTO partner_override_rates (slug, rate_pair, rate_value, is_active) VALUES (?, ?, ?, 1)', [slug, pair.trim(), String(rate).trim()]);
      const rows = await dbq.all('SELECT id, rate_pair as pair, rate_value as rate, is_active as active FROM partner_override_rates WHERE slug = ? ORDER BY id ASC', [slug]);
      res.json({ success: true, overrideRates: rows.map((r) => ({ ...r, active: !!r.active })) });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // PATCH edit override rate (rate value and/or active status)
  app.patch('/api/partner-integrations/:slug/override-rates/:id', async (req, res) => {
    try {
      await ensureTables();
      const { slug, id } = req.params;
      const { rate, active } = req.body || {};
      if (rate === undefined && active === undefined) {
        return res.status(400).json({ error: 'Provide rate and/or active to update' });
      }
      const existing = await dbq.get('SELECT * FROM partner_override_rates WHERE slug = ? AND id = ?', [slug, id]);
      if (!existing) return res.status(404).json({ error: 'Override rate not found' });
      const nextRate = rate !== undefined ? String(rate).trim() : existing.rate_value;
      const nextActive = active !== undefined ? (active ? 1 : 0) : existing.is_active;
      await dbq.run(
        'UPDATE partner_override_rates SET rate_value = ?, is_active = ? WHERE slug = ? AND id = ?',
        [nextRate, nextActive, slug, id]
      );
      const rows = await dbq.all('SELECT id, rate_pair as pair, rate_value as rate, is_active as active FROM partner_override_rates WHERE slug = ? ORDER BY id ASC', [slug]);
      res.json({ success: true, overrideRates: rows.map((r) => ({ ...r, active: !!r.active })) });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // DELETE override rate
  app.delete('/api/partner-integrations/:slug/override-rates/:id', async (req, res) => {
    try {
      await ensureTables();
      const { slug, id } = req.params;
      await dbq.run('DELETE FROM partner_override_rates WHERE slug = ? AND id = ?', [slug, id]);
      const rows = await dbq.all('SELECT id, rate_pair as pair, rate_value as rate, is_active as active FROM partner_override_rates WHERE slug = ? ORDER BY id ASC', [slug]);
      res.json({ success: true, overrideRates: rows.map((r) => ({ ...r, active: !!r.active })) });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // POST simulated standardized operational actions (prototype endpoints)
  app.post('/api/partner-integrations/:slug/actions/:action', async (req, res) => {
    const { slug, action } = req.params;
    const partner = BASE_PARTNERS.find((p) => p.slug === slug);
    const body = req.body || {};
    const now = new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC';

    if (action === 'txn-query') {
      const tun = (body.tun || body.oid || 'FT2026121200481').trim();
      const prefix = (body.prefix || '').trim();
      const normalized = prefix ? `${prefix}-${tun}` : tun;
      return res.json({
        success: true,
        reference: normalized,
        status: 'PAID',
        rawStatus: '00 - Transaction Settled',
        amount: 'GBP 250.00 → NGN 512,500.00',
        updatedAt: now,
        rawPayload: { partner: partner?.name || slug, normalizedRef: normalized, code: '00', settled: true, timestamp: now },
      });
    }

    if (action === 'providers') {
      const type = body.type || 'Banks';
      if (slug === 'paga-fransted' && type === 'Mobile Money') {
        return res.json({
          success: true,
          type,
          providers: [
            { code: 'B6780465-FEC4-4743-ACDE-9101E2991806', name: 'GLO', country: 'NG / NGN' },
            { code: '42419156-DD57-4737-8373-20678CD9AA29', name: 'MTN', country: 'NG / NGN' },
            { code: 'ACCF5E64-8FB2-47FF-9833-39EF482A6747', name: 'Airtel', country: 'NG / NGN' },
            { code: '8FCC90BA-D339-4EA8-811F-55F1651A9FAB', name: '9Mobile', country: 'NG / NGN' },
          ],
        });
      }
      return res.json({
        success: true,
        type,
        providers: SAMPLE_PROVIDERS[type] || SAMPLE_PROVIDERS.Banks,
      });
    }

    if (action === 'balance') {
      const list = partner?.balancesDemo
        ? partner.balancesDemo.map((b) => ({ ...b, refreshedAt: now }))
        : [
            {
              ...(partner?.balanceDemo || { branch: `${partner?.name || slug} Settlement`, currency: 'USD', available: '28,450.00', accountLimit: '75,000.00', txnLimit: '10,000.00' }),
              refreshedAt: now,
            },
          ];
      return res.json({ success: true, balance: list[0], balances: list });
    }

    if (action === 'reports') {
      return res.json({
        success: true,
        delivery: body.email ? 'email' : 'table',
        message: body.email ? `Report queued for delivery to ${body.email}` : 'Fetched 3 sample transactions for the selected date range.',
        rows: [
          { ref: 'FT2026121200481', date: '2026-12-12 10:15 UTC', amount: '250.00', currency: 'GBP', status: 'Paid', beneficiary: 'Adewale Olusegun' },
          { ref: 'FT2026121100319', date: '2026-12-11 16:40 UTC', amount: '400.00', currency: 'GBP', status: 'Paid', beneficiary: 'Chukwuma Okafor' },
          { ref: 'FT2026121000104', date: '2026-12-10 09:05 UTC', amount: '125.00', currency: 'USD', status: 'Pending', beneficiary: 'Grace Wanjiku' },
        ],
      });
    }

    if (action === 'rate-check') {
      const from = body.from || 'GBP';
      const to = body.to || 'KES';
      const amount = Number(body.amount || 100);
      const rate = to === 'NGN' ? 2050.25 : to === 'KES' ? 164.82 : to === 'GHS' ? 19.45 : 1.27;
      return res.json({
        success: true,
        from,
        to,
        rate: rate.toFixed(4),
        amount,
        converted: (amount * rate).toFixed(2),
        checkedAt: now,
      });
    }

    res.json({ success: true, message: `Action "${action}" executed for ${partner?.name || slug} (Prototype Mode)`, timestamp: now });
  });
}

module.exports = registerPartnerIntegrationsRoutes;
