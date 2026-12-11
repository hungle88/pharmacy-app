import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector, selectSubtotal } from '../app/store';
import { loadMedications } from '../slices/medications';
import { addItem } from '../slices/cart';
import { money } from '../types';
import styles from '../components/components.module.css';
import pageStyles from './Medications.module.css';

const statusText = {
  ready: 'Ready to refill',
  renewal: 'Renewal required',
  'too-soon': 'Too soon to refill',
};

export function Medications() {
  const dispatch = useAppDispatch();
  const { items, status, error } = useAppSelector((s) => s.medications);
  const cart = useAppSelector((s) => s.cart.items);
  const subtotal = useAppSelector(selectSubtotal);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('name');
  const [notice, setNotice] = useState('');
  useEffect(() => {
    if (status === 'idle') void dispatch(loadMedications());
  }, [status, dispatch]);
  const visible = items
    .filter(
      (x) =>
        `${x.name} ${x.strength}`
          .toLowerCase()
          .includes(search.toLowerCase()) &&
        (filter === 'all' || x.status === filter),
    )
    .sort((a, b) =>
      sort === 'price'
        ? a.priceCents - b.priceCents
        : a.name.localeCompare(b.name),
    );
  return (
    <>
      <div className={pageStyles.heading}>
        <div>
          <p className={styles.eyebrow}>Your prescriptions</p>
          <h1>Medications</h1>
          <p>Check what’s ready and add refills to your cart.</p>
        </div>
        <Link className={`${styles.button} ${styles.secondary}`} to='/cart'>
          View cart ({cart.length})
        </Link>
      </div>
      <div className={`${pageStyles.toolbar} ${styles.card}`}>
        <label>
          Search medications
          <input
            type='search'
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder='Medication name'
          />
        </label>
        <label>
          Refill status
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value='all'>All prescriptions</option>
            <option value='ready'>Ready to refill</option>
            <option value='renewal'>Renewal required</option>
            <option value='too-soon'>Too soon</option>
          </select>
        </label>
        <label>
          Sort by
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value='name'>Name (A–Z)</option>
            <option value='price'>Lowest price</option>
          </select>
        </label>
      </div>
      <p role='status' className={pageStyles.notice}>
        {notice}
      </p>
      {(status === 'loading' || status === 'idle') && (
        <p role='status'>Loading medications…</p>
      )}
      {status === 'failed' && (
        <div role='alert' className={styles.card}>
          {error}{' '}
          <button onClick={() => void dispatch(loadMedications())}>
            Retry
          </button>
        </div>
      )}
      {status === 'succeeded' && (
        <>
          <p className={styles.muted}>{visible.length} prescriptions</p>
          {!visible.length && <p>No medications match your search.</p>}
          <section className={pageStyles.medList} aria-label='Prescriptions'>
            {visible.map((item) => {
              const added = cart.some((x) => x.id === item.id);
              return (
                <article
                  className={`${pageStyles.med} ${pageStyles.medRow}`}
                  key={item.id}
                >
                  <div className={pageStyles.medIdentity}>
                    <span
                      className={`${pageStyles.pill} ${
                        item.status === 'ready'
                          ? pageStyles.ready
                          : item.status === 'renewal'
                            ? pageStyles.renewal
                            : ''
                      }`}
                    >
                      {statusText[item.status]}
                    </span>
                    <h2>{item.name}</h2>
                    <p>
                      {item.strength} · {item.form}
                    </p>
                  </div>
                  <dl className={pageStyles.medDetails}>
                    <div>
                      <dt>Days supply</dt>
                      <dd>{item.supply}</dd>
                    </div>
                    <div>
                      <dt>Refills remaining</dt>
                      <dd>{item.refills}</dd>
                    </div>
                    <div>
                      <dt>Prescriber</dt>
                      <dd>{item.prescriber}</dd>
                    </div>
                  </dl>
                  <div className={pageStyles.medBottom}>
                    <div>
                      <small>Estimated cost</small>
                      <strong>{money(item.priceCents)}</strong>
                    </div>
                    <button
                      disabled={
                        added || item.status !== 'ready' || item.refills < 1
                      }
                      aria-label={`${added ? 'Added' : 'Add'} ${item.name} to cart`}
                      onClick={() => {
                        dispatch(addItem(item));
                        setNotice(`${item.name} added to cart.`);
                      }}
                    >
                      {added
                        ? 'Added'
                        : item.status === 'ready'
                          ? 'Add to cart'
                          : 'Unavailable'}
                    </button>
                  </div>
                </article>
              );
            })}
          </section>
        </>
      )}
      {cart.length > 0 && (
        <section
          className={pageStyles.checkoutBar}
          aria-label='Cart checkout summary'
        >
          <div className={pageStyles.checkoutBarInner}>
            <div>
              <strong>
                {cart.length} {cart.length === 1 ? 'medication' : 'medications'}{' '}
                in cart
              </strong>
              <span>Estimated subtotal: {money(subtotal)}</span>
            </div>
            <Link
              className={`${styles.button} ${pageStyles.checkoutButton}`}
              to='/cart'
            >
              Review cart
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
