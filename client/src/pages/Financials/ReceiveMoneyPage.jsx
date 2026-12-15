import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

const RECEIVE_MONEY_STATUS_OPTIONS = [
  { value: '', label: 'All statuses' },
  { value: 'SENT', label: 'Sent' },
  { value: 'EMAIL_CONFIRMED', label: 'Payment Processing (email)' },
  { value: 'PAYER_DETAILS', label: 'Payment Processing (details)' },
  { value: 'PAYMENT_PENDING', label: 'Payment Processing (pending)' },
  { value: 'PENDING_REVIEW', label: 'Paying Out' },
  { value: 'PAID', label: 'Paid Out' },
  { value: 'CANCELLED', label: 'Cancelled' },
  { value: 'FAILED', label: 'Failed' },
  { value: 'EXPIRED', label: 'Expired' },
];

const STATUS_DOT_COLOR = {
  SENT: '#0078d4',
  EMAIL_CONFIRMED: '#d83b01',
  PAYER_DETAILS: '#d83b01',
  PAYMENT_PENDING: '#ca5010',
  PENDING_REVIEW: '#8764b8',
  PAID: '#107c10',
  CANCELLED: '#8a8886',
  FAILED: '#c4314b',
  EXPIRED: '#8a8886',
};

function isoDate(d) {
  return d.toISOString().slice(0, 10);
}

function defaultRange() {
  const today = new Date();
  const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
  return { start: isoDate(weekAgo), end: isoDate(today) };
}

const ReceiveMoneyPage = () => {
  const initial = useMemo(() => defaultRange(), []);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [showFilter, setShowFilter] = useState(false);

  const [draftStatus, setDraftStatus] = useState('');
  const [draftStart, setDraftStart] = useState(initial.start);
  const [draftEnd, setDraftEnd] = useState(initial.end);

  const [appliedFilter, setAppliedFilter] = useState({
    Status: '',
    StartDate: initial.start,
    EndDate: initial.end,
  });

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [rows, setRows] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [warning, setWarning] = useState('');

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(searchTerm.trim());
      setPage(1);
    }, 350);
    return () => clearTimeout(t);
  }, [searchTerm]);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      try {
        const qs = new URLSearchParams({
          PageNo: String(page),
          PageSize: String(pageSize),
        });
        if (appliedFilter.StartDate) qs.set('StartDate', appliedFilter.StartDate);
        if (appliedFilter.EndDate) qs.set('EndDate', appliedFilter.EndDate);
        if (appliedFilter.Status) qs.set('Status', appliedFilter.Status);
        if (debouncedSearch) qs.set('SearchingText', debouncedSearch);

        const res = await fetch(`/api/admin/receive-money?${qs.toString()}`);
        const json = await res.json();
        if (cancelled) return;
        setRows(Array.isArray(json.data) ? json.data : []);
        setTotalCount(Number(json.totalCount || 0));
        setTotalPages(Math.max(1, Number(json.totalPages || 1)));
        setWarning(json.warning || '');
      } catch (err) {
        if (!cancelled) {
          setRows([]);
          setWarning('Could not load Receive Money requests from local mirror API.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [appliedFilter, debouncedSearch, page, pageSize]);

  const handleApplyFilter = (e) => {
    e.preventDefault();
    setAppliedFilter({
      Status: draftStatus,
      StartDate: draftStart,
      EndDate: draftEnd,
    });
    setPage(1);
    setShowFilter(false);
  };

  const handleResetFilter = () => {
    const fresh = defaultRange();
    setDraftStatus('');
    setDraftStart(fresh.start);
    setDraftEnd(fresh.end);
    setAppliedFilter({ Status: '', StartDate: fresh.start, EndDate: fresh.end });
    setSearchTerm('');
    setDebouncedSearch('');
    setPage(1);
  };

  const formatDateTime = (iso) => {
    if (!iso) return '—';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div style={{ maxWidth: 1400, margin: '0 auto' }}>
      <div className="staging-breadcrumb">
        <Link to="/dashboard">Home</Link>
        <span>/</span>
        <Link to="/financials/debits">Financials</Link>
        <span>/</span>
        <span style={{ fontWeight: 600, color: '#323130' }}>Receive Money</span>
      </div>

      <div className="panel" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 700, margin: 0, color: '#323130' }}>
              Receive Money
            </h2>
            <p style={{ margin: '4px 0 0 0', color: '#605e5c', fontSize: '0.875rem' }}>
              Monitor customer Receive Money requests mirrored from the local Rhemito database.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
            <input
              type="text"
              placeholder="Search by RM ref, TUN, payer email, or description"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                padding: '8px 14px',
                borderRadius: 6,
                border: '1px solid #edebe9',
                fontSize: '0.875rem',
                minWidth: 300,
                outline: 'none',
              }}
            />
            <button
              type="button"
              onClick={() => setShowFilter((prev) => !prev)}
              style={{
                padding: '8px 16px',
                borderRadius: 6,
                border: 'none',
                background: '#FB4B14',
                color: '#ffffff',
                fontWeight: 600,
                fontSize: '0.875rem',
                cursor: 'pointer',
              }}
            >
              {showFilter ? 'Hide Filter' : 'Filter'}
            </button>
          </div>
        </div>

        {showFilter && (
          <form onSubmit={handleApplyFilter} style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid #edebe9' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#605e5c', marginBottom: 4 }}>
                  Status
                </label>
                <select
                  value={draftStatus}
                  onChange={(e) => setDraftStatus(e.target.value)}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: 6, border: '1px solid #edebe9', background: '#fff' }}
                >
                  {RECEIVE_MONEY_STATUS_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#605e5c', marginBottom: 4 }}>
                  From date
                </label>
                <input
                  type="date"
                  value={draftStart}
                  onChange={(e) => setDraftStart(e.target.value)}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: 6, border: '1px solid #edebe9' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#605e5c', marginBottom: 4 }}>
                  To date
                </label>
                <input
                  type="date"
                  value={draftEnd}
                  onChange={(e) => setDraftEnd(e.target.value)}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: 6, border: '1px solid #edebe9' }}
                />
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
              <button
                type="submit"
                style={{ padding: '7px 16px', borderRadius: 6, border: 'none', background: '#FB4B14', color: '#fff', fontWeight: 600, cursor: 'pointer' }}
              >
                Apply
              </button>
              <button
                type="button"
                onClick={handleResetFilter}
                style={{ padding: '7px 16px', borderRadius: 6, border: '1px solid #FB4B14', background: '#fff', color: '#FB4B14', fontWeight: 600, cursor: 'pointer' }}
              >
                Reset
              </button>
            </div>
          </form>
        )}
      </div>

      {warning && (
        <div style={{ marginBottom: 16, padding: '10px 14px', borderRadius: 8, background: '#fff4ce', border: '1px solid #ffb900', color: '#323130', fontSize: '0.85rem' }}>
          {warning}
        </div>
      )}

      <div className="panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 10 }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#605e5c' }}>
            {loading ? 'Loading…' : `${totalCount} ${totalCount === 1 ? 'request' : 'requests'}`}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: '0.8rem', color: '#605e5c' }}>Rows:</span>
            <select
              value={pageSize}
              onChange={(e) => { setPageSize(Number(e.target.value)); setPage(1); }}
              style={{ padding: '5px 10px', borderRadius: 6, border: '1px solid #edebe9', background: '#fff', fontSize: '0.82rem' }}
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
          </div>
        </div>

        <div style={{ overflowX: 'auto', border: '1px solid #edebe9', borderRadius: 8 }}>
          <table className="table-container">
            <thead>
              <tr>
                <th>Ref</th>
                <th>Status</th>
                <th>TUN</th>
                <th>Date</th>
                <th>Platform</th>
                <th>Receiver</th>
                <th>Payer</th>
                <th>Sender Mapping</th>
                <th>Amount</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={10} style={{ textAlign: 'center', padding: 28, color: '#605e5c' }}>
                    Loading Receive Money requests…
                  </td>
                </tr>
              ) : rows.length === 0 ? (
                <tr>
                  <td colSpan={10} style={{ textAlign: 'center', padding: 28, color: '#605e5c' }}>
                    No Receive Money requests match the current filter.
                  </td>
                </tr>
              ) : (
                rows.map((item) => (
                  <tr key={item.id}>
                    <td style={{ fontWeight: 600 }}>
                      <Link
                        to={`/financials/receive-money/${encodeURIComponent(item.id)}`}
                        style={{ color: '#FB4B14', textDecoration: 'none' }}
                      >
                        {item.referenceNumber || 'N/A'}
                      </Link>
                    </td>
                    <td>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.82rem', fontWeight: 600 }}>
                        <span
                          style={{
                            width: 9,
                            height: 9,
                            borderRadius: '50%',
                            background: STATUS_DOT_COLOR[item.status] || '#8a8886',
                            display: 'inline-block',
                          }}
                        />
                        {item.statusLabel || item.status}
                      </span>
                    </td>
                    <td style={{ fontSize: '0.82rem', color: '#605e5c' }}>{item.tun || '—'}</td>
                    <td style={{ fontSize: '0.8rem', color: '#605e5c' }}>{formatDateTime(item.dateCreated)}</td>
                    <td style={{ fontSize: '0.8rem' }}>{item.platform || 'RHEMITO_WEB'}</td>
                    <td style={{ fontWeight: 500 }}>{item.receiverName || 'N/A'}</td>
                    <td>{item.payerEmail || '—'}</td>
                    <td style={{ fontSize: '0.8rem' }}>
                      {item.mappingStatus === 'auto_mapped' ? (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '2px 8px', borderRadius: 999, background: '#e6f4ea', color: '#137333', fontWeight: 600 }}>
                          Auto-Mapped{item.mappedSenderName ? ` · ${item.mappedSenderName}` : ''}
                        </span>
                      ) : item.mappingStatus === 'mapped' ? (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '2px 8px', borderRadius: 999, background: '#e8f0fe', color: '#1967d2', fontWeight: 600 }}>
                          Mapped{item.mappedSenderName ? ` · ${item.mappedSenderName}` : ''}{item.mappingMatchScore != null ? ` (${item.mappingMatchScore}%)` : ''}
                        </span>
                      ) : item.mappingStatus === 'mismatch' ? (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '2px 8px', borderRadius: 999, background: '#fce8e6', color: '#c5221f', fontWeight: 600 }}>
                          Mismatch
                        </span>
                      ) : item.mappingStatus === 'unmapped' ? (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '2px 8px', borderRadius: 999, background: '#fef7e0', color: '#b06000', fontWeight: 600 }}>
                          Unmapped
                        </span>
                      ) : (
                        <span style={{ color: '#8a8886' }}>—</span>
                      )}
                    </td>
                    <td style={{ fontWeight: 700, color: '#323130' }}>
                      {`${item.currency || ''} ${Number(item.amount ?? 0).toFixed(2)}`.trim()}
                    </td>
                    <td style={{ fontSize: '0.82rem', color: '#605e5c' }}>{item.description || '—'}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14 }}>
          <span style={{ fontSize: '0.82rem', color: '#605e5c' }}>
            Page {page} of {totalPages}
          </span>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              style={{ padding: '6px 12px', borderRadius: 6, border: '1px solid #edebe9', background: '#fff', cursor: page <= 1 ? 'not-allowed' : 'pointer' }}
            >
              Previous
            </button>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              style={{ padding: '6px 12px', borderRadius: 6, border: '1px solid #edebe9', background: '#fff', cursor: page >= totalPages ? 'not-allowed' : 'pointer' }}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReceiveMoneyPage;
