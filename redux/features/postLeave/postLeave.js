
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const requestLeaveSlice = createApi({
  reducerPath: 'post_leave',

  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:3000/employee',
    credentials: 'include',
  }),

  endpoints: (builder) => ({
    LeaveForm: builder.mutation({
      query: (formData) => ({
        url: '/submit_leave',
        method: 'POST',
        body: formData,
      }),

      transformResponse: (response, meta) => ({
        body: response,
        status: meta?.response?.status,
      }),

      async onQueryStarted(formData, { queryFulfilled }) {
        try {
          console.log(formData)

          const { data } = await queryFulfilled;
          console.log("exLeave", data.body.lastDate)
          localStorage.setItem("exLeave", data.body.lastDate)
          
          return window.location.href = "/leave_status"
        } catch (error) {
          console.log('Form submission failed:', error);
        }
      },
    }),
  }),
});

export const { useLeaveFormMutation } = requestLeaveSlice;
