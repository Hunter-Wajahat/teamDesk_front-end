
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const declinedLeavesSlice = createApi({
  reducerPath: 'declined_leaves',

  baseQuery: fetchBaseQuery({
    baseUrl: `${import.meta.env.VITE_SERVER_URL}/admin`,
    credentials: 'include',
  }),

  endpoints: (builder) => ({
    declinedLeaves: builder.query({
      query: (filterParams) => ({
        url: '/declined_leaves',
        method: 'GET',
        params: filterParams,
      }),
    }),
  }),
});

export const { useDeclinedLeavesQuery } = declinedLeavesSlice;
