import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Demo async action: increments after a short delay
export const incrementAsync = createAsyncThunk(
  "counter/incrementAsync",
  async (amount = 1, { rejectWithValue }) => {
    try {
      await new Promise((res) => setTimeout(res, 500));
      return amount;
    } catch (err) {
      return rejectWithValue(err?.message || "Unknown error");
    }
  }
);

const counterSlice = createSlice({
  name: "counter",
  initialState: {
    value: 0,
    status: "idle", // idle | loading | succeeded | failed
    error: null,
  },
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    reset: (state) => {
      state.value = 0;
    },
    incrementByAmount: (state, action) => {
      const n = Number(action.payload) || 0;
      state.value += n;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(incrementAsync.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(incrementAsync.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.value += action.payload;
      })
      .addCase(incrementAsync.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Failed";
      });
  },
});

export const { increment, decrement, reset, incrementByAmount } =
  counterSlice.actions;
export default counterSlice.reducer;
