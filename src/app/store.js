import { configureStore } from "@reduxjs/toolkit";
import cakeReducer from "../feature/cake/cakeSlice";

const store = configureStore({
  reducer: {
    cake: cakeReducer,
  },
});

export default store;