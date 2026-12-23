
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const pendingLeavesSlice = createApi({
  reducerPath: 'pending_leaves',

  baseQuery: fetchBaseQuery({
    baseUrl: `${import.meta.env.VITE_SERVER_URL}/admin`,
    credentials: 'include',
  }),

  endpoints: (builder) => ({
    pendingLeaves: builder.query({
      query: () => ({
        url: '/leave_requests',
        method: 'GET',
      }),
    }),
  }),
});

export const { usePendingLeavesQuery } = pendingLeavesSlice;
