import { configureStore } from '@reduxjs/toolkit'
import  studentSlice from './slices/slice.student'
export const store = configureStore({
  reducer: {
    studentSlice:studentSlice
  },
})
