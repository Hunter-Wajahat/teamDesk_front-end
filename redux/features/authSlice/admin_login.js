import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const adminLoginSlice = createApi({
  reducerPath: 'admin_login',

  baseQuery: fetchBaseQuery({
    baseUrl: `${import.meta.env.VITE_SERVER_URL}/auth`,
    credentials: 'include',
  }),

  endpoints: (builder) => ({
    adminLogin: builder.mutation({
      query: (formData) => ({
        url: 'admin/login',
        method: 'POST',
        body: formData,
      }),
    }),
  }),
});

export const { useAdminLoginMutation } = adminLoginSlice;