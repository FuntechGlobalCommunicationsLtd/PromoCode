import React, { useCallback, useEffect, useState } from 'react';

const CURRENCIES = ['GBP', 'EUR', 'USD', 'NGN', 'KES', 'GHS', 'ZAR', 'CAD', 'AUD', 'INR'];
const CURRENCY_SYMBOLS = {
  GBP: '£',
  EUR: '€',
  USD: '$',
  NGN: '₦',
  KES: 'KSh',
  GHS: 'GH₵',
  ZAR: 'R',
  CAD: 'CA$',
  AUD: 'A$',
  INR: '₹',
};

const todayIso = () => new Date().toISOString().slice(0, 10);
const nextYearIso = () => {
  const d = new Date();
  d.setFullYear(d.getFullYear() + 1);
  return d.toISOString().slice(0, 10);
};

const emptyForm = () => ({
  name: 'Receive Money | Request & Earn',
  currency: 'GBP',
  status: 'ACTIVE',
  commission_type: 'FIXED',
  credit_amount: '3',
  commission_percentage: '0',
  max_bonus_type: 'AMOUNT',
  max_bonus_value: '',
  min_transaction_threshold: '0',
  validity_days: '90',
  claim_expiry_days: '90',
  start_date: todayIso(),
  end_date: nextYearIso(),
});

const ReceiveMoneyRewardsPanel = () => {
  const [rows, setRows] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm());
  const [message, setMessage] = useState({ type: '', text: '' });
  const [modalError, setModalError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/bonus-schemes');
      const json = await res.json();
      const all = Array.isArray(json.data) ? json.data : [];
      setRows(all.filter((r) => String(r.bonus_type || '').toUpperCase() === 'REQUEST_MONEY'));
    } catch {
      setMessage({ type: 'error', text: 'Could not load Receive Money rewards.' });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const setField = (patch) => setForm((prev) => ({ ...prev, ...patch }));

  // Live real-time cap & percentage validation so admin sees errors immediately while typing
  const liveValidationError = (() => {
    const maxVal = form.max_bonus_value === '' ? 0 : Number(form.max_bonus_value);
    const reqPct = form.commission_type === 'PERCENTAGE' ? Number(form.commission_percentage) || 0 : 0;
    const reqAmt = form.commission_type === 'FIXED' ? Number(form.credit_amount) || 0 : 0;

    if (form.max_bonus_type === 'PERCENT' && maxVal > 100) {
      return 'Maximum bonus percentage cannot exceed 100%.';
    }
    if (form.commission_type === 'PERCENTAGE' && reqPct > 100) {
      return 'Requester bonus percentage cannot exceed 100%.';
    }
    if (form.max_bonus_type === 'PERCENT' && maxVal > 0 && form.commission_type === 'PERCENTAGE' && reqPct > maxVal) {
      return `Requester bonus (${reqPct}%) cannot exceed the maximum bonus (${maxVal}%).`;
    }
    if (form.max_bonus_type === 'AMOUNT' && maxVal > 0 && form.commission_type === 'FIXED' && reqAmt > maxVal) {
      return `Requester bonus (${form.currency} ${reqAmt.toFixed(2)}) cannot exceed the maximum bonus (${form.currency} ${maxVal.toFixed(2)}).`;
    }

    // Calculated check at Minimum request amount
    const minReq = Number(form.min_transaction_threshold) || 0;
    if (minReq > 0) {
      const reqAtMin = form.commission_type === 'PERCENTAGE' ? Math.round((minReq * reqPct)) / 100 : reqAmt;
      const capAtMin = maxVal > 0
        ? (form.max_bonus_type === 'PERCENT' ? Math.round((minReq * maxVal)) / 100 : maxVal)
        : minReq;
      const effectiveCapAtMin = Math.min(minReq, capAtMin);
      if (reqAtMin > effectiveCapAtMin) {
        const sym = CURRENCY_SYMBOLS[form.currency] || `${form.currency} `;
        return `At minimum request (${sym}${minReq.toFixed(2)}), Requester bonus (${sym}${reqAtMin.toFixed(2)}) exceeds the maximum bonus (${sym}${effectiveCapAtMin.toFixed(2)}).`;
      }
    }
    return '';
  })();

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm());
    setMessage({ type: '', text: '' });
    setModalError('');
    setFormOpen(true);
  };

  const openEdit = (row) => {
    setEditingId(row.id);
    const rules = row.eligibility_rules || {};
    const maxVal = row.max_bonus_value ?? rules.maxBonusValue ?? row.max_award ?? 0;
    setForm({
      name: row.name || '',
      currency: row.currency || 'GBP',
      status: String(row.status || 'ACTIVE').toUpperCase(),
      commission_type: String(row.commission_type || 'FIXED').toUpperCase() === 'PERCENTAGE' ? 'PERCENTAGE' : 'FIXED',
      credit_amount: String(row.credit_amount ?? '0'),
      commission_percentage: String(row.commission_percentage ?? '0'),
      max_bonus_type: String(row.max_bonus_type || rules.maxBonusType || 'AMOUNT').toUpperCase() === 'PERCENT' ? 'PERCENT' : 'AMOUNT',
      max_bonus_value: Number(maxVal) > 0 ? String(maxVal) : '',
      min_transaction_threshold: String(row.min_transaction_threshold ?? '0'),
      validity_days: String(rules.validityDays ?? '90'),
      claim_expiry_days: String(row.claim_expiry_days ?? rules.claimExpiryDays ?? '90'),
      start_date: String(row.start_date || todayIso()).slice(0, 10),
      end_date: String(row.end_date || nextYearIso()).slice(0, 10),
    });
    setMessage({ type: '', text: '' });
    setModalError('');
    setFormOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setModalError('');
    if (!form.name.trim()) {
      setModalError('Enter a name for this Receive Money reward.');
      return;
    }
    if (form.commission_type === 'PERCENTAGE') {
      const pct = Number(form.commission_percentage);
      if (Number.isNaN(pct) || pct <= 0 || pct > 100) {
        setModalError('Requester bonus percentage must be between 0.01% and 100%.');
        return;
      }
    }
    const maxVal = form.max_bonus_value === '' ? 0 : Number(form.max_bonus_value);
    if (Number.isNaN(maxVal) || maxVal < 0) {
      setModalError('Maximum bonus must be 0 or more.');
      return;
    }
    if (form.max_bonus_type === 'PERCENT' && maxVal > 100) {
      setModalError('Maximum bonus percentage cannot exceed 100%.');
      return;
    }
    if (form.commission_type === 'FIXED' && form.max_bonus_type === 'AMOUNT' && maxVal > 0 && (Number(form.credit_amount) || 0) > maxVal) {
      setModalError(
        `Requester bonus (${form.currency} ${(Number(form.credit_amount) || 0).toFixed(2)}) cannot exceed the maximum bonus cap (${form.currency} ${maxVal.toFixed(2)}).`,
      );
      return;
    }
    if (form.commission_type === 'PERCENTAGE' && form.max_bonus_type === 'PERCENT' && maxVal > 0 && (Number(form.commission_percentage) || 0) > maxVal) {
      setModalError(`Requester bonus (${Number(form.commission_percentage) || 0}%) cannot exceed the maximum bonus cap (${maxVal}%).`);
      return;
    }
    if (form.status === 'ACTIVE') {
      const today = todayIso();
      const clash = rows.find(
        (r) =>
          String(r.status || '').toUpperCase() === 'ACTIVE' &&
          (!r.end_date || String(r.end_date).slice(0, 10) >= today) &&
          String(r.currency || '').toUpperCase() === form.currency &&
          String(r.id) !== String(editingId),
      );
      if (clash) {
        setModalError(`An active Receive Money reward already exists for ${form.currency}. Deactivate that one first.`);
        return;
      }
    }

    setSaving(true);
    setMessage({ type: '', text: '' });
    try {
      const payload = {
        name: form.name.trim(),
        bonus_type: 'REQUEST_MONEY',
        currency: form.currency,
        status: form.status,
        commission_type: form.commission_type,
        credit_amount: form.commission_type === 'FIXED' ? Number(form.credit_amount) || 0 : 0,
        commission_percentage: form.commission_type === 'PERCENTAGE' ? Number(form.commission_percentage) || 0 : 0,
        max_award: form.max_bonus_type === 'AMOUNT' && maxVal > 0 ? maxVal : null,
        max_bonus_type: form.max_bonus_type,
        max_bonus_value: maxVal,
        sender_reward_type: 'FIXED',
        sender_reward: 0,
        sender_reward_percentage: 0,
        claim_expiry_days: Number(form.claim_expiry_days) || 90,
        min_transaction_threshold: Number(form.min_transaction_threshold) || 0,
        start_date: form.start_date,
        end_date: form.end_date,
        eligibility_rules: {
          validityDays: Number(form.validity_days) || 90,
          claimExpiryDays: Number(form.claim_expiry_days) || 90,
          senderRewardType: 'FIXED',
          senderReward: 0,
          senderRewardPercentage: 0,
          maxBonusType: form.max_bonus_type,
          maxBonusValue: maxVal,
          oneTimeOnly: false,
          segments: ['all'],
        },
      };

      const url = editingId ? `/api/bonus-schemes/${editingId}` : '/api/bonus-schemes';
      const method = editingId ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        setModalError(json?.message || json?.error || 'Could not save reward.');
      } else {
        setFormOpen(false);
        setEditingId(null);
        setMessage({ type: 'success', text: editingId ? 'Receive Money reward updated.' : 'Receive Money reward created.' });
        load();
      }
    } catch {
      setModalError('Could not save Receive Money reward.');
    } finally {
      setSaving(false);
    }
  };

  const toggleStatus = async (row, nextStatus) => {
    if (nextStatus === 'ACTIVE') {
      const today = todayIso();
      const clash = rows.find(
        (r) =>
          String(r.id) !== String(row.id) &&
          String(r.status || '').toUpperCase() === 'ACTIVE' &&
          (!r.end_date || String(r.end_date).slice(0, 10) >= today) &&
          String(r.currency || '').toUpperCase() === String(row.currency || '').toUpperCase(),
      );
      if (clash) {
        setMessage({
          type: 'error',
          text: `An active Receive Money reward already exists for ${row.currency}. Deactivate that one first.`,
        });
        return;
      }
    }
    try {
      const res = await fetch(`/api/bonus-schemes/${row.id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (!res.ok) {
        const json = await res.json();
        setMessage({ type: 'error', text: json?.message || 'Could not update status.' });
      } else {
        setMessage({ type: 'success', text: nextStatus === 'ACTIVE' ? 'Reward activated.' : 'Reward deactivated.' });
        load();
      }
    } catch {
      setMessage({ type: 'error', text: 'Could not update status.' });
    }
  };

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      <div className="panel" style={{ marginBottom: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h2 style={{ margin: 0, fontSize: '1.35rem', fontWeight: 700, color: '#323130' }}>
              Receive Money Rewards (Request &amp; Earn)
            </h2>
            <p style={{ margin: '4px 0 0 0', fontSize: '0.875rem', color: '#605e5c' }}>
              One active REQUEST_MONEY reward per currency. Requester gets a bonus; Payer gets an instant discount off payment.
            </p>
          </div>
          <button
            type="button"
            onClick={openCreate}
            style={{ padding: '8px 16px', borderRadius: 6, border: 'none', background: '#FB4B14', color: '#fff', fontWeight: 600, cursor: 'pointer' }}
          >
            + Create reward
          </button>
        </div>

        {message.text && (
          <div
            style={{
              marginTop: 14,
              padding: '10px 14px',
              borderRadius: 6,
              fontSize: '0.85rem',
              background: message.type === 'error' ? '#fde7e9' : '#dff6dd',
              color: message.type === 'error' ? '#a4262c' : '#107c10',
            }}
          >
            {message.text}
          </div>
        )}
      </div>

      {formOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={editingId ? 'Edit Receive Money reward' : 'Create Receive Money reward'}
          onClick={(e) => {
            if (e.target === e.currentTarget) setFormOpen(false);
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1000,
            background: 'rgba(15, 23, 42, 0.55)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
            overflowY: 'auto',
          }}
        >
          <div
            style={{
              background: '#ffffff',
              borderRadius: 12,
              width: '100%',
              maxWidth: 880,
              maxHeight: '90vh',
              overflowY: 'auto',
              boxShadow: '0 20px 50px rgba(15, 23, 42, 0.25)',
              padding: '24px 28px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 700, color: '#1e293b' }}>
                {editingId ? 'Edit Receive Money reward' : 'Create Receive Money reward'}
              </h3>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                style={{ border: 'none', background: 'transparent', fontSize: '1.2rem', cursor: 'pointer', color: '#64748b', padding: 4 }}
                aria-label="Close"
              >
                ✕
              </button>
            </div>
            <form onSubmit={handleSave}>
              {(liveValidationError || modalError) && (
                <div
                  role="alert"
                  style={{
                    marginBottom: 16,
                    padding: '10px 14px',
                    borderRadius: 6,
                    fontSize: '0.84rem',
                    fontWeight: 600,
                    background: '#fde7e9',
                    border: '1px solid #f1aeb5',
                    color: '#a4262c',
                  }}
                >
                  {liveValidationError || modalError}
                </div>
              )}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 16 }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: 6 }}>
                    Name <span style={{ color: '#ef4444' }}>*</span>
                  </label>
                  <input
                    value={form.name}
                    onChange={(e) => setField({ name: e.target.value })}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: 6, border: '1px solid #e2e8f0', fontSize: '0.88rem' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: 6 }}>
                    Currency <span style={{ color: '#ef4444' }}>*</span>
                  </label>
                  <select
                    value={form.currency}
                    onChange={(e) => setField({ currency: e.target.value })}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: 6, border: '1px solid #e2e8f0', background: '#fff', fontSize: '0.88rem' }}
                  >
                    {CURRENCIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <p style={{ margin: '4px 0 0 0', fontSize: '0.74rem', color: '#64748b' }}>
                    Rhemito staging and Trust widget staging both show this reward for requests in this currency.
                  </p>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: 6 }}>
                    Maximum bonus
                  </label>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <select
                      value={form.max_bonus_type}
                      onChange={(e) => setField({ max_bonus_type: e.target.value })}
                      style={{ minWidth: 150, padding: '9px 10px', borderRadius: 6, border: '1px solid #e2e8f0', background: '#fff', fontSize: '0.85rem' }}
                    >
                      <option value="AMOUNT">Amount ({form.currency})</option>
                      <option value="PERCENT">Percent (%)</option>
                    </select>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      max={form.max_bonus_type === 'PERCENT' ? '100' : undefined}
                      placeholder={form.max_bonus_type === 'PERCENT' ? '0 - 100' : '0.00'}
                      value={form.max_bonus_value}
                      onChange={(e) => setField({ max_bonus_value: e.target.value })}
                      style={{ flex: 1, minWidth: 0, padding: '9px 12px', borderRadius: 6, border: '1px solid #e2e8f0', fontSize: '0.88rem' }}
                    />
                  </div>
                  <p style={{ margin: '4px 0 0 0', fontSize: '0.74rem', color: '#64748b' }}>
                    Requester bonus for one request cannot exceed this cap or the request amount. % cannot exceed 100.
                  </p>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: 6 }}>
                    Minimum request ({form.currency})
                  </label>
                  <div style={{ display: 'flex', alignItems: 'center', borderRadius: 6, border: '1px solid #e2e8f0', background: '#fff', overflow: 'hidden' }}>
                    <span
                      style={{
                        padding: '9px 12px',
                        background: '#f8fafc',
                        borderRight: '1px solid #e2e8f0',
                        fontSize: '0.88rem',
                        fontWeight: 600,
                        color: '#475569',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {CURRENCY_SYMBOLS[form.currency] || form.currency}
                    </span>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      value={form.min_transaction_threshold}
                      onChange={(e) => setField({ min_transaction_threshold: e.target.value })}
                      style={{ flex: 1, minWidth: 0, padding: '9px 12px', border: 'none', outline: 'none', fontSize: '0.88rem' }}
                    />
                  </div>
                  <p style={{ margin: '4px 0 0 0', fontSize: '0.74rem', color: '#64748b' }}>
                    The request must be at least this amount. 0 means any amount.
                  </p>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: 6 }}>
                    Requester bonus <span style={{ color: '#ef4444' }}>*</span>
                  </label>
                  <select
                    value={form.commission_type}
                    onChange={(e) => setField({ commission_type: e.target.value })}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: 6, border: '1px solid #e2e8f0', background: '#fff', fontSize: '0.88rem' }}
                  >
                    <option value="FIXED">Fixed amount credited to Receive Money wallet</option>
                    <option value="PERCENTAGE">Percentage of the amount requested</option>
                  </select>
                </div>
                {form.commission_type === 'PERCENTAGE' ? (
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: 6 }}>
                      Percentage <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      min="0.01"
                      max="100"
                      value={form.commission_percentage}
                      onChange={(e) => setField({ commission_percentage: e.target.value })}
                      style={{ width: '100%', padding: '9px 12px', borderRadius: 6, border: '1px solid #e2e8f0', fontSize: '0.88rem' }}
                    />
                    <p style={{ margin: '4px 0 0 0', fontSize: '0.74rem', color: '#64748b' }}>Between 0.01% and 100%.</p>
                  </div>
                ) : (
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: 6 }}>
                      Bonus amount ({form.currency}) <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      value={form.credit_amount}
                      onChange={(e) => setField({ credit_amount: e.target.value })}
                      style={{ width: '100%', padding: '9px 12px', borderRadius: 6, border: '1px solid #e2e8f0', fontSize: '0.88rem' }}
                    />
                  </div>
                )}
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: 6 }}>
                    Bonus credit stays valid (days) <span style={{ color: '#ef4444' }}>*</span>
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="730"
                    value={form.validity_days}
                    onChange={(e) => setField({ validity_days: e.target.value })}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: 6, border: '1px solid #e2e8f0', fontSize: '0.88rem' }}
                  />
                  <p style={{ margin: '4px 0 0 0', fontSize: '0.74rem', color: '#64748b' }}>
                    Validity window for Requester bonus credited to their Receive Money wallet (default 90 days).
                  </p>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: 6 }}>
                    Starts
                  </label>
                  <input
                    type="date"
                    value={form.start_date}
                    onChange={(e) => setField({ start_date: e.target.value })}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: 6, border: '1px solid #e2e8f0', fontSize: '0.88rem' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: 6 }}>
                    Ends
                  </label>
                  <input
                    type="date"
                    value={form.end_date}
                    onChange={(e) => setField({ end_date: e.target.value })}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: 6, border: '1px solid #e2e8f0', fontSize: '0.88rem' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: 6 }}>
                    Status <span style={{ color: '#ef4444' }}>*</span>
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) => setField({ status: e.target.value })}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: 6, border: '1px solid #e2e8f0', background: '#fff', fontSize: '0.88rem' }}
                  >
                    <option value="ACTIVE">Active</option>
                    <option value="INACTIVE">Inactive</option>
                  </select>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 24 }}>
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  style={{ padding: '8px 18px', borderRadius: 6, border: '1px solid #FB4B14', background: '#fff', color: '#FB4B14', fontWeight: 600, cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving || Boolean(liveValidationError)}
                  style={{
                    padding: '8px 18px',
                    borderRadius: 6,
                    border: 'none',
                    background: saving || liveValidationError ? '#cbd5e1' : '#FB4B14',
                    color: '#fff',
                    fontWeight: 600,
                    cursor: saving || liveValidationError ? 'not-allowed' : 'pointer',
                  }}
                >
                  {saving ? 'Saving…' : editingId ? 'Save changes' : 'Create reward'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, flexWrap: 'wrap', gap: 10 }}>
          <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 700, color: '#323130' }}>Existing rewards</h3>
          {rows.some((r) => ['Ended', 'Archived'].includes(r.display_status)) && (
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.82rem', color: '#605e5c', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={showHistory}
                onChange={(e) => setShowHistory(e.target.checked)}
                style={{ accentColor: '#FB4B14' }}
              />
              Show ended &amp; archived ({rows.filter((r) => ['Ended', 'Archived'].includes(r.display_status)).length})
            </label>
          )}
        </div>
        <div style={{ overflowX: 'auto', border: '1px solid #edebe9', borderRadius: 8 }}>
          <table className="table-container">
            <thead>
              <tr>
                <th>Reward</th>
                <th>Currency</th>
                <th>Requester Bonus</th>
                <th>Minimum</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={6} style={{ textAlign: 'center', padding: 24 }}>Loading…</td></tr>
              ) : (() => {
                const visibleRows = showHistory
                  ? rows
                  : rows.filter((r) => !['Ended', 'Archived'].includes(r.display_status));
                if (visibleRows.length === 0) {
                  return (
                    <tr><td colSpan={6} style={{ textAlign: 'center', padding: 24, color: '#605e5c' }}>No active Receive Money rewards configured yet. Click &ldquo;+ Create reward&rdquo; to add one.</td></tr>
                  );
                }
                return visibleRows.map((row) => {
                  const ds = row.display_status || row.status;
                  const isArchived = ds === 'Archived' || String(row.status).toUpperCase() === 'ARCHIVED';
                  const isEnded = ds === 'Ended';
                  const isLiveActive = !isArchived && !isEnded && String(row.status).toUpperCase() === 'ACTIVE';
                  return (
                    <tr key={row.id}>
                      <td style={{ fontWeight: 600 }}>{row.name}</td>
                      <td>{row.currency}</td>
                      <td>
                        <div>
                          {String(row.commission_type).toUpperCase() === 'PERCENTAGE'
                            ? `${row.commission_percentage}%`
                            : `${row.currency} ${Number(row.credit_amount || 0).toFixed(2)}`}
                        </div>
                        {Number(row.max_bonus_value || 0) > 0 && (
                          <div style={{ fontSize: '0.74rem', color: '#64748b', marginTop: 2 }}>
                            Max bonus: {row.max_bonus_type === 'PERCENT'
                              ? `${row.max_bonus_value}%`
                              : `${row.currency} ${Number(row.max_bonus_value).toFixed(2)}`}
                          </div>
                        )}
                      </td>
                      <td>{row.currency} {Number(row.min_transaction_threshold || 0).toFixed(2)}</td>
                      <td>{ds}</td>
                      <td>
                        {isArchived ? (
                          <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>—</span>
                        ) : (
                          <div style={{ display: 'flex', gap: 8 }}>
                            <button
                              type="button"
                              onClick={() => openEdit(row)}
                              style={{ padding: '4px 10px', borderRadius: 4, border: '1px solid #FB4B14', background: '#fff', color: '#FB4B14', cursor: 'pointer', fontSize: '0.8rem' }}
                            >
                              Edit
                            </button>
                            {isLiveActive ? (
                              <button
                                type="button"
                                onClick={() => toggleStatus(row, 'INACTIVE')}
                                style={{ padding: '4px 10px', borderRadius: 4, border: '1px solid #c4314b', background: '#fff', color: '#c4314b', cursor: 'pointer', fontSize: '0.8rem' }}
                              >
                                Deactivate
                              </button>
                            ) : !isEnded ? (
                              <button
                                type="button"
                                onClick={() => toggleStatus(row, 'ACTIVE')}
                                style={{ padding: '4px 10px', borderRadius: 4, border: '1px solid #107c10', background: '#fff', color: '#107c10', cursor: 'pointer', fontSize: '0.8rem' }}
                              >
                                Activate
                              </button>
                            ) : null}
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                });
              })()}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ReceiveMoneyRewardsPanel;
