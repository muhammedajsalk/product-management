import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:5000/api' }),
    tagTypes: ['Product'],
    endpoints: (builder) => ({
        getProducts: builder.query<any, { page: number; limit: number; search: string; category: string; minPrice?: string; maxPrice?: string; sortBy?: string; sortOrder?: string }>({
            query: (args) => {
                const { page, limit, search, category, minPrice, maxPrice, sortBy, sortOrder } = args;
                return {
                    url: '/products',
                    params: { page, limit, search, category, minPrice, maxPrice, sortBy, sortOrder }
                }
            },
            providesTags: ['Product'],
        }),
        addProduct: builder.mutation<any, FormData>({
            query: (formData) => ({
                url: '/products',
                method: 'POST',
                body: formData,
            }),
            invalidatesTags: ['Product'],
        }),
        updateProduct: builder.mutation<any, { id: string; formData: FormData }>({
            query: ({ id, formData }) => ({
                url: `/products/${id}`,
                method: 'PUT',
                body: formData,
            }),
            invalidatesTags: ['Product'],
        }),
        deleteProduct: builder.mutation<any, string>({
            query: (id) => ({
                url: `/products/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Product'],
        }),
    }),
});

export const {
    useGetProductsQuery,
    useAddProductMutation,
    useUpdateProductMutation,
    useDeleteProductMutation,
} = apiSlice;
