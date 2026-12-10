import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { placeOrder } from './checkout';
import type { Medication } from '../types';

const slice = createSlice({
  name: 'cart',
  initialState: { items: [] as Medication[] },
  reducers: {
    addItem(state, action: PayloadAction<Medication>) {
      const item = action.payload;
      if (
        item.status === 'ready' &&
        item.refills > 0 &&
        !state.items.some((x) => x.id === item.id)
      )
        state.items.push(item);
    },
    removeItem(state, action: PayloadAction<string>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
  },
  extraReducers: (builder) =>
    builder.addCase(placeOrder.fulfilled, (state) => {
      state.items = [];
    }),
});
export const { addItem, removeItem } = slice.actions;
export default slice.reducer;
