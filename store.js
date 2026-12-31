import { configureStore } from '@reduxjs/toolkit'
import { authSlice } from './redux/features/authSlice/empSignUpSlice.js'
import { seniorAuthSlice } from './redux/features/authSlice/seniorSignUpSlice.js'
import { adminLoginSlice } from './redux/features/authSlice/admin_login.js'
import { validateAuthSlice } from './redux/features/authSlice/validate_auth.js'
import { requestLeaveSlice } from './redux/features/postLeave/postLeave.js'
import { leaveStatusSlice } from './redux/features/employeeGets/leaveStatus.js'
import { pendingLeavesSlice } from './redux/features/admin_actions/pendingLeaves.js'
import { postRemarksSlice } from './redux/features/admin_actions/post_leave_remarks.js'
import { approvedLeavesSlice } from './redux/features/admin_actions/approvedLeaves.js'
import { declinedLeavesSlice } from './redux/features/admin_actions/delcinedLeaves.js'
import { leaveHistorySlice } from './redux/features/employeeGets/leaveHistory.js'

export const store = configureStore({
  reducer: {
    [authSlice.reducerPath]: authSlice.reducer,
    [seniorAuthSlice.reducerPath]: seniorAuthSlice.reducer,
    [adminLoginSlice.reducerPath]: adminLoginSlice.reducer,
    [validateAuthSlice.reducerPath]: validateAuthSlice.reducer,
    [requestLeaveSlice.reducerPath]: requestLeaveSlice.reducer,
    [leaveStatusSlice.reducerPath]: leaveStatusSlice.reducer,
    [pendingLeavesSlice.reducerPath]: pendingLeavesSlice.reducer,
    [postRemarksSlice.reducerPath]: postRemarksSlice.reducer,
    [approvedLeavesSlice.reducerPath]: approvedLeavesSlice.reducer,
    [declinedLeavesSlice.reducerPath]: declinedLeavesSlice.reducer,
    [leaveHistorySlice.reducerPath]: leaveHistorySlice.reducer
  },
  middleware: (getDefaultMiddleware) =>

    getDefaultMiddleware().concat(
      authSlice.middleware,
      seniorAuthSlice.middleware,
      adminLoginSlice.middleware,
      validateAuthSlice.middleware,
      requestLeaveSlice.middleware,
      leaveStatusSlice.middleware,
      pendingLeavesSlice.middleware,
      postRemarksSlice.middleware,
      approvedLeavesSlice.middleware,
      declinedLeavesSlice.middleware,
      leaveHistorySlice.middleware,
    ),
})

export default store