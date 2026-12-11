import { useRef, useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import {
  useAppDispatch,
  useAppSelector,
  selectCartItems,
  selectSubtotal,
} from '../app/store';
import { placeOrder, saveShipping } from '../slices/checkout';
import { shippingFee, type Shipping } from '../types';
import { Summary } from './Summary';
import styles from '../components/components.module.css';
import pageStyles from './Checkout.module.css';

export function Checkout() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const items = useAppSelector(selectCartItems);
  const subtotal = useAppSelector(selectSubtotal);
  const { shipping, status, error } = useAppSelector((s) => s.checkout);
  const [agreed, setAgreed] = useState(false);
  const pending = useRef(false);
  const [submitting, setSubmitting] = useState(false);
  const busy = submitting || status === 'loading';

  if (!items.length && !busy)
    return (
      <Navigate
        to={status === 'succeeded' ? '/confirmation' : '/cart'}
        replace
      />
    );
  function update<K extends keyof Shipping>(key: K, value: Shipping[K]) {
    dispatch(saveShipping({ ...shipping, [key]: value }));
  }
  
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending.current || !agreed) return;
    pending.current = true;
    setSubmitting(true);
    try {
      await dispatch(placeOrder({ items, shipping })).unwrap();
      navigate('/confirmation', { replace: true });
    } catch {
      /* Redux exposes error */
    } finally {
      pending.current = false;
      setSubmitting(false);
    }
  }
  return (
    <>
      <p className={styles.eyebrow}>STEP 2 OF 3</p>
      <h1>Checkout</h1>
      <p>Review delivery details before placing your simulated order.</p>
      <div className={pageStyles.checkoutColumns}>
        <form className={styles.card} onSubmit={submit}>
          <fieldset disabled={busy}>
            <legend>Shipping address</legend>
            <div className={pageStyles.shippingFields}>
              <label>
                Full name
                <input
                  required
                  autoComplete='name'
                  value={shipping.fullName}
                  onChange={(e) => update('fullName', e.target.value)}
                />
              </label>
              <label>
                Email address
                <input
                  required
                  type='email'
                  autoComplete='email'
                  value={shipping.email}
                  onChange={(e) => update('email', e.target.value)}
                />
              </label>
              <label className={pageStyles.streetAddress}>
                Street address
                <input
                  required
                  autoComplete='street-address'
                  value={shipping.address}
                  onChange={(e) => update('address', e.target.value)}
                />
              </label>
              <label>
                City
                <input
                  required
                  autoComplete='address-level2'
                  value={shipping.city}
                  onChange={(e) => update('city', e.target.value)}
                />
              </label>
              <label>
                State
                <input
                  required
                  maxLength={2}
                  pattern='[A-Za-z]{2}'
                  title='Two-letter state abbreviation'
                  autoComplete='address-level1'
                  value={shipping.state}
                  onChange={(e) =>
                    update('state', e.target.value.toUpperCase())
                  }
                />
              </label>
              <label>
                ZIP code
                <input
                  required
                  pattern='[0-9]{5}(-[0-9]{4})?'
                  inputMode='numeric'
                  autoComplete='postal-code'
                  value={shipping.zip}
                  onChange={(e) => update('zip', e.target.value)}
                />
              </label>
            </div>
          </fieldset>
          <fieldset disabled={busy}>
            <legend>Delivery method</legend>
            <label className={pageStyles.inlineOption}>
              <input
                type='radio'
                name='method'
                checked={shipping.method === 'standard'}
                onChange={() => update('method', 'standard')}
              />{' '}
              Standard delivery — Free
            </label>
            <label className={pageStyles.inlineOption}>
              <input
                type='radio'
                name='method'
                checked={shipping.method === 'express'}
                onChange={() => update('method', 'express')}
              />{' '}
              Express delivery — $7.99
            </label>
          </fieldset>
          <fieldset disabled={busy}>
            <legend>Payment</legend>
            <p>Demo payment • No card information required.</p>
            <label className={pageStyles.inlineOption}>
              <input
                type='checkbox'
                required
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
              />{' '}
              I confirm this is a simulated order.
            </label>
          </fieldset>
          {error && <p role='alert'>{error}</p>}
          <button className={styles.full} disabled={busy || !agreed}>
            {busy ? 'Placing order…' : 'Place order'}
          </button>
          {!busy && <Link to='/cart'>Back to cart</Link>}
        </form>
        <Summary subtotal={subtotal} shipping={shippingFee(shipping.method)} />
      </div>
    </>
  );
}
