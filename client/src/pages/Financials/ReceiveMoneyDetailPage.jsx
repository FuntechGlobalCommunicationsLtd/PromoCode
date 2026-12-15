import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

const DetailItem = ({ label, value }) => {
  let display = 'N/A';
  if (typeof value === 'boolean') display = value ? 'Yes' : 'No';
  else if (value !== null && value !== undefined && String(value).trim()) display = String(value);

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', padding: '7px 0', borderBottom: '1px solid #f3f2f1' }}>
      <span style={{ width: '34%', minWidth: 160, fontSize: '0.85rem', color: '#a19f9d' }}>{label}:</span>
      <span style={{ flex: 1, fontSize: '0.88rem', fontWeight: 600, color: '#323130' }}>{display}</span>
    </div>
  );
};

const Section = ({ title, children }) => (
  <div className="panel" style={{ marginBottom: 18 }}>
    <h3 style={{ margin: '0 0 12px 0', fontSize: '1.05rem', fontWeight: 700, color: '#605e5c' }}>{title}</h3>
    <div>{children}</div>
  </div>
);

const money = (currency, amount) => {
  if (amount === null || amount === undefined) return null;
  return `${currency || ''} ${Number(amount).toFixed(2)}`.trim();
};

const fmtDate = (iso) => {
  if (!iso) return null;
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleString('en-GB');
};

const ReceiveMoneyDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError('');
      try {
        const res = await fetch(`/api/admin/receive-money/${encodeURIComponent(id)}`);
        const json = await res.json();
        if (cancelled) return;
        if (!res.ok) {
          setError(json?.error?.message || json?.error || 'Request not found.');
          setDetail(null);
        } else {
          setDetail(json.data || json);
        }
      } catch {
        if (!cancelled) setError('Could not load Receive Money detail.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    if (id) load();
    return () => {
      cancelled = true;
    };
  }, [id]);

  const invoice = detail?.invoice;
  const payer = detail?.payerProfile;

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      <div className="staging-breadcrumb">
        <Link to="/dashboard">Home</Link>
        <span>/</span>
        <Link to="/financials/receive-money">Receive Money</Link>
        <span>/</span>
        <span style={{ fontWeight: 600, color: '#323130' }}>{detail?.referenceNumber || id}</span>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18, flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button
            type="button"
            onClick={() => navigate('/financials/receive-money')}
            style={{ padding: '7px 14px', borderRadius: 20, border: '1px solid #fec9b8', background: '#fff', color: '#323130', fontWeight: 600, cursor: 'pointer' }}
          >
            ← Back
          </button>
          <div>
            <h2 style={{ margin: 0, fontSize: '1.35rem', fontWeight: 700, color: '#323130' }}>
              {detail?.referenceNumber || 'Receive Money Detail'}
            </h2>
            {detail && (
              <div style={{ fontSize: '0.85rem', color: '#605e5c', marginTop: 2 }}>
                {detail.statusLabel || detail.status}
              </div>
            )}
          </div>
        </div>
      </div>

      {loading ? (
        <div className="panel" style={{ padding: 28, textAlign: 'center', color: '#605e5c' }}>
          Loading Receive Money detail…
        </div>
      ) : error || !detail ? (
        <div className="panel" style={{ padding: 28, color: '#c4314b' }}>
          {error || 'Request not found.'}
        </div>
      ) : (
        <>
          <Section title="Request">
            <DetailItem label="Reference" value={detail.referenceNumber} />
            <DetailItem label="TUN" value={detail.tun} />
            <DetailItem label="Status" value={detail.statusLabel} />
            <DetailItem label="Status code" value={detail.status} />
            <DetailItem label="Pending review reason" value={detail.pendingReviewReason} />
            <DetailItem label="Amount" value={money(detail.currency, detail.amount)} />
            <DetailItem label="Description" value={detail.description} />
            <DetailItem label="Invoice reference" value={detail.invoiceReference} />
            <DetailItem label="Platform" value={detail.platform} />
            <DetailItem label="Created" value={fmtDate(detail.dateCreated)} />
            <DetailItem label="Modified" value={fmtDate(detail.dateModified)} />
            <DetailItem label="Expires" value={fmtDate(detail.expireAtUtc)} />
            <DetailItem label="Paid at" value={fmtDate(detail.paidAtUtc)} />
            <DetailItem label="Expired" value={detail.isExpired} />
            <DetailItem label="Can share link" value={detail.canShareLink} />
            <DetailItem label="Email confirmed" value={detail.emailConfirmed} />
          </Section>

          <Section title="Receiver">
            <DetailItem label="Name" value={detail.receiverName} />
            <DetailItem label="Email" value={detail.receiverEmail} />
            <DetailItem label="Phone" value={detail.receiverPhone} />
            <DetailItem label="User id" value={detail.receiverUserId} />
          </Section>

          <Section title="Payer">
            <DetailItem
              label="Name"
              value={[payer?.firstName, payer?.lastName].filter(Boolean).join(' ') || invoice?.businessName}
            />
            <DetailItem label="Email" value={payer?.email || detail.payerEmail} />
            <DetailItem label="Phone" value={payer?.phoneE164 || detail.payerPhoneE164} />
            <DetailItem label="Date of birth" value={payer?.dateOfBirth} />
            <DetailItem label="Gender" value={payer?.gender} />
            <DetailItem
              label="Address"
              value={[payer?.buildingNumber, payer?.addressLine1, payer?.city, payer?.postCode, payer?.countryIso3]
                .filter(Boolean)
                .join(', ')}
            />
            <DetailItem label="Client type" value={invoice?.clientType} />
            <DetailItem label="Payer user id" value={detail.payerUserId} />
          </Section>

          <Section title="Sender Mapping">
            <DetailItem
              label="Mapping status"
              value={
                detail.mappingStatus === 'auto_mapped'
                  ? 'Auto-Mapped'
                  : detail.mappingStatus === 'mapped'
                    ? 'Mapped by Requester'
                    : detail.mappingStatus === 'mismatch'
                      ? 'Mismatch (Action Required)'
                      : detail.mappingStatus === 'unmapped'
                        ? 'Unmapped (Awaiting Mapping)'
                        : '—'
              }
            />
            <DetailItem label="Mapped sender" value={detail.mappedSenderSnapshot?.displayName || detail.mappedSenderName} />
            <DetailItem label="Mapped sender type" value={detail.mappedSenderSnapshot?.senderType} />
            <DetailItem label="Mapped sender email" value={detail.mappedSenderSnapshot?.email} />
            <DetailItem label="Mapped sender id" value={detail.mappedSenderId} />
            <DetailItem
              label="Name match score"
              value={detail.mappingMatchScore != null ? `${detail.mappingMatchScore}%` : null}
            />
            <DetailItem label="Mapped at" value={fmtDate(detail.mappedAt)} />
            <DetailItem label="Mapping reason" value={detail.mappingReason} />
            <DetailItem label="7-day escalation" value={detail.mappingEscalated ? 'ESCALATED (> 7 days unmapped)' : 'No'} />
          </Section>

          <Section title="Settlement settings">
            <DetailItem label="Settlement bank" value={invoice?.settlementBank} />
            <DetailItem label="Settlement account" value={invoice?.settlementMasked} />
            <DetailItem label="Account holder" value={invoice?.settlementHolder} />
            <DetailItem label="Settlement country" value={invoice?.settlementCountryIso3} />
            <DetailItem label="Settlement currency" value={invoice?.settlementCurrency} />
            <DetailItem label="Collection mode" value={invoice?.settlementCollectionMode} />
            <DetailItem label="Beneficiary id" value={invoice?.settlementBeneficiaryId} />
            <DetailItem label="International" value={invoice?.settlementIsInternational} />
          </Section>

          <Section title="Quote settings">
            <DetailItem label="Source" value={invoice?.source} />
            <DetailItem label="Lock mode" value={invoice?.lockMode} />
            <DetailItem label="Amount driver" value={invoice?.amountDriver} />
            <DetailItem label="Bill currency" value={invoice?.billCurrency} />
            <DetailItem label="Payer country" value={invoice?.payerCountryIso3} />
            <DetailItem label="Quoted rate" value={invoice?.quotedRate} />
            <DetailItem label="Absorb fee" value={invoice?.absorbFee} />
            <DetailItem label="Tax %" value={invoice?.taxPercent} />
            <DetailItem
              label="Invoice discount"
              value={
                invoice?.invoiceDiscountType
                  ? `${invoice.invoiceDiscountType} ${invoice.invoiceDiscountValue ?? ''}`
                  : null
              }
            />
            <DetailItem label="Items subtotal" value={money(invoice?.billCurrency || detail.currency, invoice?.itemsSubtotal)} />
            <DetailItem label="Fee" value={money(invoice?.billCurrency || detail.currency, invoice?.fee)} />
            <DetailItem label="Client pays" value={money(invoice?.billCurrency || detail.currency, invoice?.clientPays)} />
            <DetailItem label="You receive" value={money(invoice?.settlementCurrency || detail.currency, invoice?.youReceive)} />
            <DetailItem label="Notes" value={invoice?.notes} />
          </Section>

          {Array.isArray(invoice?.items) && invoice.items.length > 0 && (
            <Section title="Invoice lines">
              <table className="table-container">
                <thead>
                  <tr>
                    <th>Description</th>
                    <th>Qty</th>
                    <th>Unit</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {invoice.items.map((item, idx) => (
                    <tr key={idx}>
                      <td>{item.description || '—'}</td>
                      <td>{item.quantity ?? '—'}</td>
                      <td>{item.unitPrice ?? '—'}</td>
                      <td>{item.amount ?? '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Section>
          )}

          <Section title="Linked records">
            <DetailItem label="TUN" value={detail.tun} />
            <DetailItem label="Ledger transaction id" value={detail.furpTransactionId} />
            <DetailItem label="Retail submission id" value={detail.retailTransactionId} />
          </Section>
        </>
      )}
    </div>
  );
};

export default ReceiveMoneyDetailPage;
