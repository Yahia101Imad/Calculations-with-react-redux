import { createSlice } from "@reduxjs/toolkit";

export const calcsSlice = createSlice({
  name: "calcs",
  initialState: {
    result: 0,
  },
  reducers: {
    add: (currentState, action) => {
      const { firstInput, secondInput } = action.payload;
      currentState.result = firstInput + secondInput
    },
    subtract: (currentState, action) => {
      const { firstInput, secondInput } = action.payload;
      currentState.result = firstInput - secondInput
    },
    divide: (currentState, action) => {
      const { firstInput, secondInput } = action.payload;
      currentState.result = firstInput / secondInput
    },
    multiply: (currentState, action) => {
      const { firstInput, secondInput } = action.payload;
      currentState.result = firstInput * secondInput
    },
  },
});

export const { add, subtract ,divide, multiply } = calcsSlice.actions;

export default calcsSlice.reducer;
