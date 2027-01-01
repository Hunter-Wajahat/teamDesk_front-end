import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const employeeLoginSlice = createApi({
  reducerPath: 'employee_login',

  baseQuery: fetchBaseQuery({
    baseUrl: `${import.meta.env.VITE_SERVER_URL}/auth`,
    credentials: 'include',
  }),

  endpoints: (builder) => ({
    employeeLogin: builder.mutation({
      query: (formData) => ({
        url: 'employee/login',
        method: 'POST',
        body: formData,
      }),

      async onQueryStarted(formData, { queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          localStorage.setItem('type', data.type);
          localStorage.setItem('bioData', JSON.stringify(data));
          window.location.href = '/';
        } catch (error) {
          console.log('Employee login failed:', error);
        }
      },
    }),
  }),
});

export const { useEmployeeLoginMutation } = employeeLoginSlice;
