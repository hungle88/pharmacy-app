import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchMedications } from '../api/pharmacy';
import type { Medication } from '../types';
export const loadMedications = createAsyncThunk(
  'medications/load',
  fetchMedications,
);

interface State {
  items: Medication[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: State = { items: [], status: 'idle', error: null };

const slice = createSlice({
  name: 'medications',
  initialState,
  reducers: {},
  extraReducers: (builder) =>
    builder
      .addCase(loadMedications.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loadMedications.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(loadMedications.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Something went wrong.';
      }),
});

export default slice.reducer;
