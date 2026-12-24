
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const postRemarksSlice = createApi({
  reducerPath: 'post_remarks',

  baseQuery: fetchBaseQuery({
    baseUrl: `${import.meta.env.VITE_SERVER_URL}/admin`,
    credentials: 'include',
  }),

  endpoints: (builder) => ({
    postLeaveRemarks: builder.mutation({
      query: (remarks) => ({
        url: '/post_remarks',
        method: 'POST',
        body: remarks,
      }),

      transformResponse: (response, meta) => ({
        body: response,
        status: meta?.response?.status,
      }),

      async onQueryStarted(remarks, { queryFulfilled }) {
        try {
          console.log(remarks)

          const { data } = await queryFulfilled;
          console.log("remarks response", data)
          
          
          // return window.location.href = "/"
        } catch (error) {
          console.log('Form submission failed:', error);
        }
      },
    }),
  }),
});

export const { usePostLeaveRemarksMutation } = postRemarksSlice;
