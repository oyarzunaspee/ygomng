import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import {
    VolumeDataType,
    CoverDataType,
    ComparisonResponseType,
    ChapterResponseType
} from "#root/types/manga";

type VolumeParams = {
    bunkoban?: boolean;
}

type ChapterParams = VolumeParams & {
    chap_num: number;
}

const URL = import.meta.env.PUBLIC_ENV__BACKEND_URL
const baseURL = import.meta.env.PUBLIC_ENV__ENV === "prod" ? URL : "/api"

export const mangaApi = createApi({
    reducerPath: "mangaApi",
    baseQuery: fetchBaseQuery({
        baseUrl: `${baseURL}/v1/manga`,
        credentials: "include",
    }),
    endpoints: (builder) => ({
        getVolumes: builder.query<{ data: VolumeDataType[] }, VolumeParams>({
            query: ({ bunkoban }) => ({
                url: `/volumes?bunkoban=${bunkoban}`,
                method: "GET"
            })
        }),
        getVolumeCovers: builder.query<{ data: CoverDataType[] }, VolumeParams>({
            query: ({ bunkoban }) => ({
                url: `/volumes/covers?bunkoban=${bunkoban}`,
                method: "GET"
            })
        }),
        getChapter: builder.query<{ data: ChapterResponseType }, ChapterParams>({
            query: ({ bunkoban, chap_num }) => ({
                url: `/chapter/${chap_num}/pages?bunkoban=${bunkoban}`,
                method: "GET"
            })
        }),
        getComparePages: builder.query<{ data: ComparisonResponseType }, ChapterParams>({
            query: ({ bunkoban, chap_num }) => ({
                url: `/chapter/${chap_num}/compare?bunkoban=${bunkoban}`,
                method: "GET"
            })
        })
    })
});


export const {
    useLazyGetVolumesQuery,
    useGetVolumeCoversQuery,
    useGetChapterQuery,
    useLazyGetComparePagesQuery
} = mangaApi