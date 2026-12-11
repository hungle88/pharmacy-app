import { Link } from 'react-router-dom';
import {
  useAppDispatch,
  useAppSelector,
  selectSubtotal,
  selectCartItems,
} from '../app/store';
import { removeItem } from '../slices/cart';
import { money } from '../types';
import { Summary } from './Summary';
import styles from './components.module.css';
import pageStyles from './Cart.module.css';

export function Cart() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const subtotal = useAppSelector(selectSubtotal);
  return (
    <>
      <p className={styles.eyebrow}>STEP 1 OF 3</p>
      <h1>Your cart</h1>
      {!items.length ? (
        <div className={styles.card}>
          <h2>Your cart is empty</h2>
          <p>Add eligible prescriptions to get started.</p>
          <Link className={styles.button} to='/'>
            Browse medications
          </Link>
        </div>
      ) : (
        <div className={pageStyles.cartColumns}>
          <section className={styles.card}>
            <h2>{items.length} prescriptions</h2>
            {items.map((item) => (
              <div className={pageStyles.medicationRow} key={item.id}>
                <div>
                  <h3>
                    {item.name} {item.strength}
                  </h3>
                  <p>
                    {item.supply}-day supply · {item.form}
                  </p>
                  <button
                    className={styles.textButton}
                    aria-label={`Remove ${item.name}`}
                    onClick={() => dispatch(removeItem(item.id))}
                  >
                    Remove
                  </button>
                </div>
                <strong>{money(item.priceCents)}</strong>
              </div>
            ))}
            <Link to='/'>Continue shopping</Link>
          </section>
          <div>
            <Summary subtotal={subtotal} />
            <Link
              className={`${styles.button} ${styles.full}`}
              to='/checkout'
            >
              Continue to checkout
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
