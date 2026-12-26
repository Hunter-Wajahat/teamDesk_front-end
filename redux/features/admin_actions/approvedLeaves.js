
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const approvedLeavesSlice = createApi({
  reducerPath: 'approved_leaves',

  baseQuery: fetchBaseQuery({
    baseUrl: `${import.meta.env.VITE_SERVER_URL}/admin`,
    credentials: 'include',
  }),

  endpoints: (builder) => ({
    approvedLeaves: builder.query({
      query: (filterParams) => ({
        url: '/approved_leaves',
        method: 'GET',
        params: filterParams,
      }),
    }),
  }),
});

export const { useApprovedLeavesQuery } = approvedLeavesSlice;
