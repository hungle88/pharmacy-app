import { configureStore, createSelector } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import medications from './features/medications';
import cart from './features/cart';
import checkout from './features/checkout';

export const makeStore = () =>
  configureStore({ reducer: { medications, cart, checkout } });
export const store = makeStore();
export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
export const selectCartItems = (state: RootState) => state.cart.items;
export const selectSubtotal = createSelector([selectCartItems], (items) =>
  items.reduce((sum, item) => sum + item.priceCents, 0),
);
