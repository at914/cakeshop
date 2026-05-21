import { createSlice } from "@reduxjs/toolkit";
import data from "../../data/data.json";

const cakesData = data.cakeData[0].cakestock;
console.log(cakesData);
const initialState = {
  numOfCakes: cakesData,
};

const cakeSlice = createSlice({
  name: "cake",
  initialState,
  reducers: {
    ordered: (state) => {
      state.numOfCakes--;
    },
    restocked: (state, action) => {
      state.numOfCakes += action.payload;
    },
  },
});

// Export actions
export const { ordered, restocked } = cakeSlice.actions;

// Export reducer
export default cakeSlice.reducer;
