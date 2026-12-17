import { configureStore } from '@reduxjs/toolkit'
import { authSlice } from './redux/features/authSlice/empSignUpSlice.js'
import { seniorAuthSlice } from './redux/features/authSlice/seniorSignUpSlice.js'
import { validateAuthSlice } from './redux/features/authSlice/validate_auth.js'

export const store = configureStore({
  reducer: {
    [authSlice.reducerPath]: authSlice.reducer,
    [seniorAuthSlice.reducerPath]: seniorAuthSlice.reducer,
    [validateAuthSlice.reducerPath]: validateAuthSlice.reducer
  },
  middleware: (getDefaultMiddleware) =>

    getDefaultMiddleware().concat(
      authSlice.middleware,
      seniorAuthSlice.middleware,
      validateAuthSlice.middleware
    ),
})

export default store