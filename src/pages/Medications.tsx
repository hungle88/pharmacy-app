import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector, selectSubtotal } from '../store';
import { loadMedications } from '../features/medications';
import { addItem } from '../features/cart';
import { money } from '../types';
import './Medications.css';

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
      <div className='heading'>
        <div>
          <p className='eyebrow'>Your prescriptions</p>
          <h1>Medications</h1>
          <p>Check what’s ready and add refills to your cart.</p>
        </div>
        <Link className='button secondary' to='/cart'>
          View cart ({cart.length})
        </Link>
      </div>
      <div className='toolbar card'>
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
      <p role='status' className='notice'>
        {notice}
      </p>
      {(status === 'loading' || status === 'idle') && (
        <p role='status'>Loading medications…</p>
      )}
      {status === 'failed' && (
        <div role='alert' className='card'>
          {error}{' '}
          <button onClick={() => void dispatch(loadMedications())}>
            Retry
          </button>
        </div>
      )}
      {status === 'succeeded' && (
        <>
          <p className='muted'>{visible.length} prescriptions</p>
          {!visible.length && <p>No medications match your search.</p>}
          <section className='med-list' aria-label='Prescriptions'>
            {visible.map((item) => {
              const added = cart.some((x) => x.id === item.id);
              return (
                <article className='med med-row' key={item.id}>
                  <div className='med-identity'>
                    <span className={`pill ${item.status}`}>
                      {statusText[item.status]}
                    </span>
                    <h2>{item.name}</h2>
                    <p>
                      {item.strength} · {item.form}
                    </p>
                  </div>
                  <dl className='med-details'>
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
                  <div className='med-bottom'>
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
        <section className='checkout-bar' aria-label='Cart checkout summary'>
          <div className='checkout-bar-inner'>
            <div>
              <strong>
                {cart.length} {cart.length === 1 ? 'medication' : 'medications'}{' '}
                in cart
              </strong>
              <span>Estimated subtotal: {money(subtotal)}</span>
            </div>
            <Link className='button' to='/cart'>
              Review cart
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
