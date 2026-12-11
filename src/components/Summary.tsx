import { money } from '../types';
import styles from './components.module.css';
import summaryStyles from './Summary.module.css';

export function Summary({
  subtotal,
  shipping = 0,
}: {
  subtotal: number;
  shipping?: number;
}) {
  return (
    <aside className={styles.card} aria-label='Order summary'>
      <h2>Order summary</h2>
      <dl>
        <div>
          <dt>Medication subtotal</dt>
          <dd>{money(subtotal)}</dd>
        </div>
        <div>
          <dt>Shipping</dt>
          <dd>{shipping ? money(shipping) : 'Free'}</dd>
        </div>
        <div className={summaryStyles.total}>
          <dt>Estimated total</dt>
          <dd>{money(subtotal + shipping)}</dd>
        </div>
      </dl>
      <p className={styles.muted}>
        Illustrative prices only. No actual charges.
      </p>
    </aside>
  );
}
