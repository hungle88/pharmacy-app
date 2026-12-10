import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from '@reduxjs/toolkit';
import { submitOrder } from '../api/pharmacy';
import type { Medication, Order, Shipping } from '../types';

export const placeOrder = createAsyncThunk(
  'checkout/place',
  ({ items, shipping }: { items: Medication[]; shipping: Shipping }) =>
    submitOrder(items, shipping),
);
interface State {
  order: Order | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  shipping: Shipping;
}
const initialState: State = {
  order: null,
  status: 'idle',
  error: null,
  shipping: {
    fullName: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    email: '',
    method: 'standard',
  },
};
const slice = createSlice({
  name: 'checkout',
  initialState,
  reducers: {
    saveShipping(state, action: PayloadAction<Shipping>) {
      state.shipping = action.payload;
    },
  },
  extraReducers: (builder) =>
    builder
      .addCase(placeOrder.pending, (state) => {
        state.status = 'loading';
        state.error = null;
        state.order = null;
      })
      .addCase(placeOrder.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.order = action.payload;
      })
      .addCase(placeOrder.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Unable to place order.';
      }),
});
export const { saveShipping } = slice.actions;
export default slice.reducer;
