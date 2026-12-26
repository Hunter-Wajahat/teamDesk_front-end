
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const leaveStatusSlice = createApi({
  reducerPath: 'leave_status',

  baseQuery: fetchBaseQuery({
    baseUrl: `${import.meta.env.VITE_SERVER_URL}/employee`,
    credentials: 'include',
  }),

  endpoints: (builder) => ({
    leaveStatus: builder.query({
      query: () => ({
        url: '/leave_status',
        method: 'GET',
      }),
    }),
  }),
});

export const { useLeaveStatusQuery } = leaveStatusSlice;
