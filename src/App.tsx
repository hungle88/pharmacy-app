import { useEffect, useRef } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { useAppSelector } from './store';
import { Medications } from './pages/Medications';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { Confirmation } from './pages/Confirmation';
import './App.css';

export default function App() {
  const count = useAppSelector((s) => s.cart.items.length);
  const { pathname } = useLocation();
  const main = useRef<HTMLElement>(null);

  useEffect(() => {
    main.current?.focus();
  }, [pathname]);
  
  return (
    <>
      <a className='skip' href='#main'>
        Skip to content
      </a>
      <header>
        <div className='header-inner'>
          <Link className='brand' to='/'>
            <span className='brand-mark'>+</span> My Pharmacy{' '}
            <small>DEMO</small>
          </Link>
          <nav aria-label='Main navigation'>
            <NavLink end to='/'>
              Medications
            </NavLink>
            <NavLink to='/cart'>Cart ({count})</NavLink>
          </nav>
        </div>
      </header>
      <main id='main' tabIndex={-1} ref={main}>
        <Routes>
          <Route path='/' element={<Medications />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/checkout' element={<Checkout />} />
          <Route path='/confirmation' element={<Confirmation />} />
          <Route
            path='*'
            element={
              <>
                <h1>Page not found</h1>
                <Link to='/'>Go home</Link>
              </>
            }
          />
        </Routes>
      </main>
      <footer>
        My Pharmacy · Educational demo only. Not a real pharmacy service.
      </footer>
    </>
  );
}
