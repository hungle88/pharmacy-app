import { Link } from 'react-router-dom';
import { useAppSelector } from '../store';
import { money } from '../types';
import '../styles/checkout.css';

export function Confirmation() {
  const order = useAppSelector((s) => s.checkout.order);
  
  if (!order)
    return (
      <div className='card'>
        <h1>No recent order</h1>
        <Link to='/'>Return to medications</Link>
      </div>
    );
  return (
    <>
      <p className='eyebrow'>STEP 3 OF 3</p>
      <section className='card confirmation'>
        <div className='check' aria-hidden='true'>
          ✓
        </div>
        <h1>Order confirmed!</h1>
        <p>Your simulated refill order was successfully placed.</p>
        <p>
          Order number: <strong>{order.id}</strong>
        </p>
        <p>No medication will be shipped and no payment was collected.</p>
      </section>
      <div className='split'>
        <section className='card'>
          <h2>Order details</h2>
          {order.items.map((item) => (
            <div className='cart-row' key={item.id}>
              <span>
                {item.name} {item.strength}
              </span>
              <strong>{money(item.priceCents)}</strong>
            </div>
          ))}
          <p>Shipping: {money(order.shippingCost)}</p>
          <h3>Order total: {money(order.total)}</h3>
        </section>
        <section className='card'>
          <h2>Delivery details</h2>
          <p>
            {order.shipping.fullName}
            <br />
            {order.shipping.address}
            <br />
            {order.shipping.city}, {order.shipping.state} {order.shipping.zip}
          </p>
          <p>
            {order.shipping.method === 'express' ? 'Express' : 'Standard'}{' '}
            delivery
          </p>
        </section>
      </div>
      <Link className='button' to='/'>
        Return to medications
      </Link>
    </>
  );
}
