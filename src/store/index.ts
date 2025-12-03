import { configureStore } from "@reduxjs/toolkit";
// import slice di sini dan tambahakn ke reducer
import counterReducer from "@/store/slices/counterSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
