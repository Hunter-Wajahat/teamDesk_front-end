
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const validateAuthSlice = createApi({
  reducerPath: 'validate_auth',

  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:3000/auth',
    credentials: 'include',
  }),

  endpoints: (builder) => ({
    validateAuth: builder.query({
      query: () => ({
        url: '/validate_login',
        method: 'GET',
        validateStatus: (response, body) =>
          response.ok || (response.status === 401 && body?.loged_in === false),
      }),
    }),
  }),
});

export const { useValidateAuthQuery } = validateAuthSlice;
