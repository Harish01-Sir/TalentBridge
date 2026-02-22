import { configureStore } from "@reduxjs/toolkit";
import jobsReducer from "./jobsSlice";
import savedJobReducer from "./savedJobSlice";

export const store = configureStore({
  reducer: {
    job: jobsReducer,
    save: savedJobReducer,
  },
});
