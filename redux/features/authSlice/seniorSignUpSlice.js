
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const seniorAuthSlice = createApi({
  reducerPath: 'senior_auth',

  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:3000/auth',
    credentials: 'include',
  }),

  endpoints: (builder) => ({
    SeniorSubmitForm: builder.mutation({
      query: (formData) => ({
        url: '/admin/sign_in',
        method: 'POST',
        body: formData,
      }),

      async onQueryStarted(formData, { queryFulfilled }) {
        try {
          console.log(formData)
          const { data } = await queryFulfilled;

          localStorage.setItem('type', data.type);
          return window.location.href = "/"
        } catch (error) {
          console.log('Form submission failed:', error);
        }
      },
    }),
  }),
});

export const { useSeniorSubmitFormMutation } = seniorAuthSlice;
