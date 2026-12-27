
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const authSlice = createApi({
  reducerPath: 'employee_auth',

  baseQuery: fetchBaseQuery({
    baseUrl: `${import.meta.env.VITE_SERVER_URL}/auth`,
    credentials: 'include',
  }),

  endpoints: (builder) => ({
    submitForm: builder.mutation({
      query: (formData) => ({
        url: 'employee/sign_in',
        method: 'POST',
        body: formData,
      }),

      async onQueryStarted(formData, { queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;

           localStorage.setItem('type', data.type);
           localStorage.setItem("bioData", JSON.stringify(data) )
          return window.location.href = "/"
        } catch (error) {
          console.log('Form submission failed:', error);
        }
      },
    }),
  }),
});

export const { useSubmitFormMutation } = authSlice;
