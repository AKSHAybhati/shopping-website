import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const COMMODITY_API = createApi({
  reducerPath: "COMMODITY_API",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://api.gold-api.com/",
  }),
  tagTypes: ["commodity"],
  endpoints: (builder) => ({
    getCommodity: builder.query({
      query: (symbol) => `price/${symbol || "XAU"}`,
      providesTags: ["commodity"],
    }),
  }),
});

export const { useGetCommodityQuery } = COMMODITY_API;
