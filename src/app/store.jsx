import { configureStore } from '@reduxjs/toolkit'
import calcsReducer from '../features/calcs/calcsSlice'

const store = configureStore({
  reducer: {
    calcs: calcsReducer
  }
})

export default store