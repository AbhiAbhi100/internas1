import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../features/counter/counterSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});

// Optional: handy types/exports for future use
export const selectCount = (state) => state.counter.value;
export const selectCounterStatus = (state) => state.counter.status;
