import { combineReducers, configureStore, createSlice } from "@reduxjs/toolkit";
import { COMMODITY_API } from "./api/commodities.api";

const combineReducer = combineReducers({
  [COMMODITY_API.reducerPath]: COMMODITY_API.reducer,
});

export const store = configureStore({
  reducer: combineReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({immutableCheck: {warnAfter: 128}}).concat(COMMODITY_API.middleware),
});
