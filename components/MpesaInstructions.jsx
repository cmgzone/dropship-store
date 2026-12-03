import { SITE } from '@/lib/site';

/**
 * Pay-with-M-Pesa instructions. Reads the business shortcode from the
 * environment so the same block works for paybill, buy-goods till or a plain
 * send-money number without a code change.
 */
export default function MpesaInstructions({ reference, compact = false }) {
  const { paybill, till, sendMoney, accountName } = SITE.mpesa;
  const rows = [];

  if (paybill) {
    rows.push(['Paybill', paybill]);
    rows.push(['Account', reference || 'Your order number']);
  }
  if (till) rows.push(['Buy Goods Till', till]);
  if (!paybill && !till && sendMoney) rows.push(['Send money to', sendMoney]);

  return (
    <div className={`bank-box${compact ? ' bank-box-compact' : ''}`} style={compact ? undefined : { marginTop: 14 }}>
      <dl>
        {rows.map(([label, value]) => (
          <div key={label} className="bank-row">
            <dt>{label}</dt>
            <dd className="mono">{value}</dd>
          </div>
        ))}
        <div className="bank-row">
          <dt>Account name</dt>
          <dd>{accountName}</dd>
        </div>
      </dl>
    </div>
  );
}
