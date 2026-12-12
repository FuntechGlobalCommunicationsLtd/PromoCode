import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './PartnerIntegrations.css';

const CURRENCY_OPTIONS = [
  { code: 'GBP', name: 'British Pound Sterling' },
  { code: 'USD', name: 'US Dollar' },
  { code: 'EUR', name: 'Euro' },
  { code: 'NGN', name: 'Nigerian Naira' },
  { code: 'KES', name: 'Kenyan Shilling' },
  { code: 'GHS', name: 'Ghanaian Cedi' },
  { code: 'UGX', name: 'Ugandan Shilling' },
  { code: 'XOF', name: 'West African CFA Franc' },
  { code: 'XAF', name: 'Central African CFA Franc' },
  { code: 'ZAR', name: 'South African Rand' },
  { code: 'CAD', name: 'Canadian Dollar' },
  { code: 'AUD', name: 'Australian Dollar' },
  { code: 'AED', name: 'UAE Dirham' },
  { code: 'INR', name: 'Indian Rupee' },
  { code: 'TZS', name: 'Tanzanian Shilling' },
  { code: 'ZMW', name: 'Zambian Kwacha' },
  { code: 'JMD', name: 'Jamaican Dollar' },
  { code: 'BRL', name: 'Brazilian Real' },
];

const CurrencyAutocomplete = ({ label, value, onChange, placeholder }) => {
  const [open, setOpen] = useState(false);
  const query = value.trim().toLowerCase();
  const matches = CURRENCY_OPTIONS.filter(
    (c) => !query || c.code.toLowerCase().includes(query) || c.name.toLowerCase().includes(query)
  );

  return (
    <div className="pi-field" style={{ minWidth: 190, position: 'relative' }}>
      <label>{label} <span className="req">*</span></label>
      <input
        className="pi-input"
        value={value}
        placeholder={placeholder}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        onChange={(e) => {
          onChange(e.target.value.toUpperCase());
          setOpen(true);
        }}
        autoComplete="off"
      />
      {open && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            marginTop: 4,
            background: '#ffffff',
            border: '1px solid #e5e7eb',
            borderRadius: 8,
            boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
            maxHeight: 190,
            overflowY: 'auto',
            zIndex: 50,
          }}
        >
          {matches.length === 0 ? (
            <div style={{ padding: '8px 10px', fontSize: 12, color: '#6b7280' }}>No matching currency</div>
          ) : (
            matches.map((c) => (
              <div
                key={c.code}
                onMouseDown={(e) => {
                  e.preventDefault();
                  onChange(c.code);
                  setOpen(false);
                }}
                style={{
                  padding: '7px 10px',
                  fontSize: 12.5,
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 8,
                  borderBottom: '1px solid #f3f4f6',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = '#fff8f5'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = '#ffffff'; }}
              >
                <strong>{c.code}</strong>
                <span style={{ color: '#6b7280', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.name}</span>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

const DEFAULT_CS_EMAILS = [
  { iso3: 'GBR', emails: 'investigations@moneytrans.eu,ACS@moneytrans.eu,assistenzaclienti@moneytrans.eu,operadores@moneytrans.eu,bisoye@funtechcom.com' },
  { iso3: 'COD', emails: '' },
  { iso3: 'PRT', emails: '' },
  { iso3: 'BEL', emails: 'investigations@moneytrans.eu,ACS@moneytrans.eu,assistenzaclienti@moneytrans.eu,operadores@moneytrans.eu,bisoye@funtechcom.com' },
  { iso3: 'ITA', emails: 'investigations@moneytrans.eu,ACS@moneytrans.eu,assistenzaclienti@moneytrans.eu,operadores@moneytrans.eu,bisoye@funtechcom.com' },
  { iso3: 'USA', emails: '' },
  { iso3: 'ESP', emails: 'investigations@moneytrans.eu,ACS@moneytrans.eu,assistenzaclienti@moneytrans.eu,operadores@moneytrans.eu,bisoye@funtechcom.com' },
  { iso3: 'FRA', emails: 'investigations@moneytrans.eu,ACS@moneytrans.eu,assistenzaclienti@moneytrans.eu,operadores@moneytrans.eu,bisoye@funtechcom.com' },
  { iso3: 'NLD', emails: 'investigations@moneytrans.eu,ACS@moneytrans.eu,assistenzaclienti@moneytrans.eu,operadores@moneytrans.eu,bisoye@funtechcom.com' },
  { iso3: 'CMR', emails: 'investigations@moneytrans.eu,bisoye@funtechcom.com' },
];

const MONEYTRANS_PAYERS = [
  { name: 'AWA - Awash International Bank', id: '1185', country: 'Ethiopia', cash: true, bank: false, momo: false },
  { name: 'RFS - Reliance Financial Services', id: '1778', country: 'Gambia, The', cash: true, bank: false, momo: false },
  { name: 'COM - Changes Express', id: '1148', country: 'Cameroon', cash: true, bank: false, momo: false },
  { name: 'MTC - MoneyTrans RDC', id: '167', country: 'Congo, (Congo - Kinshasa)', cash: true, bank: false, momo: false },
  { name: 'BHC - BHCI', id: '1882', country: "Cote d'Ivoire (Ivory Coast)", cash: true, bank: false, momo: false },
  { name: 'AIF - Afro Int. Forex', id: '65', country: 'Sierra Leone', cash: true, bank: false, momo: false },
  { name: 'VIR - Virunga Express', id: '1322', country: 'Rwanda', cash: true, bank: false, momo: false },
  { name: 'PUL - Pay Uganda Limited', id: '1140', country: 'Uganda', cash: true, bank: false, momo: true },
  { name: 'BRM - Remessa Expressa - Bank deposit', id: '67', country: 'Brazil', cash: false, bank: true, momo: false },
  { name: 'CAP - Capped', id: '1241', country: 'Congo, (Congo - Brazzaville)', cash: true, bank: false, momo: false },
  { name: 'ABL - Allied Bank Limited - ABL', id: '1139', country: 'Pakistan', cash: true, bank: true, momo: false },
  { name: 'MAF - Mukuru', id: '2260', country: 'South Africa', cash: true, bank: false, momo: false },
  { name: '1AF - Ghana Commercial Bank', id: '1694', country: 'Ghana', cash: true, bank: false, momo: false },
  { name: 'GAO - Upesi Money Transfer', id: '1948', country: 'Kenya', cash: true, bank: true, momo: false },
  { name: 'MTA - ORABANK & COFINA', id: '2394', country: 'Senegal', cash: true, bank: false, momo: false },
  { name: 'GAO - M-Pesa (mobile phone money transfer)', id: '1952', country: 'Kenya', cash: false, bank: false, momo: true },
  { name: 'MTA - Orabank Benin', id: '2324', country: 'Benin', cash: true, bank: false, momo: false },
  { name: "MTA - Banque de l'Atlantique", id: '2293', country: 'Niger', cash: true, bank: false, momo: false },
  { name: 'IBC - Interaix Forex Bureau', id: '2355', country: 'Tanzania', cash: true, bank: false, momo: false },
  { name: '1AF - 1st African Financial Services', id: '61', country: 'Ghana', cash: true, bank: false, momo: false },
];

const OMNEX_PAYERS = [
  { name: 'First Apple, Inc', id: '165501', country: 'Ghana', cash: true, bank: true, momo: false },
  { name: 'Funtech Global Communications Ltd.', id: '158701', country: 'Kenya', cash: true, bank: true, momo: true },
  { name: 'Unitilink', id: '168201', country: 'Ghana', cash: true, bank: true, momo: true },
  { name: 'Toubapay', id: '166401', country: 'Senegal', cash: true, bank: false, momo: false },
  { name: 'La Poste / Sonapost', id: '119411', country: 'Senegal', cash: true, bank: false, momo: false },
  { name: 'Connect Plus', id: '169501', country: 'Brazil', cash: false, bank: true, momo: false },
  { name: 'Albi', id: '167601', country: 'Guinea', cash: true, bank: false, momo: false },
  { name: 'Albi', id: '167701', country: 'Guinea', cash: false, bank: true, momo: false },
  { name: 'Acc Brazil Bank Deposit', id: '171302', country: 'Brazil', cash: false, bank: true, momo: false },
  { name: 'Jalloh', id: '165101', country: 'Guinea', cash: true, bank: true, momo: false },
  { name: 'Joni Joni', id: '158806', country: 'Senegal', cash: true, bank: false, momo: false },
  { name: 'Bnb', id: '167602', country: 'Guinea', cash: true, bank: false, momo: false },
  { name: 'Refitok', id: '163501', country: 'Kenya', cash: true, bank: false, momo: true },
  { name: 'Brm (Banque Regionale De Marches)', id: '169401', country: 'Senegal', cash: true, bank: true, momo: false },
  { name: 'Apg', id: '164707', country: 'Senegal', cash: true, bank: true, momo: true },
  { name: 'Payment Anywhere', id: '172901', country: 'Senegal', cash: true, bank: false, momo: false },
  { name: 'Travelex', id: '168401', country: 'Brazil', cash: false, bank: true, momo: false },
  { name: 'Msbb Money Ltd', id: '119401', country: 'Brazil', cash: false, bank: true, momo: false },
  { name: 'La Poste', id: '168601', country: 'Senegal', cash: true, bank: true, momo: false },
  { name: 'Bayba Gambia & Trust Bank', id: '158804', country: 'Gambia, The', cash: true, bank: false, momo: false },
  { name: 'Terrapay', id: '173701', country: 'Tanzania', cash: false, bank: false, momo: true },
];

const TOOL_LABELS = {
  txn_query: 'Txn Query',
  providers: 'Service Providers',
  balance: 'Balance',
  reports: 'Reports',
  rates: 'Rates',
};

const hostOf = (url) => {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
};

const CategoryBadge = ({ category }) => {
  if (category === 'Payer') return <span className="pi-badge pi-badge-payer">Payer</span>;
  if (category === 'Forex Partner') return <span className="pi-badge pi-badge-forex">Forex Partner</span>;
  return <span className="pi-badge pi-badge-collection">Payment Collection</span>;
};

export default function PartnerIntegrations() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [partners, setPartners] = useState([]);
  const [sharedUtilities, setSharedUtilities] = useState([]);
  const [countryCatalog, setCountryCatalog] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState('');

  // List view filters
  const [listTab, setListTab] = useState('active');
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');

  // Workspace view states
  const [activeToolTab, setActiveToolTab] = useState('');
  const [providerSubTab, setProviderSubTab] = useState('Banks');
  const [tunInput, setTunInput] = useState('FT2026121200481');
  const [cancelReasonInput, setCancelReasonInput] = useState('');
  const [prefixInput, setPrefixInput] = useState('991');
  const [oidLocation, setOidLocation] = useState('');
  const [queryResult, setQueryResult] = useState(null);
  const [providersList, setProvidersList] = useState([]);
  const [providerSearch, setProviderSearch] = useState('');
  const [providerPageSize, setProviderPageSize] = useState(10);
  const [providerPage, setProviderPage] = useState(1);
  const [balanceList, setBalanceList] = useState([]);
  const [selectedBalanceCurrency, setSelectedBalanceCurrency] = useState('ALL');
  const [settlementAccounts, setSettlementAccounts] = useState([]);
  const [currenciesList, setCurrenciesList] = useState([]);
  const [omnexPayerSearch, setOmnexPayerSearch] = useState('');
  const [omnexPayersOpen, setOmnexPayersOpen] = useState(false);
  const [mtPayerSearch, setMtPayerSearch] = useState('');
  const [mtPayersOpen, setMtPayersOpen] = useState(false);
  const [csEmailsOpen, setCsEmailsOpen] = useState(false);
  const [csEmailsRows, setCsEmailsRows] = useState(DEFAULT_CS_EMAILS);
  const [pfMerchant, setPfMerchant] = useState('African Cable Television');
  const [pfBillerItems, setPfBillerItems] = useState([]);
  const [pfOperator, setPfOperator] = useState('MTN Direct Top-up (Prepaid)');
  const [pfOperatorPacks, setPfOperatorPacks] = useState([]);
  const [remitConfigsLoaded, setRemitConfigsLoaded] = useState(false);
  const [setRateOpen, setSetRateOpen] = useState(false);
  const [reportResult, setReportResult] = useState(null);
  const [reportEmail, setReportEmail] = useState('ops@mito.money');
  const [rateCheckResult, setRateCheckResult] = useState(null);
  const [rateFrom, setRateFrom] = useState('GBP');
  const [rateTo, setRateTo] = useState('KES');
  const [rateAmount, setRateAmount] = useState('100');
  const [mtCountry, setMtCountry] = useState('Nigeria');
  const [mtCurrency, setMtCurrency] = useState('NGN');
  const [mtDelivery, setMtDelivery] = useState('Bank Deposit');
  const [mtProvider, setMtProvider] = useState('First Bank of Nigeria');
  const [mtAmountMode, setMtAmountMode] = useState('Send Amount');
  const [mtAmount, setMtAmount] = useState('');
  const [selectedCountryToAdd, setSelectedCountryToAdd] = useState('');
  const [newSendCurrency, setNewSendCurrency] = useState('');
  const [newReceiveCurrency, setNewReceiveCurrency] = useState('');
  const [newRate, setNewRate] = useState('');
  const [editingRateId, setEditingRateId] = useState(null);
  const [editingRateValue, setEditingRateValue] = useState('');
  const [editingRateActive, setEditingRateActive] = useState(true);

  // Modal state
  const [modal, setModal] = useState(null);
  const [modalReason, setModalReason] = useState('');

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast((curr) => (curr === msg ? '' : curr)), 3000);
  }, []);

  const loadData = useCallback(async () => {
    try {
      const res = await fetch('/api/partner-integrations');
      const data = await res.json();
      setPartners(data.partners || []);
      setSharedUtilities(data.sharedUtilities || []);
      setCountryCatalog(data.countryCatalog || []);
    } catch (err) {
      showToast('Failed to load partner integrations.');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const currentPartner = slug ? partners.find((p) => p.slug === slug) : null;

  useEffect(() => {
    if (currentPartner) {
      setActiveToolTab(currentPartner.tools.length > 0 ? currentPartner.tools[0] : 'additional');
      setProviderSubTab((currentPartner.providerTypes && currentPartner.providerTypes[0]) || 'Banks');
      setQueryResult(null);
      setCancelReasonInput('');
      setProvidersList([]);
      setProviderSearch('');
      setProviderPage(1);
      setBalanceList([]);
      setSelectedBalanceCurrency('ALL');
      setSettlementAccounts([]);
      setCurrenciesList([]);
      setOmnexPayersOpen(false);
      setMtPayersOpen(false);
      setCsEmailsOpen(false);
      setPfBillerItems([]);
      setPfOperatorPacks([]);
      setRemitConfigsLoaded(false);
      setSetRateOpen(false);
      setReportResult(null);
      setRateCheckResult(null);
      setSelectedCountryToAdd('');
    }
  }, [currentPartner?.slug]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleToggleStatus = (partner) => {
    const goingInactive = partner.status === 'active';
    setModalReason('');
    setModal({
      title: goingInactive ? `Mark "${partner.name}" as Inactive?` : `Reactivate "${partner.name}"?`,
      body: goingInactive
        ? `${partner.name} will move to the Inactive Partners tab so it no longer clutters daily operations. Historical configuration remains preserved.`
        : `${partner.name} will move back to the Active Partners tab.`,
      requireReason: goingInactive,
      onConfirm: async (reason) => {
        const res = await fetch(`/api/partner-integrations/${partner.slug}/status`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: goingInactive ? 'inactive' : 'active', reason }),
        });
        if (res.ok) {
          await loadData();
          showToast(goingInactive ? `${partner.name} moved to Inactive` : `${partner.name} reactivated`);
        }
      },
    });
  };

  const handleAddPayerCountry = async (partnerSlug) => {
    if (!selectedCountryToAdd) {
      showToast('Please select a country first.');
      return;
    }
    const res = await fetch(`/api/partner-integrations/${partnerSlug}/payer-countries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ iso3: selectedCountryToAdd }),
    });
    if (res.ok) {
      await loadData();
      setSelectedCountryToAdd('');
      showToast(`Added ${selectedCountryToAdd} to Payout Enabled Countries`);
    }
  };

  const handleRemovePayerCountry = async (partnerSlug, iso3) => {
    const res = await fetch(`/api/partner-integrations/${partnerSlug}/payer-countries/${iso3}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      await loadData();
      showToast(`Removed ${iso3} from Payout Enabled Countries`);
    }
  };

  const handleAddOverrideRate = async (partnerSlug) => {
    const send = newSendCurrency.trim().toUpperCase();
    const receive = newReceiveCurrency.trim().toUpperCase();
    if (!send || !receive || !newRate.trim()) {
      showToast('Select Send Currency, Receive Currency, and enter an Override Rate.');
      return;
    }
    if (send === receive) {
      showToast('Send Currency and Receive Currency must be different.');
      return;
    }
    const pair = `${send} > ${receive}`;
    const res = await fetch(`/api/partner-integrations/${partnerSlug}/override-rates`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pair, rate: newRate }),
    });
    if (res.ok) {
      await loadData();
      setNewSendCurrency('');
      setNewReceiveCurrency('');
      setNewRate('');
      showToast(`Override rate added (${pair})`);
    }
  };

  const handleSaveEditOverrideRate = async (partnerSlug, id) => {
    if (!editingRateValue.trim()) {
      showToast('Please enter a valid Override Rate.');
      return;
    }
    const res = await fetch(`/api/partner-integrations/${partnerSlug}/override-rates/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ rate: editingRateValue.trim(), active: editingRateActive }),
    });
    if (res.ok) {
      setEditingRateId(null);
      await loadData();
      showToast('Override rate updated');
    }
  };

  const handleDeleteOverrideRate = async (partnerSlug, id) => {
    const res = await fetch(`/api/partner-integrations/${partnerSlug}/override-rates/${id}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      await loadData();
      showToast('Override rate deleted');
    }
  };

  const runAction = async (partnerSlug, action, payload = {}) => {
    const res = await fetch(`/api/partner-integrations/${partnerSlug}/actions/${action}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return res.json();
  };

  if (loading) {
    return (
      <div className="pi-wrap">
        <div className="pi-card" style={{ padding: 32, textAlign: 'center', color: '#6b7280' }}>
          Loading Partner Integrations…
        </div>
      </div>
    );
  }

  // --- WORKSPACE VIEW ---
  if (currentPartner) {
    const p = currentPartner;
    const stdTabs = [
      { id: 'txn_query', label: 'Transaction Query' },
      { id: 'providers', label: 'Service Providers' },
      { id: 'balance', label: 'Account Balance' },
      { id: 'reports', label: 'Transaction Reports' },
      { id: 'rates', label: 'Rates & Overrides' },
    ].filter((t) => p.tools.includes(t.id));

    const hasPayerCountries = ['cash-express', 'omnex', 'small-world', 'money-trans', 'sikacash'].includes(p.slug);
    const hasSync = ['omnex', 'money-trans', 'small-world'].includes(p.slug);

    return (
      <div className="pi-wrap">
        <div className="pi-breadcrumb">
          <button className="pi-back-btn" onClick={() => navigate('/configuration/partner-integration')} title="Back to Partner Integration">←</button>
          <button className="pi-crumb-link" onClick={() => navigate('/')}>Home</button> /
          <span>Configuration</span> /
          <button className="pi-crumb-link" onClick={() => navigate('/configuration/partner-integration')}>Partner Integration</button> /
          <strong style={{ color: '#1f2937' }}>{p.name}</strong>
        </div>

        <div className="pi-card">
          <div className="pi-card-header">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <h2 className="pi-title">{p.name}</h2>
                <CategoryBadge category={p.category} />
                <span className={`pi-badge ${p.status === 'active' ? 'pi-badge-active' : 'pi-badge-inactive'}`}>
                  {p.status === 'active' ? 'Active' : 'Inactive'}
                </span>
              </div>
              <div className="pi-url-chips" style={{ marginTop: 8 }}>
                {p.staging ? (
                  <span className="pi-url-chip ok" title={p.staging}>STG: {p.staging}</span>
                ) : (
                  <span className="pi-url-chip none">STG: No URL configured</span>
                )}
                {p.live ? (
                  <span className="pi-url-chip ok" title={p.live}>LIVE: {p.live}</span>
                ) : (
                  <span className="pi-url-chip none">LIVE: No URL configured</span>
                )}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button className="pi-btn-outline" onClick={() => navigate('/configuration/partner-integration')}>← All Partners</button>
              {p.status === 'active' ? (
                <button className="pi-btn-danger" onClick={() => handleToggleStatus(p)}>Mark Inactive</button>
              ) : (
                <button className="pi-btn-success" onClick={() => handleToggleStatus(p)}>Reactivate Partner</button>
              )}
            </div>
          </div>

          <div className="pi-ws-tabs">
            {stdTabs.map((t) => (
              <button
                key={t.id}
                className={`pi-ws-tab ${activeToolTab === t.id ? 'active' : ''}`}
                onClick={() => setActiveToolTab(t.id)}
              >
                {t.label}
              </button>
            ))}
            <button
              className={`pi-ws-tab additional ${activeToolTab === 'additional' ? 'active' : ''}`}
              onClick={() => setActiveToolTab('additional')}
            >
              Additional Tools <span className="pi-tab-count">{p.extra.length}</span>
            </button>
          </div>

          <div className="pi-ws-body">
            {p.health && (
              <div className={`pi-alert ${p.health === 'error' ? 'pi-alert-err' : 'pi-alert-warn'}`}>
                <strong>Staging Health Notice:</strong> {p.healthMsg}
              </div>
            )}

            {/* 1. TRANSACTION QUERY (+ CANCEL TRANSACTION WHERE SUPPORTED) */}
            {activeToolTab === 'txn_query' && (
              <>
                <div className="pi-tool-card">
                  <div className="pi-tool-card-title">Transaction Status Query</div>
                  <div className="pi-tool-card-desc">Query live transaction status directly from {p.name} without leaving Mito Admin.</div>
                  <div className="pi-form-grid">
                    {p.customQuery === 'oid' ? (
                      <>
                        <div className="pi-field">
                          <label>Location Code <span className="req">*</span></label>
                          <input className="pi-input" value={oidLocation} onChange={(e) => setOidLocation(e.target.value)} placeholder="Enter Location Code" />
                        </div>
                        <div className="pi-field">
                          <label>Transaction OID <span className="req">*</span></label>
                          <input className="pi-input" value={tunInput} onChange={(e) => setTunInput(e.target.value)} placeholder="Enter Transaction OID" />
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="pi-field">
                          <label>TUN Transaction Number <span className="req">*</span></label>
                          <input className="pi-input" value={tunInput} onChange={(e) => setTunInput(e.target.value)} placeholder="e.g. FT2026121200481" />
                          <div className="pi-field-hint">
                            Enter the core TUN reference{p.hasPrefix ? ' without item prefix/extension' : ''}.
                          </div>
                        </div>
                        {p.hasPrefix && (
                          <div className="pi-field">
                            <label>Item Prefix / Extension</label>
                            <input className="pi-input" value={prefixInput} onChange={(e) => setPrefixInput(e.target.value)} placeholder="e.g. 99991 or 991" />
                            <div className="pi-field-hint">Backend normalizes &amp; concatenates TUN + extension automatically.</div>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                  <button
                    className="pi-btn-brand"
                    onClick={async () => {
                      const data = await runAction(p.slug, 'txn-query', { tun: tunInput, prefix: p.hasPrefix ? prefixInput : '' });
                      setQueryResult(data);
                      showToast(`Status retrieved from ${p.name}`);
                    }}
                  >
                    Check Status
                  </button>

                  {queryResult && (
                    <div className="pi-result-box">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                        <div><strong>Normalized Reference:</strong> {queryResult.reference}</div>
                        <span className="pi-badge pi-badge-active">● {queryResult.status}</span>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px,1fr))', gap: 10, fontSize: 12.5 }}>
                        <div><span style={{ color: '#6b7280' }}>Partner Raw Status:</span><br /><strong>{queryResult.rawStatus}</strong></div>
                        <div><span style={{ color: '#6b7280' }}>Amount:</span><br /><strong>{queryResult.amount}</strong></div>
                        <div><span style={{ color: '#6b7280' }}>Last Updated:</span><br /><strong>{queryResult.updatedAt}</strong></div>
                      </div>
                    </div>
                  )}
                </div>

                {p.supportsCancel && (
                  <div className="pi-tool-card">
                    <div className="pi-tool-card-title">Cancel Transaction</div>
                    <div className="pi-tool-card-desc">Request cancellation of an unpaid transaction directly with {p.name}.</div>
                    <div className="pi-form-grid">
                      <div className="pi-field">
                        <label>TUN Transaction Number <span className="req">*</span></label>
                        <input
                          className="pi-input"
                          value={tunInput}
                          onChange={(e) => setTunInput(e.target.value)}
                          placeholder="Enter TUN Transaction Number"
                        />
                      </div>
                      {p.cancelRequiresReason && (
                        <div className="pi-field">
                          <label>Cancellation Reason <span className="req">*</span></label>
                          <input
                            className="pi-input"
                            value={cancelReasonInput}
                            onChange={(e) => setCancelReasonInput(e.target.value)}
                            placeholder="e.g. Customer requested refund"
                          />
                        </div>
                      )}
                    </div>
                    <button
                      className="pi-btn-danger"
                      onClick={() => {
                        if (!tunInput.trim()) {
                          showToast('Please enter a TUN Transaction Number.');
                          return;
                        }
                        if (p.cancelRequiresReason && !cancelReasonInput.trim()) {
                          showToast('Please enter a Cancellation Reason.');
                          return;
                        }
                        setModal({
                          title: `Cancel Transaction ${tunInput.trim()} on ${p.name}?`,
                          body: `This will send a live cancellation request to ${p.name} and record an audit entry.`,
                          requireReason: false,
                          onConfirm: async () => {
                            await runAction(p.slug, 'cancel-txn', { tun: tunInput.trim(), reason: cancelReasonInput.trim() });
                            showToast(`Cancellation request sent for ${tunInput.trim()} on ${p.name}`);
                          },
                        });
                      }}
                    >
                      Cancel Transaction
                    </button>
                  </div>
                )}
              </>
            )}

            {/* 2. SERVICE PROVIDERS */}
            {activeToolTab === 'providers' && (
              <div className="pi-tool-card">
                <div className="pi-tool-card-title">Service Providers Directory</div>
                <div className="pi-tool-card-desc">Pull supported Banks, Mobile Money operators, and payout providers directly from {p.name}.</div>
                <div className="pi-sub-pills">
                  {(p.providerTypes || ['Banks']).map((t) => (
                    <button key={t} className={`pi-sub-pill ${providerSubTab === t ? 'active' : ''}`} onClick={() => setProviderSubTab(t)}>
                      {t}
                    </button>
                  ))}
                </div>
                <div className="pi-form-grid">
                  {p.slug === 'voo-canada' ? (
                    <>
                      <div className="pi-field">
                        <label>Country <span className="req">*</span></label>
                        <select className="pi-select">
                          <option>Select Country</option>
                          <option>Canada (CA)</option>
                          <option>Nigeria (NG)</option>
                          <option>Kenya (KE)</option>
                          <option>Ghana (GH)</option>
                        </select>
                      </div>
                      {(providerSubTab === 'Banks' || providerSubTab === 'Services') && (
                        <div className="pi-field">
                          <label>Currency <span className="req">*</span></label>
                          <select className="pi-select">
                            <option>Select Currency</option>
                            <option>CAD</option>
                            <option>USD</option>
                            <option>NGN</option>
                            <option>KES</option>
                          </select>
                        </div>
                      )}
                      {providerSubTab === 'Banks' && (
                        <>
                          <div className="pi-field">
                            <label>Service <span className="req">*</span></label>
                            <select className="pi-select">
                              <option>Select Service</option>
                              <option>Bank Deposit</option>
                              <option>Interac e-Transfer</option>
                            </select>
                          </div>
                          <div className="pi-field">
                            <label>Bank <span className="req">*</span></label>
                            <select className="pi-select">
                              <option>Select Bank</option>
                              <option>Royal Bank of Canada (RBC)</option>
                              <option>TD Canada Trust</option>
                              <option>Scotiabank</option>
                            </select>
                          </div>
                        </>
                      )}
                    </>
                  ) : p.slug === 'instacash' ? (
                    <div className="pi-field">
                      <label>Service Provider (BankAgent) <span className="req">*</span></label>
                      <input className="pi-input" defaultValue="AE01BH" placeholder="e.g. AE01BH" />
                      <div className="pi-field-hint">Configured InstantCash BankAgent code (default: AE01BH).</div>
                    </div>
                  ) : p.slug === 'payaza' ? (
                    <div className="pi-field">
                      <label>Currency <span className="req">*</span></label>
                      <select className="pi-select">
                        <option>NGN</option>
                        <option>GHS</option>
                        <option>KES</option>
                      </select>
                      <div className="pi-field-hint">Filter Payaza bank / provider codes by currency (NGN / GHS / KES).</div>
                    </div>
                  ) : p.slug === 'honeycoin' ? (
                    providerSubTab === 'Mobile Money' ? (
                      <div className="pi-field">
                        <label>Currency <span className="req">*</span></label>
                        <select className="pi-select">
                          <option>KES</option>
                          <option>UGX</option>
                          <option>GHS</option>
                          <option>NGN</option>
                        </select>
                        <div className="pi-field-hint">Honeycoin Mobile Money providers filter by Currency (e.g. KES).</div>
                      </div>
                    ) : (
                      <div className="pi-field">
                        <label>Country (ISO2) <span className="req">*</span></label>
                        <select className="pi-select">
                          <option>Kenya (KE)</option>
                          <option>Uganda (UG)</option>
                          <option>Ghana (GH)</option>
                          <option>Nigeria (NG)</option>
                        </select>
                        <div className="pi-field-hint">Honeycoin Banks filter by Country ISO2 code (e.g. KE).</div>
                      </div>
                    )
                  ) : p.countryMode === 'single' ? (
                    <div className="pi-field">
                      <label>Territory / Country</label>
                      <input className="pi-input" value={p.countryLabel} disabled style={{ background: '#f3f4f6', color: '#6b7280' }} />
                      <div className="pi-field-hint">Single-country partner — territory locked automatically.</div>
                    </div>
                  ) : (
                    <div className="pi-field">
                      <label>Country / Territory (ISO) <span className="req">*</span></label>
                      <select className="pi-select">
                        <option>Kenya (KE · KES)</option>
                        <option>Nigeria (NG · NGN)</option>
                        <option>Ghana (GH · GHS)</option>
                        <option>Uganda (UG · UGX)</option>
                      </select>
                      <div className="pi-field-hint">Multi-country partner — filter by Country ISO or Currency.</div>
                    </div>
                  )}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 14, flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                    <button
                      className="pi-btn-brand"
                      onClick={async () => {
                        const data = await runAction(p.slug, 'providers', { type: providerSubTab });
                        setProvidersList(data.providers || []);
                        setProviderPage(1);
                        showToast(`Fetched ${providerSubTab} from ${p.name}`);
                      }}
                    >
                      {providerSubTab === 'Banks' ? 'Get & Show Banks' : `Get ${providerSubTab}`}
                    </button>
                    <label style={{ fontSize: 12.5, color: '#6b7280', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      Show
                      <select
                        className="pi-select"
                        style={{ height: 32, padding: '0 8px' }}
                        value={providerPageSize}
                        onChange={(e) => { setProviderPageSize(Number(e.target.value)); setProviderPage(1); }}
                      >
                        <option value={5}>5</option>
                        <option value={10}>10</option>
                        <option value={25}>25</option>
                        <option value={9999}>All</option>
                      </select>
                      records
                    </label>
                  </div>
                  <input
                    className="pi-search"
                    placeholder={`Search ${providerSubTab.toLowerCase()} by ID or name...`}
                    value={providerSearch}
                    onChange={(e) => { setProviderSearch(e.target.value); setProviderPage(1); }}
                  />
                </div>
                {(() => {
                  const filteredProv = providersList.filter((row) => {
                    const term = providerSearch.trim().toLowerCase();
                    if (!term) return true;
                    return row.code.toLowerCase().includes(term) || row.name.toLowerCase().includes(term);
                  });
                  const total = filteredProv.length;
                  const totalPages = Math.max(1, Math.ceil(total / providerPageSize));
                  const safePage = Math.min(providerPage, totalPages);
                  const startIdx = (safePage - 1) * providerPageSize;
                  const pageRows = filteredProv.slice(startIdx, startIdx + providerPageSize);

                  return (
                    <>
                      <table className="pi-table" style={{ border: '1px solid #e5e7eb' }}>
                        <thead>
                          <tr>
                            <th style={{ width: providerSubTab === 'Merchants' || (providerSubTab === 'Mobile Money' && p.slug === 'paga-fransted') ? '42%' : '24%' }}>
                              {p.slug === 'voo-canada' && providerSubTab === 'Banks'
                                ? 'Branch Code'
                                : p.slug === 'voo-canada'
                                  ? 'Service Code'
                                  : providerSubTab === 'Banks' && (p.slug === 'paga' || p.slug === 'paga-fransted')
                                    ? 'Paga Bank ID'
                                    : providerSubTab === 'Merchants' && p.slug === 'paga-fransted'
                                      ? 'Paga Merchant ID'
                                      : providerSubTab === 'Mobile Money' && p.slug === 'paga-fransted'
                                        ? 'Paga Mobile Operator ID'
                                        : providerSubTab === 'Banks'
                                          ? 'Bank Code'
                                          : 'Provider Code'}
                            </th>
                            <th>
                              {p.slug === 'voo-canada' && providerSubTab === 'Banks'
                                ? 'Branch Name'
                                : p.slug === 'voo-canada'
                                  ? 'Service Name'
                                  : providerSubTab === 'Banks'
                                    ? 'Bank Name'
                                    : providerSubTab === 'Merchants'
                                      ? 'Merchant Name'
                                      : providerSubTab === 'Mobile Money' && p.slug === 'paga-fransted'
                                        ? 'Operator Name'
                                        : 'Provider Name'}
                            </th>
                            <th style={{ width: '16%' }}>Territory</th>
                          </tr>
                        </thead>
                        <tbody>
                          {pageRows.length === 0 ? (
                            <tr>
                              <td colSpan={3} style={{ textAlign: 'center', padding: 20, color: '#6b7280' }}>
                                {providersList.length === 0 ? (
                                  <>Click <strong>{providerSubTab === 'Banks' ? 'Get & Show Banks' : `Get ${providerSubTab}`}</strong> to fetch live {providerSubTab.toLowerCase()} from {p.name}.</>
                                ) : (
                                  'No matching records found.'
                                )}
                              </td>
                            </tr>
                          ) : (
                            pageRows.map((row) => (
                              <tr key={row.code}>
                                <td><code style={{ fontSize: 12 }}>{row.code}</code></td>
                                <td><strong>{row.name}</strong></td>
                                <td>{row.country}</td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10, fontSize: 12.5, color: '#6b7280' }}>
                        <span>
                          Showing {total === 0 ? 0 : startIdx + 1} to {Math.min(startIdx + providerPageSize, total)} of {total} entries
                        </span>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button
                            className="pi-btn-outline"
                            style={{ height: 28, padding: '0 10px' }}
                            disabled={safePage <= 1}
                            onClick={() => setProviderPage((pg) => Math.max(1, pg - 1))}
                          >
                            ‹
                          </button>
                          <button
                            className="pi-btn-outline"
                            style={{ height: 28, padding: '0 10px' }}
                            disabled={safePage >= totalPages}
                            onClick={() => setProviderPage((pg) => Math.min(totalPages, pg + 1))}
                          >
                            ›
                          </button>
                        </div>
                      </div>
                    </>
                  );
                })()}
              </div>
            )}

            {/* 3. ACCOUNT BALANCE */}
            {activeToolTab === 'balance' && (
              <>
                <div className="pi-tool-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                    <div>
                      <div className="pi-tool-card-title">Account Balance &amp; Limits</div>
                      <div className="pi-tool-card-desc">Live partner settlement balances across all linked currencies with mandatory currency and limit display.</div>
                    </div>
                    <button
                      className="pi-btn-brand"
                      onClick={async () => {
                        const data = await runAction(p.slug, 'balance');
                        const list = data.balances || (data.balance ? [data.balance] : []);
                        setBalanceList(list);
                        setSelectedBalanceCurrency(list.length > 1 ? 'ALL' : (list[0]?.currency || 'ALL'));
                        showToast(`Refreshed ${list.length > 1 ? `${list.length} currency balances` : 'live balance'} from ${p.name}`);
                      }}
                    >
                      Get / Refresh Balance
                    </button>
                  </div>

                  {balanceList.length > 1 && (
                    <div className="pi-sub-pills" style={{ marginTop: 14, marginBottom: 4 }}>
                      <button
                        className={`pi-sub-pill ${selectedBalanceCurrency === 'ALL' ? 'active' : ''}`}
                        onClick={() => setSelectedBalanceCurrency('ALL')}
                      >
                        All Currencies ({balanceList.length})
                      </button>
                      {balanceList.map((b) => (
                        <button
                          key={b.currency}
                          className={`pi-sub-pill ${selectedBalanceCurrency === b.currency ? 'active' : ''}`}
                          onClick={() => setSelectedBalanceCurrency(b.currency)}
                        >
                          {b.currency}
                        </button>
                      ))}
                    </div>
                  )}

                  {balanceList
                    .filter((b) => selectedBalanceCurrency === 'ALL' || b.currency === selectedBalanceCurrency)
                    .map((b) => (
                      <div key={b.currency} style={{ marginTop: 14, paddingTop: balanceList.length > 1 ? 12 : 0, borderTop: balanceList.length > 1 ? '1px solid #f1f3f5' : 'none' }}>
                        <div className="pi-kpi-grid" style={{ marginTop: 0 }}>
                          <div className="pi-kpi-box"><div className="pi-kpi-label">Currency</div><div className="pi-kpi-val brand">{b.currency}</div></div>
                          <div className="pi-kpi-box"><div className="pi-kpi-label">Available Balance / Limit</div><div className="pi-kpi-val">{b.currency} {b.available}</div></div>
                          <div className="pi-kpi-box"><div className="pi-kpi-label">Account Limit</div><div className="pi-kpi-val">{b.currency} {b.accountLimit}</div></div>
                          <div className="pi-kpi-box"><div className="pi-kpi-label">Transaction Limit</div><div className="pi-kpi-val">{b.currency} {b.txnLimit}</div></div>
                          <div className="pi-kpi-box"><div className="pi-kpi-label">Branch / Account</div><div className="pi-kpi-val" style={{ fontSize: 14 }}>{b.branch}</div></div>
                        </div>
                      </div>
                    ))}

                  {balanceList.length > 0 && (
                    <div style={{ fontSize: 11.5, color: '#6b7280', marginTop: 10 }}>
                      Last refreshed: {balanceList[0].refreshedAt}
                    </div>
                  )}
                </div>

                {p.supportsSettlementAccounts && (
                  <div className="pi-tool-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                      <div>
                        <div className="pi-tool-card-title">Settlement Accounts</div>
                        <div className="pi-tool-card-desc">Click any settlement account row to filter Account Balance &amp; Limits to that currency.</div>
                      </div>
                      <button
                        className="pi-btn-outline"
                        onClick={() => {
                          setSettlementAccounts([
                            { currency: 'GBP', bank: 'Barclays Bank UK PLC', account: 'GB29 BARC 2003 8412 3456 78', bic: 'BARCGB22', status: 'Active' },
                            { currency: 'USD', bank: 'Community Federal Savings Bank', account: 'US64 CFSB 0260 7315 0100 9821', bic: 'CFSBUS33', status: 'Active' },
                            { currency: 'EUR', bank: 'CurrencyCloud Europe B.V.', account: 'NL91 TCCL 0417 1643 00', bic: 'TCCLNL2A', status: 'Active' },
                          ]);
                          showToast(`Loaded Settlement Accounts for ${p.name}`);
                        }}
                      >
                        View Settlement Accounts
                      </button>
                    </div>
                    {settlementAccounts.length > 0 && (
                      <table className="pi-table" style={{ border: '1px solid #e5e7eb', marginTop: 14 }}>
                        <thead>
                          <tr>
                            <th style={{ width: '12%' }}>Currency</th>
                            <th style={{ width: '28%' }}>Bank Name</th>
                            <th>Account / IBAN</th>
                            <th style={{ width: '16%' }}>BIC / SWIFT</th>
                            <th style={{ width: '12%' }}>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {settlementAccounts.map((acc) => (
                            <tr
                              key={acc.currency}
                              className="pi-row-clickable"
                              onClick={async () => {
                                if (balanceList.length === 0) {
                                  const data = await runAction(p.slug, 'balance');
                                  setBalanceList(data.balances || []);
                                }
                                setSelectedBalanceCurrency(acc.currency);
                                showToast(`Filtered Account Balance to ${acc.currency}`);
                              }}
                              title={`Click to view ${acc.currency} balance & limits`}
                            >
                              <td><strong>{acc.currency}</strong></td>
                              <td>{acc.bank}</td>
                              <td><code>{acc.account}</code></td>
                              <td><code>{acc.bic}</code></td>
                              <td><span className="pi-badge pi-badge-active">{acc.status}</span></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </div>
                )}
              </>
            )}

            {/* 4. TRANSACTION REPORTS */}
            {activeToolTab === 'reports' && (
              <div className="pi-tool-card">
                <div className="pi-tool-card-title">Transaction Reports / Lists</div>
                <div className="pi-tool-card-desc">Pull or export partner transaction history within a date range.</div>
                <div className="pi-form-grid">
                  <div className="pi-field"><label>From Date <span className="req">*</span></label><input className="pi-input" type="date" defaultValue="2026-12-01" /></div>
                  <div className="pi-field"><label>To Date <span className="req">*</span></label><input className="pi-input" type="date" defaultValue="2026-12-12" /></div>
                  {p.reportEmail && (
                    <div className="pi-field">
                      <label>Delivery Email <span className="req">*</span></label>
                      <input className="pi-input" type="email" value={reportEmail} onChange={(e) => setReportEmail(e.target.value)} />
                    </div>
                  )}
                </div>
                <button
                  className="pi-btn-brand"
                  onClick={async () => {
                    const data = await runAction(p.slug, 'reports', { email: p.reportEmail ? reportEmail : '' });
                    setReportResult(data);
                    showToast(data.message);
                  }}
                >
                  {p.reportEmail ? 'Export Report to Email' : 'Filter Transactions'}
                </button>
                {reportResult && !p.reportEmail && (
                  <table className="pi-table" style={{ border: '1px solid #e5e7eb', marginTop: 16 }}>
                    <thead>
                      <tr><th>Reference</th><th>Date</th><th>Amount</th><th>Status</th><th>Beneficiary</th></tr>
                    </thead>
                    <tbody>
                      {reportResult.rows.map((r) => (
                        <tr key={r.ref}>
                          <td><code>{r.ref}</code></td>
                          <td>{r.date}</td>
                          <td>{r.currency} {r.amount}</td>
                          <td><span className="pi-badge pi-badge-active">{r.status}</span></td>
                          <td>{r.beneficiary}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}

            {/* 5. RATES & OVERRIDES */}
            {activeToolTab === 'rates' && (
              <>
                {p.supportsOverrideRates && (
                  <div className="pi-tool-card">
                    <div className="pi-tool-card-title">Override Rates</div>
                    <div className="pi-tool-card-desc">Active overrides supersede live partner rates as the reference pair rate in Rates Manager for spread calculation.</div>
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'flex-end', marginBottom: 14 }}>
                      <CurrencyAutocomplete
                        label="Send Currency"
                        value={newSendCurrency}
                        onChange={setNewSendCurrency}
                        placeholder="Type e.g. GBP"
                      />
                      <CurrencyAutocomplete
                        label="Receive Currency"
                        value={newReceiveCurrency}
                        onChange={setNewReceiveCurrency}
                        placeholder="Type e.g. KES"
                      />
                      <div className="pi-field" style={{ minWidth: 140 }}>
                        <label>Override Rate <span className="req">*</span></label>
                        <input className="pi-input" value={newRate} onChange={(e) => setNewRate(e.target.value)} placeholder="e.g. 164.50" />
                      </div>
                      <button className="pi-btn-brand" onClick={() => handleAddOverrideRate(p.slug)}>+ Add Override Rate</button>
                    </div>
                    <table className="pi-table" style={{ border: '1px solid #e5e7eb' }}>
                      <thead>
                        <tr><th>Rate Pair</th><th>Rate</th><th>Status</th><th style={{ textAlign: 'right' }}>Action</th></tr>
                      </thead>
                      <tbody>
                        {p.overrideRates.length === 0 ? (
                          <tr><td colSpan={4} style={{ textAlign: 'center', color: '#6b7280' }}>No override rates configured.</td></tr>
                        ) : (
                          p.overrideRates.map((r) => (
                            <tr key={r.id}>
                              <td><strong>{r.pair}</strong></td>
                              <td>
                                {editingRateId === r.id ? (
                                  <input
                                    className="pi-input"
                                    value={editingRateValue}
                                    onChange={(e) => setEditingRateValue(e.target.value)}
                                    style={{ height: 30, maxWidth: 130 }}
                                  />
                                ) : (
                                  r.rate
                                )}
                              </td>
                              <td>
                                {editingRateId === r.id ? (
                                  <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5, cursor: 'pointer' }}>
                                    <input
                                      type="checkbox"
                                      checked={editingRateActive}
                                      onChange={(e) => setEditingRateActive(e.target.checked)}
                                      style={{ width: 15, height: 15, accentColor: '#fb4b14' }}
                                    />
                                    {editingRateActive ? 'Active' : 'Inactive'}
                                  </label>
                                ) : (
                                  <span className={`pi-badge ${r.active ? 'pi-badge-active' : 'pi-badge-inactive'}`}>
                                    {r.active ? 'Active' : 'Inactive'}
                                  </span>
                                )}
                              </td>
                              <td style={{ textAlign: 'right' }}>
                                <div style={{ display: 'inline-flex', gap: 6 }}>
                                  {editingRateId === r.id ? (
                                    <>
                                      <button
                                        className="pi-btn-brand"
                                        style={{ height: 28, fontSize: 12, padding: '0 10px' }}
                                        onClick={() => handleSaveEditOverrideRate(p.slug, r.id)}
                                      >
                                        Save
                                      </button>
                                      <button
                                        className="pi-btn-outline"
                                        style={{ height: 28, fontSize: 12, padding: '0 10px' }}
                                        onClick={() => setEditingRateId(null)}
                                      >
                                        Cancel
                                      </button>
                                    </>
                                  ) : (
                                    <>
                                      <button
                                        className="pi-btn-success"
                                        style={{ height: 28, fontSize: 12, padding: '0 10px' }}
                                        onClick={() => {
                                          setEditingRateId(r.id);
                                          setEditingRateValue(String(r.rate));
                                          setEditingRateActive(!!r.active);
                                        }}
                                      >
                                        Edit
                                      </button>
                                      <button
                                        className="pi-btn-danger"
                                        style={{ height: 28, fontSize: 12, padding: '0 10px' }}
                                        onClick={() => handleDeleteOverrideRate(p.slug, r.id)}
                                      >
                                        Delete
                                      </button>
                                    </>
                                  )}
                                </div>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                )}

                {(p.crossRates || p.crossRate) && (
                  <div className="pi-tool-card">
                    <div className="pi-tool-card-title">Cross Rate Settings</div>
                    <div className="pi-tool-card-desc">Configure factor (&lt; 1) and fallback default rates used when live market rate fails.</div>
                    {(p.crossRates || [p.crossRate]).map((cr, idx) => (
                      <div
                        key={cr.pair}
                        style={{
                          paddingTop: idx > 0 ? 14 : 0,
                          marginTop: idx > 0 ? 14 : 0,
                          borderTop: idx > 0 ? '1px solid #f1f3f5' : 'none',
                        }}
                      >
                        <div style={{ fontSize: 13, fontWeight: 700, color: '#1f2937', marginBottom: 10 }}>
                          {p.name} Payer CrossRate — {cr.pair}
                        </div>
                        <div className="pi-form-grid">
                          <div className="pi-field">
                            <label>{cr.pair} FACTOR Rate <span className="req">*</span></label>
                            <input className="pi-input" defaultValue={cr.factor} />
                            <div className="pi-field-hint">This is the factor applied to the market rate so always set to a value less than 1 e.g. 0.95</div>
                          </div>
                          <div className="pi-field">
                            <label>{cr.pair} DEFAULT Rate <span className="req">*</span></label>
                            <input className="pi-input" defaultValue={cr.fallback} />
                            <div className="pi-field-hint">Default ACTUAL rate used if market rate fails. No factor is applied to this rate.</div>
                          </div>
                        </div>
                      </div>
                    ))}
                    <button className="pi-btn-brand" onClick={() => showToast(`Saved Cross Rate settings for ${p.name}`)}>Save</button>
                  </div>
                )}

                {(p.slug === 'small-world' || p.slug === 'money-trans') && (
                  <div className="pi-tool-card">
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => setSetRateOpen((o) => !o)}
                      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSetRateOpen((o) => !o); } }}
                      style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, cursor: 'pointer', userSelect: 'none' }}
                    >
                      <div>
                        <div className="pi-tool-card-title">
                          Scheduled Rate Validity (Set Rate)
                          <span className="pi-badge pi-badge-inactive">{setRateOpen ? 'Expanded' : 'Collapsed'}</span>
                        </div>
                        <div className="pi-tool-card-desc" style={{ marginBottom: 0 }}>
                          Configure Money Rate, TopUp Rate, and Prev Rates Validity (Minutes) per currency for {p.name}.
                        </div>
                      </div>
                      <button type="button" className="pi-btn-outline" onClick={(e) => { e.stopPropagation(); setSetRateOpen((o) => !o); }}>
                        {setRateOpen ? 'Collapse ▴' : 'Expand ▾'}
                      </button>
                    </div>
                    {setRateOpen && (
                      <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid #f1f3f5' }}>
                        <table className="pi-table" style={{ border: '1px solid #e5e7eb' }}>
                          <thead>
                            <tr>
                              <th style={{ width: '12%' }}>Currency</th>
                              <th style={{ width: '16%' }}>Current Money Rate</th>
                              <th style={{ width: '16%' }}>Current TopUp Rate</th>
                              <th style={{ width: '19%' }}>Set Money Rate</th>
                              <th style={{ width: '19%' }}>Set TopUp Rate</th>
                              <th style={{ width: '18%' }}>Validity (Mins)</th>
                            </tr>
                          </thead>
                          <tbody>
                            {(p.slug === 'small-world' ? ['GBP', 'EUR', 'USD'] : ['USD']).map((cur) => (
                              <tr key={cur}>
                                <td><strong>{cur}</strong></td>
                                <td>1.0000</td>
                                <td>1.0000</td>
                                <td><input className="pi-input" style={{ height: 30, width: '100%' }} placeholder="0.0000" /></td>
                                <td><input className="pi-input" style={{ height: 30, width: '100%' }} placeholder="0.0000" /></td>
                                <td><input className="pi-input" style={{ height: 30, width: '100%' }} defaultValue="120" /></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        <div style={{ marginTop: 12, display: 'flex', justifyContent: 'flex-end' }}>
                          <button className="pi-btn-brand" onClick={() => showToast(`Saved Set Rate Validity for ${p.name}`)}>Set Rate Only</button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {p.rateMode === 'live' && p.slug === 'money-trans' && (
                  <div className="pi-tool-card">
                    <div className="pi-tool-card-title">Rate Checker</div>
                    <div className="pi-tool-card-desc">Calculate live MoneyTrans payout rates by destination country, currency, delivery method, and provider.</div>
                    <div className="pi-form-grid">
                      <div className="pi-field">
                        <label>Destination Country <span className="req">*</span></label>
                        <select className="pi-select" value={mtCountry} onChange={(e) => {
                          const c = e.target.value;
                          setMtCountry(c);
                          if (c === 'Nigeria') setMtCurrency('NGN');
                          else if (c === 'Ghana') setMtCurrency('GHS');
                          else if (c === 'Kenya') setMtCurrency('KES');
                          else if (c === 'Senegal' || c === 'Mali' || c === 'Niger') setMtCurrency('XOF');
                        }}>
                          <option>Nigeria</option>
                          <option>Ghana</option>
                          <option>Kenya</option>
                          <option>Senegal</option>
                          <option>Mali</option>
                          <option>Niger</option>
                        </select>
                      </div>
                      <div className="pi-field">
                        <label>Destination Currency <span className="req">*</span></label>
                        <select className="pi-select" value={mtCurrency} onChange={(e) => setMtCurrency(e.target.value)}>
                          <option>NGN</option>
                          <option>GHS</option>
                          <option>KES</option>
                          <option>XOF</option>
                          <option>USD</option>
                          <option>EUR</option>
                        </select>
                      </div>
                      <div className="pi-field">
                        <label>Delivery Method <span className="req">*</span></label>
                        <select className="pi-select" value={mtDelivery} onChange={(e) => setMtDelivery(e.target.value)}>
                          <option>Bank Deposit</option>
                          <option>Cash Pickup</option>
                          <option>FURP Wallet</option>
                          <option>Mobile Money</option>
                          <option>Register Account Email(INTERAC)</option>
                        </select>
                      </div>
                    </div>
                    <div className="pi-form-grid">
                      <div className="pi-field">
                        <label>Select Destination Provider <span className="req">*</span></label>
                        <select className="pi-select" value={mtProvider} onChange={(e) => setMtProvider(e.target.value)}>
                          <option>First Bank of Nigeria</option>
                          <option>Guaranty Trust Bank (GTBank)</option>
                          <option>Access Bank</option>
                          <option>Zenith Bank</option>
                          <option>MTN Mobile Money</option>
                          <option>M-Pesa</option>
                        </select>
                      </div>
                      <div className="pi-field">
                        <label>Amount Mode <span className="req">*</span></label>
                        <select className="pi-select" value={mtAmountMode} onChange={(e) => setMtAmountMode(e.target.value)}>
                          <option>Send Amount</option>
                          <option>Receive Amount</option>
                        </select>
                      </div>
                      <div className="pi-field">
                        <label>Amount <span className="req">*</span></label>
                        <input className="pi-input" value={mtAmount} onChange={(e) => setMtAmount(e.target.value)} placeholder="...enter amount" />
                      </div>
                    </div>
                    <button
                      className="pi-btn-brand"
                      onClick={async () => {
                        const amt = mtAmount.trim() || '100';
                        const data = await runAction(p.slug, 'rate-check', { from: 'USD', to: mtCurrency, amount: amt });
                        setRateCheckResult({ ...data, country: mtCountry, delivery: mtDelivery, provider: mtProvider, mode: mtAmountMode });
                        showToast(`Calculated MoneyTrans rate for ${mtCountry} (${mtCurrency})`);
                      }}
                    >
                      Calculate
                    </button>
                    {rateCheckResult && (
                      <div className="pi-result-box">
                        <div><strong>{rateCheckResult.country} · {rateCheckResult.delivery} · {rateCheckResult.provider}</strong></div>
                        <div style={{ marginTop: 4 }}>
                          {rateCheckResult.mode}: <strong>{rateCheckResult.amount} {rateCheckResult.from}</strong> → <strong>{rateCheckResult.converted} {rateCheckResult.to}</strong> (Rate: 1 {rateCheckResult.from} = {rateCheckResult.rate} {rateCheckResult.to})
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {p.rateMode === 'live' && p.slug !== 'money-trans' && (
                  <div className="pi-tool-card">
                    <div className="pi-tool-card-title">Live Rate Check</div>
                    <div className="pi-form-grid">
                      <div className="pi-field"><label>From Currency <span className="req">*</span></label><select className="pi-select" value={rateFrom} onChange={(e) => setRateFrom(e.target.value)}><option>GBP</option><option>USD</option><option>EUR</option></select></div>
                      <div className="pi-field"><label>To Currency <span className="req">*</span></label><select className="pi-select" value={rateTo} onChange={(e) => setRateTo(e.target.value)}><option>KES</option><option>NGN</option><option>GHS</option><option>USD</option></select></div>
                      <div className="pi-field"><label>Amount <span className="req">*</span></label><input className="pi-input" value={rateAmount} onChange={(e) => setRateAmount(e.target.value)} /></div>
                    </div>
                    <button
                      className="pi-btn-brand"
                      onClick={async () => {
                        const data = await runAction(p.slug, 'rate-check', { from: rateFrom, to: rateTo, amount: rateAmount });
                        setRateCheckResult(data);
                        showToast(`Fetched live rate from ${p.name}`);
                      }}
                    >
                      Check Rate
                    </button>
                    {rateCheckResult && (
                      <div className="pi-result-box">
                        <strong>1 {rateCheckResult.from} = {rateCheckResult.rate} {rateCheckResult.to}</strong> · {rateCheckResult.amount} {rateCheckResult.from} = <strong>{rateCheckResult.converted} {rateCheckResult.to}</strong>
                      </div>
                    )}
                  </div>
                )}
              </>
            )}

            {/* 6. ADDITIONAL TOOLS */}
            {activeToolTab === 'additional' && (
              <>
                <div className="pi-alert pi-alert-info">
                  <strong>Partner-Specific Additional Tools:</strong> Non-standard capabilities unique to <strong>{p.name}</strong> are isolated here so core operational tabs stay uniform across all partners.
                </div>

                {hasPayerCountries && (
                  <div className="pi-tool-card">
                    <div className="pi-tool-card-title">Payer Countries</div>
                    <div className="pi-tool-card-desc">Manage payout-enabled destination countries for {p.name} (persisted in SQLite).</div>
                    <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end', flexWrap: 'wrap', marginBottom: 16 }}>
                      <div className="pi-field" style={{ flex: 1, minWidth: 240, maxWidth: 380 }}>
                        <label>Add Country <span className="req">*</span></label>
                        <select className="pi-select" value={selectedCountryToAdd} onChange={(e) => setSelectedCountryToAdd(e.target.value)}>
                          <option value="">Select Country</option>
                          {countryCatalog.map((c) => (
                            <option key={c.iso3} value={c.iso3}>{c.name} ({c.iso3})</option>
                          ))}
                        </select>
                      </div>
                      <button className="pi-btn-brand" onClick={() => handleAddPayerCountry(p.slug)}>Add Country</button>
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 8 }}>Payout Enabled Countries ({p.payerCountries.length})</div>
                    <table className="pi-table" style={{ border: '1px solid #e5e7eb' }}>
                      <thead>
                        <tr>
                          <th>Country</th>
                          <th style={{ width: '18%' }}>ISO3</th>
                          {hasSync && <th style={{ width: '22%' }}>{p.slug === 'small-world' ? 'Refresh' : 'Sync'}</th>}
                          <th style={{ width: '16%', textAlign: 'right' }}>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {p.payerCountries.length === 0 ? (
                          <tr><td colSpan={hasSync ? 4 : 3} style={{ textAlign: 'center', color: '#6b7280' }}>No payout countries enabled yet.</td></tr>
                        ) : (
                          p.payerCountries.map((c) => (
                            <tr key={c.iso3}>
                              <td><strong>{c.name}</strong></td>
                              <td><code>{c.iso3}</code></td>
                              {hasSync && (
                                <td>
                                  <button className="pi-btn-outline" style={{ height: 28, fontSize: 12 }} onClick={() => showToast(`Synced ${c.name} (${c.iso3})`)}>
                                    {p.slug === 'small-world' ? 'Refresh Banks' : 'Sync'}
                                  </button>
                                </td>
                              )}
                              <td style={{ textAlign: 'right' }}>
                                <button className="pi-btn-danger" style={{ height: 28, fontSize: 12 }} onClick={() => handleRemovePayerCountry(p.slug, c.iso3)}>Remove</button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                )}

                {(p.slug === 'cash-express' || p.slug === 'small-world') && (
                  <div className="pi-tool-card">
                    <div className="pi-tool-card-title">{p.slug === 'cash-express' ? 'Import Payout Locations' : 'Payout Reps — Import LCC Payers'}</div>
                    <div className="pi-tool-card-desc">
                      {p.slug === 'cash-express'
                        ? 'Column Order: Code, Name, City, Address, Country(ISO3), Email, Phone, Fax, Network, Payment Method (C or D)'
                        : 'Upload CSV/Excel file to import payout representatives for Small World.'}
                    </div>
                    <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                      <input type="file" accept=".csv,.xlsx" style={{ fontSize: 13 }} />
                      <button className="pi-btn-brand" onClick={() => showToast(`Validated & queued import for ${p.name}`)}>
                        {p.slug === 'cash-express' ? 'Import Payout Locations' : 'Import Payout Reps'}
                      </button>
                    </div>
                    {p.slug === 'small-world' && (
                      <table className="pi-table" style={{ border: '1px solid #e5e7eb', marginTop: 16 }}>
                        <thead>
                          <tr>
                            <th style={{ width: '24%' }}>Payer Name</th>
                            <th style={{ width: '13%' }}>Payer ID</th>
                            <th style={{ width: '13%' }}>Payer Code</th>
                            <th style={{ width: '14%' }}>Country</th>
                            <th style={{ width: '11%' }}>Cash</th>
                            <th style={{ width: '13%' }}>Bank Deposit</th>
                            <th style={{ width: '12%' }}>Mobile Money</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td><strong>TMS (SWIFT CASH)</strong></td>
                            <td><code>138004</code></td>
                            <td><code>10568</code></td>
                            <td>Jamaica</td>
                            <td><span className="pi-badge pi-badge-active">True</span></td>
                            <td><span className="pi-badge pi-badge-active">True</span></td>
                            <td><span className="pi-badge pi-badge-inactive">False</span></td>
                          </tr>
                        </tbody>
                      </table>
                    )}
                  </div>
                )}

                {p.slug === 'quick-teller' && (
                  <>
                    <div className="pi-tool-card">
                      <div className="pi-tool-card-title">QuickTeller Pay Direct Settings</div>
                      <div className="pi-form-grid">
                        <div className="pi-field"><label>Retail Pay Direct Card <span className="req">*</span></label><select className="pi-select"><option>FTH</option><option>FTCH</option></select></div>
                        <div className="pi-field"><label>Wholesale Pay Direct Card <span className="req">*</span></label><select className="pi-select"><option>FTH</option><option>FTCH</option></select></div>
                      </div>
                      <button className="pi-btn-brand" onClick={() => showToast('Saved QuickTeller Pay Direct Settings')}>Save Pay Direct</button>
                    </div>
                    <div className="pi-tool-card">
                      <div className="pi-tool-card-title">Sync Billers &amp; Items <span className="pi-badge pi-badge-warn">Known Issue</span></div>
                      <div className="pi-tool-card-desc">Synchronize biller catalog and payment items from QuickTeller.</div>
                      <button className="pi-btn-outline" onClick={() => showToast('Sync Billers & Items triggered')}>Sync Billers &amp; Items from QuickTeller</button>
                    </div>
                    <div className="pi-tool-card">
                      <div className="pi-tool-card-title">Uganda (Only) — Transaction Query</div>
                      <div className="pi-tool-card-desc">Query transaction status specifically against Uganda QuickTeller.</div>
                      <div className="pi-form-grid">
                        <div className="pi-field"><label>TUN Transaction Number <span className="req">*</span></label><input className="pi-input" placeholder="Enter Uganda TUN Number" /></div>
                      </div>
                      <button className="pi-btn-brand" onClick={() => showToast('Checked status on Uganda QuickTeller')}>Check UG QT Status</button>
                    </div>
                  </>
                )}

                {p.slug === 'stellar' && (
                  <div className="pi-tool-card">
                    <div className="pi-tool-card-title">Base Account — Stellar Settings</div>
                    <div className="pi-tool-card-desc">Configured Stellar public keys (read-only).</div>
                    <div className="pi-form-grid" style={{ gridTemplateColumns: '1fr' }}>
                      <div className="pi-field">
                        <label>Base Account (Public Key)</label>
                        <div style={{ display: 'flex', gap: 8 }}>
                          <input
                            className="pi-input"
                            value="GC5WBCUGLQKO5GK6PZ7FQU35CCITUDDDCC7ETIVPWRIR4KW4QT"
                            readOnly
                            style={{ background: '#f3f4f6', fontFamily: 'monospace' }}
                          />
                          <button
                            className="pi-btn-outline"
                            onClick={() => {
                              navigator.clipboard?.writeText('GC5WBCUGLQKO5GK6PZ7FQU35CCITUDDDCC7ETIVPWRIR4KW4QT');
                              showToast('Copied Base Account Public Key');
                            }}
                          >
                            Copy
                          </button>
                        </div>
                      </div>
                      <div className="pi-field">
                        <label>Issuing Account (Public Key)</label>
                        <div style={{ display: 'flex', gap: 8 }}>
                          <input
                            className="pi-input"
                            value="GDN7GT4ZDM6BADF764LYOGIQNCUILB5FW6BDVAVTXSZFLNJ7AO"
                            readOnly
                            style={{ background: '#f3f4f6', fontFamily: 'monospace' }}
                          />
                          <button
                            className="pi-btn-outline"
                            onClick={() => {
                              navigator.clipboard?.writeText('GDN7GT4ZDM6BADF764LYOGIQNCUILB5FW6BDVAVTXSZFLNJ7AO');
                              showToast('Copied Issuing Account Public Key');
                            }}
                          >
                            Copy
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {p.slug === 'paga-fransted' && (
                  <div className="pi-tool-card">
                    <div className="pi-tool-card-title">Mobile Operator Packs &amp; Merchant Services</div>
                    <div className="pi-tool-card-desc">Retrieve and edit Mobile Operator Packs and Merchant Biller Items for Paga Fransted.</div>
                    <div className="pi-form-grid">
                      <div className="pi-field">
                        <label>Select Mobile Operator</label>
                        <select className="pi-select" value={pfOperator} onChange={(e) => setPfOperator(e.target.value)}>
                          <option>MTN Direct Top-up (Prepaid)</option>
                          <option>Airtel Mobile Top-up (Prepaid)</option>
                          <option>GLO QuickCharge (Top-up)</option>
                          <option>9mobile Recharge (E-Top Up)</option>
                        </select>
                      </div>
                      <div className="pi-field">
                        <label>Select Merchant</label>
                        <select className="pi-select" value={pfMerchant} onChange={(e) => setPfMerchant(e.target.value)}>
                          <option>African Cable Television</option>
                          <option>DSTV Subscription</option>
                          <option>Abuja Electricity Distribution Company</option>
                          <option>Ace Enterprise</option>
                          <option>Topupnigeria.com Ltd</option>
                        </select>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      <button
                        className="pi-btn-brand"
                        onClick={() => {
                          setPfOperatorPacks([
                            { selected: false, itemName: '50MB 1 Day', itemCode: '187', value: '50.0' },
                            { selected: false, itemName: '200MB 3 Days', itemCode: '188', value: '200.0' },
                            { selected: false, itemName: '1.5GB 30 Days', itemCode: '189', value: '1000.0' },
                          ]);
                          showToast(`Loaded Mobile Operator Packs for ${pfOperator}`);
                        }}
                      >
                        Get Mobile Operator Packs
                      </button>
                      <button
                        className="pi-btn-outline"
                        onClick={() => {
                          setPfBillerItems([
                            { selected: false, name: 'ACTV-Family (NGN2,499)', code: 'ACTVFAMILY', price: '2499.0', shortCode: '15' },
                            { selected: false, name: 'ACTV-Family Max (NGN3,299)', code: 'ACTVFAMILYMAX', price: '3299.0', shortCode: '16' },
                            { selected: false, name: 'ACTV-Premium (NGN4,999)', code: 'ACTVPREMIUM', price: '4999.0', shortCode: '14' },
                          ]);
                          showToast(`Loaded Biller Items for ${pfMerchant}`);
                        }}
                      >
                        Get Merchant Packs
                      </button>
                    </div>

                    {pfOperatorPacks.length > 0 && (
                      <div style={{ marginTop: 18, paddingTop: 16, borderTop: '1px solid #e5e7eb' }}>
                        <div className="pi-tool-card-title" style={{ fontSize: 14, marginBottom: 10 }}>Mobile Operator Packs — {pfOperator}</div>
                        <table className="pi-table" style={{ border: '1px solid #e5e7eb' }}>
                          <thead>
                            <tr>
                              <th style={{ width: '10%', textAlign: 'center' }}>Select</th>
                              <th style={{ width: '36%' }}>Item Name</th>
                              <th style={{ width: '27%' }}>Item Code</th>
                              <th style={{ width: '27%' }}>Value</th>
                            </tr>
                          </thead>
                          <tbody>
                            {pfOperatorPacks.map((pack, idx) => (
                              <tr key={pack.itemCode}>
                                <td style={{ textAlign: 'center' }}>
                                  <input
                                    type="checkbox"
                                    checked={pack.selected}
                                    onChange={() => setPfOperatorPacks((prev) => prev.map((r, i) => (i === idx ? { ...r, selected: !r.selected } : r)))}
                                    style={{ width: 16, height: 16, accentColor: '#fb4b14', cursor: 'pointer' }}
                                  />
                                </td>
                                <td>
                                  <input
                                    className="pi-input"
                                    value={pack.itemName}
                                    onChange={(e) => {
                                      const val = e.target.value;
                                      setPfOperatorPacks((prev) => prev.map((r, i) => (i === idx ? { ...r, itemName: val } : r)));
                                    }}
                                    style={{ width: '100%' }}
                                  />
                                </td>
                                <td>
                                  <input className="pi-input" value={pack.itemCode} readOnly style={{ width: '100%', background: '#f3f4f6', color: '#6b7280' }} />
                                </td>
                                <td>
                                  <input
                                    className="pi-input"
                                    value={pack.value}
                                    onChange={(e) => {
                                      const val = e.target.value;
                                      setPfOperatorPacks((prev) => prev.map((r, i) => (i === idx ? { ...r, value: val } : r)));
                                    }}
                                    style={{ width: '100%' }}
                                  />
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        <div style={{ marginTop: 14, display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                          <button className="pi-btn-danger" onClick={() => setPfOperatorPacks([])}>Close</button>
                          <button
                            className="pi-btn-brand"
                            onClick={() => {
                              const count = pfOperatorPacks.filter((i) => i.selected).length;
                              showToast(`Saved ${count || pfOperatorPacks.length} Mobile Operator Packs for ${pfOperator}`);
                            }}
                          >
                            Save
                          </button>
                        </div>
                      </div>
                    )}

                    {pfBillerItems.length > 0 && (
                      <div style={{ marginTop: 18, paddingTop: 16, borderTop: '1px solid #e5e7eb' }}>
                        <div className="pi-tool-card-title" style={{ fontSize: 14, marginBottom: 10 }}>Biller Items — {pfMerchant}</div>
                        <table className="pi-table" style={{ border: '1px solid #e5e7eb' }}>
                          <thead>
                            <tr>
                              <th style={{ width: '9%', textAlign: 'center' }}>Select</th>
                              <th style={{ width: '31%' }}>Name</th>
                              <th style={{ width: '22%' }}>Code</th>
                              <th style={{ width: '19%' }}>Price</th>
                              <th style={{ width: '19%' }}>ShortCode</th>
                            </tr>
                          </thead>
                          <tbody>
                            {pfBillerItems.map((item, idx) => (
                              <tr key={item.code}>
                                <td style={{ textAlign: 'center' }}>
                                  <input
                                    type="checkbox"
                                    checked={item.selected}
                                    onChange={() => setPfBillerItems((prev) => prev.map((r, i) => (i === idx ? { ...r, selected: !r.selected } : r)))}
                                    style={{ width: 16, height: 16, accentColor: '#fb4b14', cursor: 'pointer' }}
                                  />
                                </td>
                                <td>
                                  <input
                                    className="pi-input"
                                    value={item.name}
                                    onChange={(e) => {
                                      const val = e.target.value;
                                      setPfBillerItems((prev) => prev.map((r, i) => (i === idx ? { ...r, name: val } : r)));
                                    }}
                                    style={{ width: '100%' }}
                                  />
                                </td>
                                <td>
                                  <input className="pi-input" value={item.code} readOnly style={{ width: '100%', background: '#f3f4f6', color: '#6b7280' }} />
                                </td>
                                <td>
                                  <input
                                    className="pi-input"
                                    value={item.price}
                                    onChange={(e) => {
                                      const val = e.target.value;
                                      setPfBillerItems((prev) => prev.map((r, i) => (i === idx ? { ...r, price: val } : r)));
                                    }}
                                    style={{ width: '100%' }}
                                  />
                                </td>
                                <td>
                                  <input
                                    className="pi-input"
                                    value={item.shortCode}
                                    onChange={(e) => {
                                      const val = e.target.value;
                                      setPfBillerItems((prev) => prev.map((r, i) => (i === idx ? { ...r, shortCode: val } : r)));
                                    }}
                                    style={{ width: '100%' }}
                                  />
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        <div style={{ marginTop: 14, display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                          <button className="pi-btn-danger" onClick={() => setPfBillerItems([])}>Close</button>
                          <button
                            className="pi-btn-brand"
                            onClick={() => {
                              const count = pfBillerItems.filter((i) => i.selected).length;
                              showToast(`Saved ${count || pfBillerItems.length} Biller Items for ${pfMerchant}`);
                            }}
                          >
                            Save
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {p.slug === 'instacash' && (
                  <div className="pi-tool-card">
                    <div className="pi-tool-card-title">Get Modalities</div>
                    <div className="pi-tool-card-desc">Fetch supported payout modalities for a Country and Currency pair.</div>
                    <div className="pi-form-grid">
                      <div className="pi-field"><label>Country <span className="req">*</span></label><select className="pi-select"><option>United Arab Emirates (AE)</option><option>Nigeria (NG)</option><option>Kenya (KE)</option><option>India (IN)</option></select></div>
                      <div className="pi-field"><label>Currency <span className="req">*</span></label><select className="pi-select"><option>USD</option><option>AED</option><option>NGN</option><option>KES</option></select></div>
                    </div>
                    <button className="pi-btn-brand" onClick={() => showToast('Fetched Modalities: Bank Deposit, Cash Pickup')}>Get Modalities</button>
                  </div>
                )}

                {(p.slug === 'small-world' || p.slug === 'money-trans') && (
                  <div className="pi-tool-card">
                    <div className="pi-tool-card-title">{p.name} Settings <span className="pi-badge pi-badge-active">Automation Status: ON</span></div>
                    <div className="pi-tool-card-desc">Configure automation toggles, retrieval mode, admin email notifications, frequency, and top-up promo messaging.</div>
                    <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', marginBottom: 14, fontSize: 13 }}>
                      <label><input type="checkbox" defaultChecked /> Turn Automation On</label>
                      <label><input type="checkbox" defaultChecked /> Turn Processing On</label>
                      <label><input type="checkbox" /> TopUp Promo On</label>
                      <label style={{ marginLeft: 12 }}>Retrieval Mode: <input type="radio" name={`ret_${p.slug}`} defaultChecked /> API &nbsp;<input type="radio" name={`ret_${p.slug}`} /> FTP</label>
                    </div>
                    <div className="pi-form-grid">
                      <div className="pi-field">
                        <label>Automation Process Frequency (Minutes)</label>
                        <input className="pi-input" defaultValue={p.slug === 'small-world' ? '5' : '30'} />
                      </div>
                      <div className="pi-field">
                        <label>TopUp Promo Amount {p.slug === 'money-trans' && <span className="req">*</span>}</label>
                        <input className="pi-input" defaultValue={p.slug === 'small-world' ? '0' : '50.00'} />
                      </div>
                    </div>
                    <div className="pi-form-grid">
                      <div className="pi-field">
                        <label>Tun Admin Email Notification</label>
                        <textarea
                          className="pi-input"
                          rows={3}
                          placeholder="Enter admin notification email addresses..."
                          style={{ height: 'auto', padding: '8px 10px', width: '100%', resize: 'vertical' }}
                        />
                      </div>
                      <div className="pi-field">
                        <label>TopUp Promo Sms Message</label>
                        <textarea
                          className="pi-input"
                          rows={3}
                          defaultValue={
                            p.slug === 'money-trans'
                              ? 'Thanks for sending money using Moneytrans. We appreciate you and the sender. Enjoy the free mobiletopup from us.'
                              : ''
                          }
                          placeholder="Enter TopUp Promo SMS message text..."
                          style={{ height: 'auto', padding: '8px 10px', width: '100%', resize: 'vertical' }}
                        />
                      </div>
                    </div>
                    {p.slug === 'money-trans' && (
                      <div style={{ fontSize: 12, color: '#6b7280', marginBottom: 12 }}>
                        Note: <strong>CROSS RATE Settings (GBP to USD Factor 0.99 / Default 1.20)</strong> are standardized under the{' '}
                        <button
                          type="button"
                          onClick={() => setActiveToolTab('rates')}
                          style={{ background: 'none', border: 'none', color: '#fb4b14', fontWeight: 600, cursor: 'pointer', padding: 0 }}
                        >
                          Rates &amp; Overrides
                        </button>{' '}
                        tab.
                      </div>
                    )}
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      <button className="pi-btn-brand" onClick={() => showToast(`Saved ${p.name} Settings`)}>Save</button>
                      <button className="pi-btn-outline" onClick={() => setCsEmailsOpen((o) => !o)}>
                        {csEmailsOpen ? 'Hide CS Emails ▴' : 'Show CS Emails ▾'}
                      </button>
                    </div>

                    {csEmailsOpen && (
                      <div style={{ marginTop: 18, paddingTop: 16, borderTop: '1px solid #e5e7eb' }}>
                        <div className="pi-tool-card-title" style={{ fontSize: 14 }}>CS Emails</div>
                        <div className="pi-tool-card-desc">Specify multiple email addresses by separating with a comma, e.g. <code>a@a.com,b@b.com</code></div>
                        <table className="pi-table" style={{ border: '1px solid #e5e7eb' }}>
                          <thead>
                            <tr>
                              <th style={{ width: '18%' }}>Country ISO3</th>
                              <th>Email Addresses</th>
                            </tr>
                          </thead>
                          <tbody>
                            {csEmailsRows.map((row, idx) => (
                              <tr key={row.iso3}>
                                <td><strong><code>{row.iso3}</code></strong></td>
                                <td>
                                  <textarea
                                    className="pi-input"
                                    rows={2}
                                    value={row.emails}
                                    onChange={(e) => {
                                      const val = e.target.value;
                                      setCsEmailsRows((prev) => prev.map((r, i) => (i === idx ? { ...r, emails: val } : r)));
                                    }}
                                    placeholder="e.g. support@partner.com,ops@funtechcom.com"
                                    style={{ height: 'auto', padding: '6px 10px', width: '100%', resize: 'vertical' }}
                                  />
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        <div style={{ marginTop: 12, display: 'flex', justifyContent: 'flex-end' }}>
                          <button className="pi-btn-brand" onClick={() => showToast(`Saved CS Emails for ${p.name}`)}>Save CS Emails</button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {p.slug === 'money-trans' && (
                  <div className="pi-tool-card">
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => setMtPayersOpen((o) => !o)}
                      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setMtPayersOpen((o) => !o); } }}
                      style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, cursor: 'pointer', userSelect: 'none' }}
                    >
                      <div>
                        <div className="pi-tool-card-title">
                          Payers ({MONEYTRANS_PAYERS.length})
                          <span className="pi-badge pi-badge-inactive">{mtPayersOpen ? 'Expanded' : 'Collapsed'}</span>
                        </div>
                        <div className="pi-tool-card-desc" style={{ marginBottom: 0 }}>
                          Configured MoneyTrans payout partners, supported delivery methods, and Sync with MTrans controls.
                        </div>
                      </div>
                      <button
                        type="button"
                        className="pi-btn-outline"
                        onClick={(e) => { e.stopPropagation(); setMtPayersOpen((o) => !o); }}
                      >
                        {mtPayersOpen ? 'Collapse ▴' : 'Expand ▾'}
                      </button>
                    </div>

                    {mtPayersOpen && (
                      <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid #f1f3f5' }}>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
                          <input
                            className="pi-search"
                            placeholder="Search payer, ID or country..."
                            value={mtPayerSearch}
                            onChange={(e) => setMtPayerSearch(e.target.value)}
                          />
                        </div>
                        <table className="pi-table" style={{ border: '1px solid #e5e7eb' }}>
                          <thead>
                            <tr>
                              <th style={{ width: '28%' }}>Payer Name</th>
                              <th style={{ width: '10%' }}>Payer ID</th>
                              <th style={{ width: '16%' }}>Country</th>
                              <th style={{ width: '9%' }}>Cash</th>
                              <th style={{ width: '12%' }}>Bank Deposit</th>
                              <th style={{ width: '12%' }}>Mobile Money</th>
                              <th style={{ width: '13%', textAlign: 'right' }}>Sync with MTrans</th>
                            </tr>
                          </thead>
                          <tbody>
                            {MONEYTRANS_PAYERS.filter((r) => {
                              const term = mtPayerSearch.trim().toLowerCase();
                              if (!term) return true;
                              return (
                                r.name.toLowerCase().includes(term) ||
                                r.id.toLowerCase().includes(term) ||
                                r.country.toLowerCase().includes(term)
                              );
                            }).map((r) => (
                              <tr key={r.id}>
                                <td><strong>{r.name}</strong></td>
                                <td><code>{r.id}</code></td>
                                <td>{r.country}</td>
                                <td><span className={`pi-badge ${r.cash ? 'pi-badge-active' : 'pi-badge-inactive'}`}>{r.cash ? 'True' : 'False'}</span></td>
                                <td><span className={`pi-badge ${r.bank ? 'pi-badge-active' : 'pi-badge-inactive'}`}>{r.bank ? 'True' : 'False'}</span></td>
                                <td><span className={`pi-badge ${r.momo ? 'pi-badge-active' : 'pi-badge-inactive'}`}>{r.momo ? 'True' : 'False'}</span></td>
                                <td style={{ textAlign: 'right' }}>
                                  <button className="pi-btn-outline" style={{ height: 26, fontSize: 11.5 }} onClick={() => showToast(`Synced ${r.name} with MTrans`)}>Sync</button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                )}

                {p.slug === 'remit-core' && (
                  <div className="pi-tool-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                      <div>
                        <div className="pi-tool-card-title">RemitCore Transaction Configs <span className="pi-badge pi-badge-active">Merged from RemitCore Config</span></div>
                        <div className="pi-tool-card-desc" style={{ marginBottom: 0 }}>Consolidated from the legacy standalone RemitCore Config menu item.</div>
                      </div>
                      <button
                        className="pi-btn-brand"
                        onClick={() => {
                          setRemitConfigsLoaded(true);
                          showToast('Loaded all RemitCore transaction configs');
                        }}
                      >
                        Load All Configs
                      </button>
                    </div>
                    {remitConfigsLoaded && (
                      <table className="pi-table" style={{ border: '1px solid #e5e7eb', marginTop: 14 }}>
                        <thead>
                          <tr><th style={{ width: '22%' }}>Config Key</th><th>Corridor / Scope</th><th style={{ width: '20%' }}>Value</th><th style={{ width: '14%' }}>Status</th></tr>
                        </thead>
                        <tbody>
                          <tr><td><code>RC_PAYOUT_KE</code></td><td>Kenya — Bank &amp; Mobile Money</td><td><code>ENABLED</code></td><td><span className="pi-badge pi-badge-active">Active</span></td></tr>
                          <tr><td><code>RC_PAYOUT_NG</code></td><td>Nigeria — Direct Bank Deposit</td><td><code>ENABLED</code></td><td><span className="pi-badge pi-badge-active">Active</span></td></tr>
                          <tr><td><code>RC_MAX_RETRY</code></td><td>Global Transaction Retry Limit</td><td><code>3</code></td><td><span className="pi-badge pi-badge-active">Active</span></td></tr>
                        </tbody>
                      </table>
                    )}
                  </div>
                )}

                {p.slug === 'omnex' && (
                  <>
                    <div className="pi-tool-card">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                        <div>
                          <div className="pi-tool-card-title">Connection Check</div>
                          <div className="pi-tool-card-desc">Verify live connectivity with Omnex API endpoints.</div>
                        </div>
                        <button className="pi-btn-brand" onClick={() => showToast('Omnex API connection verified (200 OK)')}>Test Connection</button>
                      </div>
                    </div>

                    <div className="pi-tool-card">
                      <div
                        role="button"
                        tabIndex={0}
                        onClick={() => setOmnexPayersOpen((o) => !o)}
                        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOmnexPayersOpen((o) => !o); } }}
                        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, cursor: 'pointer', userSelect: 'none' }}
                      >
                        <div>
                          <div className="pi-tool-card-title">
                            Payers ({OMNEX_PAYERS.length})
                            <span className="pi-badge pi-badge-inactive">{omnexPayersOpen ? 'Expanded' : 'Collapsed'}</span>
                          </div>
                          <div className="pi-tool-card-desc" style={{ marginBottom: 0 }}>
                            Configured Omnex payout partners and supported delivery methods (Cash, Bank Deposit, Mobile Money).
                          </div>
                        </div>
                        <button
                          type="button"
                          className="pi-btn-outline"
                          onClick={(e) => { e.stopPropagation(); setOmnexPayersOpen((o) => !o); }}
                        >
                          {omnexPayersOpen ? 'Collapse ▴' : 'Expand ▾'}
                        </button>
                      </div>

                      {omnexPayersOpen && (
                        <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid #f1f3f5' }}>
                          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
                            <input
                              className="pi-search"
                              placeholder="Search payer, ID or country..."
                              value={omnexPayerSearch}
                              onChange={(e) => setOmnexPayerSearch(e.target.value)}
                            />
                          </div>
                          <table className="pi-table" style={{ border: '1px solid #e5e7eb' }}>
                            <thead>
                              <tr>
                                <th style={{ width: '32%' }}>Payer Name</th>
                                <th style={{ width: '13%' }}>Payer ID</th>
                                <th style={{ width: '16%' }}>Country</th>
                                <th style={{ width: '12%' }}>Cash</th>
                                <th style={{ width: '14%' }}>Bank Deposit</th>
                                <th style={{ width: '13%' }}>Mobile Money</th>
                              </tr>
                            </thead>
                            <tbody>
                              {OMNEX_PAYERS.filter((r) => {
                                const term = omnexPayerSearch.trim().toLowerCase();
                                if (!term) return true;
                                return (
                                  r.name.toLowerCase().includes(term) ||
                                  r.id.toLowerCase().includes(term) ||
                                  r.country.toLowerCase().includes(term)
                                );
                              }).map((r) => (
                                <tr key={r.id}>
                                  <td><strong>{r.name}</strong></td>
                                  <td><code>{r.id}</code></td>
                                  <td>{r.country}</td>
                                  <td><span className={`pi-badge ${r.cash ? 'pi-badge-active' : 'pi-badge-inactive'}`}>{r.cash ? 'True' : 'False'}</span></td>
                                  <td><span className={`pi-badge ${r.bank ? 'pi-badge-active' : 'pi-badge-inactive'}`}>{r.bank ? 'True' : 'False'}</span></td>
                                  <td><span className={`pi-badge ${r.momo ? 'pi-badge-active' : 'pi-badge-inactive'}`}>{r.momo ? 'True' : 'False'}</span></td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  </>
                )}

                {p.slug === 'payaza' && (
                  <div className="pi-tool-card">
                    <div className="pi-tool-card-title">Account Name Enquiry</div>
                    <div className="pi-form-grid">
                      <div className="pi-field"><label>Bank Code <span className="req">*</span></label><input className="pi-input" placeholder="e.g. 058" /></div>
                      <div className="pi-field"><label>Account Number <span className="req">*</span></label><input className="pi-input" placeholder="0123456789" /></div>
                      <div className="pi-field"><label>Currency <span className="req">*</span></label><select className="pi-select"><option>NGN</option><option>GHS</option><option>KES</option></select></div>
                    </div>
                    <button className="pi-btn-brand" onClick={() => showToast('Verified Account Name: CHUKWUMA OKAFOR')}>Verify Account</button>
                  </div>
                )}

                {p.slug === 'currency-cloud' && (
                  <div className="pi-tool-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                      <div>
                        <div className="pi-tool-card-title">Currencies</div>
                        <div className="pi-tool-card-desc">Show supported Currency Cloud currencies, toggle Enable checkboxes, and save changes.</div>
                      </div>
                      <button
                        className="pi-btn-brand"
                        onClick={() => {
                          setCurrenciesList([
                            { code: 'AED', name: 'United Arab Emirates Dirham', enabled: true },
                            { code: 'AUD', name: 'Australian Dollar', enabled: true },
                            { code: 'BHD', name: 'Bahraini Dinar', enabled: false },
                            { code: 'CAD', name: 'Canadian Dollar', enabled: true },
                            { code: 'CHF', name: 'Swiss Franc', enabled: false },
                            { code: 'EUR', name: 'Euro', enabled: true },
                            { code: 'GBP', name: 'British Pound Sterling', enabled: true },
                            { code: 'QAR', name: 'Qatari Rial', enabled: false },
                            { code: 'RON', name: 'Romanian New Leu', enabled: false },
                            { code: 'RUB', name: 'Russian Rouble', enabled: false },
                            { code: 'SAR', name: 'Saudi Riyal', enabled: false },
                            { code: 'SEK', name: 'Swedish Krona', enabled: false },
                            { code: 'SGD', name: 'Singapore Dollar', enabled: false },
                            { code: 'THB', name: 'Thai Baht', enabled: false },
                            { code: 'TRY', name: 'Turkish Lira', enabled: false },
                            { code: 'UGX', name: 'Ugandan Shilling', enabled: false },
                            { code: 'USD', name: 'United States Dollar', enabled: true },
                            { code: 'ZAR', name: 'South African Rand', enabled: false },
                          ]);
                          showToast('Loaded Currency Cloud currencies');
                        }}
                      >
                        Show Currencies
                      </button>
                    </div>
                    {currenciesList.length > 0 && (
                      <>
                        <table className="pi-table" style={{ border: '1px solid #e5e7eb', marginTop: 14 }}>
                          <thead>
                            <tr>
                              <th>Currency</th>
                              <th style={{ width: '16%', textAlign: 'center' }}>Enable</th>
                            </tr>
                          </thead>
                          <tbody>
                            {currenciesList.map((c, idx) => (
                              <tr key={c.code}>
                                <td><strong>{c.code}</strong> - {c.name}</td>
                                <td style={{ textAlign: 'center' }}>
                                  <input
                                    type="checkbox"
                                    checked={c.enabled}
                                    onChange={() => {
                                      setCurrenciesList((prev) =>
                                        prev.map((item, i) => (i === idx ? { ...item, enabled: !item.enabled } : item))
                                      );
                                    }}
                                    style={{ width: 16, height: 16, cursor: 'pointer', accentColor: '#fb4b14' }}
                                  />
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        <div style={{ marginTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                          <span style={{ fontSize: 12.5, color: '#6b7280' }}>
                            Enabled: <strong>{currenciesList.filter((c) => c.enabled).length}</strong> of {currenciesList.length} currencies
                          </span>
                          <button
                            className="pi-btn-brand"
                            onClick={() => {
                              const count = currenciesList.filter((c) => c.enabled).length;
                              showToast(`Saved Currencies (${count} enabled) for Currency Cloud`);
                            }}
                          >
                            Save Currencies
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                )}

                {!hasPayerCountries && !['quick-teller', 'remit-core', 'payaza', 'instacash', 'stellar', 'paga-fransted', 'currency-cloud'].includes(p.slug) && (
                  p.extra.length === 0 ? (
                    <div className="pi-tool-card"><div className="pi-tool-card-desc" style={{ margin: 0 }}>No non-standard tools required for {p.name}.</div></div>
                  ) : (
                    p.extra.map((item) => (
                      <div className="pi-tool-card" key={item}>
                        <div className="pi-tool-card-title">{item}</div>
                        <div className="pi-tool-card-desc">Partner-specific tool migrated from legacy FURP {p.name} module.</div>
                        <button className="pi-btn-brand" onClick={() => showToast(`Executed: ${item}`)}>Run Action</button>
                      </div>
                    ))
                  )
                )}
              </>
            )}
          </div>
        </div>

        {modal && (
          <div className="pi-modal-backdrop" onClick={() => setModal(null)}>
            <div className="pi-modal" onClick={(e) => e.stopPropagation()}>
              <h3 style={{ margin: '0 0 8px 0', fontSize: 16 }}>{modal.title}</h3>
              <p style={{ fontSize: 13, color: '#6b7280', marginBottom: 14 }}>{modal.body}</p>
              {modal.requireReason && (
                <div className="pi-field" style={{ marginBottom: 14 }}>
                  <label>Reason <span className="req">*</span></label>
                  <input className="pi-input" value={modalReason} onChange={(e) => setModalReason(e.target.value)} placeholder="e.g. Partner decommissioned" />
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                <button className="pi-btn-outline" onClick={() => setModal(null)}>Cancel</button>
                <button
                  className="pi-btn-brand"
                  onClick={async () => {
                    if (modal.requireReason && !modalReason.trim()) {
                      showToast('Please enter a reason before confirming.');
                      return;
                    }
                    const fn = modal.onConfirm;
                    setModal(null);
                    await fn(modalReason.trim());
                  }}
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        )}

        {toast && <div className="pi-toast">{toast}</div>}
      </div>
    );
  }

  // --- DIRECTORY LIST VIEW ---
  const activeCount = partners.filter((p) => p.status === 'active').length;
  const inactiveCount = partners.filter((p) => p.status === 'inactive').length;
  const q = search.toLowerCase();
  const filtered = partners
    .filter((p) => {
      if (listTab === 'active' && p.status !== 'active') return false;
      if (listTab === 'inactive' && p.status !== 'inactive') return false;
      if (categoryFilter !== 'ALL' && p.category !== categoryFilter) return false;
      if (q && !(p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.staging.toLowerCase().includes(q) || p.live.toLowerCase().includes(q))) {
        return false;
      }
      return true;
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="pi-wrap">
      <div className="pi-breadcrumb">
        <button className="pi-back-btn" onClick={() => navigate('/')} title="Back to Dashboard">←</button>
        <button className="pi-crumb-link" onClick={() => navigate('/')}>Home</button> /
        <span>Configuration</span> /
        <strong style={{ color: '#1f2937' }}>Partner Integration</strong>
      </div>

      <div className="pi-card">
        <div className="pi-card-header">
          <div>
            <h2 className="pi-title">Partner Integrations</h2>
            <div className="pi-subtitle">Click any partner row to open its standardized operational tools and partner-specific configuration.</div>
          </div>
        </div>

        <div className="pi-controls-bar">
          <div className="pi-tabs">
            <button className={`pi-tab-btn ${listTab === 'active' ? 'active' : ''}`} onClick={() => setListTab('active')}>
              Active Partners <span className="pi-tab-count">{activeCount}</span>
            </button>
            <button className={`pi-tab-btn ${listTab === 'inactive' ? 'active' : ''}`} onClick={() => setListTab('inactive')}>
              Inactive Partners <span className="pi-tab-count">{inactiveCount}</span>
            </button>
            <button className={`pi-tab-btn ${listTab === 'utilities' ? 'active' : ''}`} onClick={() => setListTab('utilities')}>
              Shared Utilities <span className="pi-tab-count">{sharedUtilities.length}</span>
            </button>
          </div>

          {listTab !== 'utilities' && (
            <div className="pi-filters">
              <input className="pi-search" placeholder="Search partner, category or URL..." value={search} onChange={(e) => setSearch(e.target.value)} />
              <select className="pi-select" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
                <option value="ALL">All Categories</option>
                <option value="Payer">Payer</option>
                <option value="Payment Collection Integration">Payment Collection</option>
                <option value="Forex Partner">Forex Partner</option>
              </select>
            </div>
          )}
        </div>

        {listTab === 'utilities' ? (
          <div style={{ padding: 20, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 16 }}>
            {sharedUtilities.map((u) => (
              <div className="pi-tool-card" style={{ marginBottom: 0 }} key={u.slug}>
                <div className="pi-tool-card-title">{u.name} <span className="pi-badge pi-badge-collection">Cross-Partner Utility</span></div>
                <div className="pi-tool-card-desc">{u.desc}</div>
                {u.slug === 'name-enquiry' ? (
                  <>
                    <div className="pi-form-grid">
                      <div className="pi-field"><label>Country <span className="req">*</span></label><select className="pi-select"><option>Nigeria (NG)</option><option>Kenya (KE)</option><option>Ghana (GH)</option></select></div>
                      <div className="pi-field"><label>Provider <span className="req">*</span></label><select className="pi-select"><option>FirstBank Nigeria</option><option>GTBank</option><option>Access Bank</option></select></div>
                      <div className="pi-field"><label>Account Number <span className="req">*</span></label><input className="pi-input" placeholder="0123456789" /></div>
                    </div>
                    <button className="pi-btn-brand" onClick={() => showToast('Verified Account: ADEWALE OLUSEGUN')}>Check Name</button>
                  </>
                ) : (
                  <>
                    <div className="pi-form-grid">
                      <div className="pi-field"><label>Select Payer <span className="req">*</span></label><select className="pi-select"><option>Cash Express</option><option>Currency Cloud</option><option>Equity Bank</option><option>Paga</option><option>RemitCore</option></select></div>
                    </div>
                    <button className="pi-btn-brand" onClick={() => showToast('Loaded Bank Transfer Settings for selected payer')}>Load Settings</button>
                  </>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="pi-table-wrap">
            <table className="pi-table">
              <colgroup>
                <col style={{ width: '22%' }} />
                <col style={{ width: '16%' }} />
                <col style={{ width: '24%' }} />
                <col style={{ width: '28%' }} />
                <col style={{ width: '10%' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>Partner Name</th>
                  <th>Category</th>
                  <th>Environment URLs</th>
                  <th>Standard &amp; Additional Tools</th>
                  <th style={{ textAlign: 'right' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={5} style={{ textAlign: 'center', padding: 32, color: '#6b7280' }}>No partners match your filter.</td></tr>
                ) : (
                  filtered.map((p) => (
                    <tr key={p.slug} className="pi-row-clickable" onClick={() => navigate(`/configuration/partner-integration/${p.slug}`)}>
                      <td>
                        <div className="pi-partner-name">
                          {p.name}
                          {p.health === 'error' && <span className="pi-badge pi-badge-err" title={p.healthMsg}>Error</span>}
                          {p.health === 'warn' && <span className="pi-badge pi-badge-warn" title={p.healthMsg}>Check</span>}
                        </div>
                      </td>
                      <td><CategoryBadge category={p.category} /></td>
                      <td>
                        <div className="pi-url-chips">
                          {p.staging ? <span className="pi-url-chip ok" title={p.staging}>STG · {hostOf(p.staging)}</span> : <span className="pi-url-chip none">STG · No URL</span>}
                          {p.live ? <span className="pi-url-chip ok" title={p.live}>LIVE · {hostOf(p.live)}</span> : <span className="pi-url-chip none">LIVE · No URL</span>}
                        </div>
                      </td>
                      <td>
                        <div className="pi-tool-pills">
                          {p.tools.map((t) => <span key={t} className="pi-tool-pill">{TOOL_LABELS[t]}</span>)}
                          {p.extra.length > 0 && <span className="pi-tool-pill extra">+{p.extra.length} Additional</span>}
                        </div>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <span className={`pi-badge ${p.status === 'active' ? 'pi-badge-active' : 'pi-badge-inactive'}`}>
                          {p.status === 'active' ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {toast && <div className="pi-toast">{toast}</div>}
    </div>
  );
}
