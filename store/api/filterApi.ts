import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { ResponseResultType, ResponseVolumeChaptersType } from "#root/pages/filter/types";
import type { ChapterData } from "#root/pages/@edition/types";



const URL = import.meta.env.PUBLIC_ENV__BACKEND_URL
const baseURL = import.meta.env.PUBLIC_ENV__ENV === "prod" ? URL : "/api"

export const filterApi = createApi({
    reducerPath: "filterApi",
    baseQuery: fetchBaseQuery({
        baseUrl: `${baseURL}/v1/filter`,
        credentials: "include",
    }),
    endpoints: (builder) => ({
        getFilterResults: builder.query<ResponseResultType, string>({
            query: ( queryString ) => ({
                url: `/query${queryString}`,
                method: "GET"
            })
        }),
        getVolumeChapters: builder.query<ResponseVolumeChaptersType, number>({
            query: (volume) => ({
                url: `/volume/${volume}/chapters`,
                method: "GET"
            })
        })
    })
});


export const { 
    useGetFilterResultsQuery,
    useLazyGetFilterResultsQuery,
    useLazyGetVolumeChaptersQuery
 } = filterApi