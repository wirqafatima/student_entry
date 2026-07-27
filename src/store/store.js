import { configureStore } from '@reduxjs/toolkit'
import  studentSlice from './slices/slice.student'
import authSlice from "./slices/auth.slice";
export const store = configureStore({
  reducer: {
    studentSlice:studentSlice,
    authSlice:authSlice
  },
})
