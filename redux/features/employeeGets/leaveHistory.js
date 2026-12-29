
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const leaveHistorySlice = createApi({
  reducerPath: 'leave_history',

  baseQuery: fetchBaseQuery({
    baseUrl: `${import.meta.env.VITE_SERVER_URL}/employee`,
    credentials: 'include',
  }),

  endpoints: (builder) => ({
    leaveHistory: builder.query({
      query: () => ({
        url: '/leave_history',
        method: 'GET',
      }),
    }),
  }),
});

export const { useLeaveHistoryQuery } = leaveHistorySlice;
