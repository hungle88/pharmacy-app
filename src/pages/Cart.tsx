import { Link } from 'react-router-dom';
import {
  useAppDispatch,
  useAppSelector,
  selectSubtotal,
  selectCartItems,
} from '../store';
import { removeItem } from '../features/cart';
import { money } from '../types';
import { Summary } from '../components/Summary';
import '../styles/checkout.css';

export function Cart() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const subtotal = useAppSelector(selectSubtotal);
  return (
    <>
      <p className='eyebrow'>STEP 1 OF 3</p>
      <h1>Your cart</h1>
      {!items.length ? (
        <div className='card'>
          <h2>Your cart is empty</h2>
          <p>Add eligible prescriptions to get started.</p>
          <Link className='button' to='/'>
            Browse medications
          </Link>
        </div>
      ) : (
        <div className='split'>
          <section className='card'>
            <h2>{items.length} prescriptions</h2>
            {items.map((item) => (
              <div className='cart-row' key={item.id}>
                <div>
                  <h3>
                    {item.name} {item.strength}
                  </h3>
                  <p>
                    {item.supply}-day supply · {item.form}
                  </p>
                  <button
                    className='text-button'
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
            <Link className='button full' to='/checkout'>
              Continue to checkout
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
